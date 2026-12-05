/**
 * Kokeb Game Platform SDK for Science Lab
 * Universal SDK connecting Science Lab to Kokeb E-learning platform.
 * Supports Web Iframe, Standalone Browser, and Flutter Mobile WebViews.
 */

export class KokebGameSdk {
  static instance = null;

  constructor(config = {}) {
    this.userId = "";
    this.userGrade = "1";
    this.gradeLocked = false; // true once the student's own grade is known (URL or profile)
    this.gameId = config.defaultGameId || "kokeb-science-lab";
    this.token = "";
    this.apiBaseUrl = config.fallbackApiBaseUrl || "";
    this.isGuestMode = false;
    this.guestLevelLimit = 0; // free-level cap for guests, set by the desktop launcher with ?guestLimit=N; 0 = no cap

    this.student = {
      id: "guest",
      name: "Explorer",
      isGuest: true,
      grade: "1",
    };

    this.storagePrefix = config.storagePrefix || "kokeb_science_lab_";
    this.parseUrlParameters(config);
  }

  static getInstance(config) {
    if (!KokebGameSdk.instance) {
      KokebGameSdk.instance = new KokebGameSdk(config);
    }
    return KokebGameSdk.instance;
  }

  isMobileBridgePresent() {
    if (typeof window === "undefined") return false;
    const flutterChannel = window.UnityGameChannel;
    return typeof flutterChannel?.postMessage === "function";
  }

  parseUrlParameters(config = {}) {
    if (typeof window === "undefined") return;

    try {
      const searchParams = new URLSearchParams(window.location.search);
      const urlUserId = searchParams.get("userId") || searchParams.get("student_id") || searchParams.get("studentId") || searchParams.get("id");
      const urlGameId = searchParams.get("gameId") || searchParams.get("game_id");
      const urlToken = searchParams.get("token");
      const rawGrade = searchParams.get("grade") || searchParams.get("grade_level") || searchParams.get("gradeNumber") || "";
      const gradeMatch = String(rawGrade).match(/\d+/);
      const urlGrade = gradeMatch ? gradeMatch[0] : "";
      const urlApiBaseUrl = searchParams.get("apiBaseUrl") || searchParams.get("apiUrl");

      if (urlUserId) {
        this.userId = urlUserId;
        this.student.id = urlUserId;
        this.student.isGuest = false;
        this.isGuestMode = false;
      } else {
        const guestFlag = searchParams.get("guestMode");
        this.isGuestMode = guestFlag === "true" || guestFlag === "1" || !urlToken;
      }

      if (urlGameId) this.gameId = urlGameId;
      if (urlToken) this.token = urlToken;
      if (urlGrade) {
        this.userGrade = String(urlGrade);
        this.gradeLocked = true;
        this.student.grade = String(urlGrade);
      }

      this.guestLevelLimit = Number(searchParams.get("guestLimit")) || 0;
      this.apiBaseUrl = this.resolveApiBaseUrl(urlApiBaseUrl, config);
    } catch (e) {
      console.warn("[KokebGameSdk] Failed to parse URL params:", e);
    }
  }

  resolveApiBaseUrl(paramUrl, config = {}) {
    if (paramUrl) return paramUrl.replace(/\/+$/, "");
    if (config.fallbackApiBaseUrl) return config.fallbackApiBaseUrl.replace(/\/+$/, "");

    if (typeof window !== "undefined") {
      const currentOrigin = window.location.origin;
      const isDev = window.location.port === "3000" || window.location.port === "5173";
      if (isDev) {
        return `${window.location.protocol}//${window.location.hostname}:9011`;
      }
      return currentOrigin;
    }

    return "https://kokeb.et";
  }

  /** Counts a finished level for a capped guest and tells the launcher once the cap is reached. */
  markGuestLevelDone(levelKey) {
    if (!this.guestLevelLimit || !this.isGuestMode || this.userId || this.token) return;
    try {
      const key = `${this.storagePrefix}guest_levels_done`;
      const done = new Set(JSON.parse(localStorage.getItem(key) || "[]"));
      done.add(String(levelKey));
      localStorage.setItem(key, JSON.stringify([...done]));
    } catch (e) {
      // Storage blocked: the launcher's Subscribe button still works.
    }
    this.notifyGuestLimit();
  }

  notifyGuestLimit() {
    if (!this.guestLevelLimit || !this.isGuestMode || this.userId || this.token || typeof window === "undefined") return;
    try {
      const done = JSON.parse(localStorage.getItem(`${this.storagePrefix}guest_levels_done`) || "[]");
      if (done.length >= this.guestLevelLimit && window.parent !== window) {
        window.parent.postMessage({ type: "kokeb-guest-limit", gameId: this.gameId }, "*");
      }
    } catch (e) {
      // ignore
    }
  }

  async init() {
    this.notifyGuestLimit();
    if (this.userId || this.token) {
      const cached = this.readCachedProfile();
      if (cached) {
        // Start the game with the last known profile; refresh it in the background.
        this.student = cached;
        this.userGrade = cached.grade || this.userGrade;
        this.gradeLocked = true;
        this.fetchStudentProfile().catch(() => {});
      } else {
        await this.fetchStudentProfile();
      }
    }
    return {
      student: this.student,
      grade: this.userGrade,
      gradeLocked: this.gradeLocked,
    };
  }

  profileCacheKey() {
    return `${this.storagePrefix}profile_${this.userId || "guest"}`;
  }

  readCachedProfile() {
    try {
      const raw = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(this.profileCacheKey()) : null;
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  writeCachedProfile() {
    try {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(this.profileCacheKey(), JSON.stringify(this.student));
      }
    } catch (e) {
      // Storage can be full or blocked; the profile is simply fetched again next time.
    }
  }

  async fetchStudentProfile() {
    if (this.isGuestMode && !this.token && !this.userId) {
      return this.student;
    }

    try {
      const headers = { Accept: "application/json" };
      if (this.token) {
        headers["Authorization"] = `Bearer ${this.token}`;
      }

      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;

      const response = await fetch(`${this.apiBaseUrl}/api/users/me`, {
        method: "GET",
        credentials: "include",
        headers,
        signal: controller?.signal,
      });

      if (timeoutId) clearTimeout(timeoutId);

      if (response.status === 401) {
        // Player is unauthenticated or session expired - silently use guest profile
        this.student = {
          id: this.userId || "guest",
          name: this.userId ? "Student Player" : "Explorer",
          grade: this.userGrade || "1",
          isGuest: true,
        };
        return this.student;
      }

      if (!response.ok) {
        throw new Error(`Profile request status ${response.status}`);
      }

      const body = await response.json();
      const userData = body.data || body;

      // Smart extraction: e.g. "STU-G3-47464" -> grade "3"
      let gradeFromStudentID = null;
      const rawStuId = String(userData.student_id || this.userId || "");
      const stuMatch = rawStuId.match(/STU-G(\d+)-/i);
      if (stuMatch) {
        gradeFromStudentID = stuMatch[1];
      }

      const rawUserGrade =
        userData.grade_level ??
        userData.grade_number ??
        gradeFromStudentID ??
        (userData.current_grade && Number(userData.current_grade) > 0 ? userData.current_grade : null) ??
        userData.grade ??
        this.userGrade ??
        "1";

      const gradeMatch = String(rawUserGrade).match(/\d+/);
      const resolvedGrade = gradeMatch ? gradeMatch[0] : (this.userGrade || "1");

      this.student = {
        id: userData.id || this.userId || "student",
        name: userData.name || userData.full_name || userData.first_name || userData.username || "Student Player",
        username: userData.username,
        grade: resolvedGrade,
        isGuest: false,
      };
      this.userGrade = resolvedGrade;
      this.gradeLocked = true;
      this.writeCachedProfile();
    } catch (error) {
      console.warn("[KokebGameSdk] Profile fetch fallback:", error);
      this.student = {
        id: this.userId || "guest",
        name: this.userId ? "Student Player" : "Explorer",
        grade: this.userGrade || "1",
        isGuest: !this.userId,
      };
    }

    return this.student;
  }

  /** activityId is one finished activity, e.g. "burn:<objectId>" or "organs". */
  async saveProgress({ activityId, isCompleted = true, score = 100, timeSpent = 0 }) {
    if (typeof window === "undefined") return;

    // 1. Always cache in localStorage for instant offline access
    try {
      const localKey = `${this.storagePrefix}game_progress`;
      const raw = localStorage.getItem(localKey);
      const progress = raw ? JSON.parse(raw) : {};
      const prev = progress[String(activityId)] || { completed: false, bestScore: 0 };
      progress[String(activityId)] = {
        completed: prev.completed || isCompleted,
        bestScore: Math.max(prev.bestScore, score),
      };
      localStorage.setItem(localKey, JSON.stringify(progress));
    } catch (e) {
      console.warn("[KokebGameSdk] Local progress cache error:", e);
    }

    if (isCompleted) this.markGuestLevelDone(activityId);

    const payload = {
      type: isCompleted ? "gameComplete" : "gameScore",
      action: "GAME_PROGRESS_UPDATE",
      game_id: this.gameId,
      gameId: this.gameId,
      student_id: this.userId || this.student.id,
      studentId: this.userId || this.student.id,
      studentName: this.student.name || "Student Player",
      grade: this.student.grade || this.userGrade || "1",
      activity_id: String(activityId),
      activityId: String(activityId),
      is_completed: isCompleted,
      isCompleted,
      score,
      bestScore: score,
      status: isCompleted ? 2 : 1,
      time_spent_seconds: timeSpent,
      timeSpent,
      timestamp: Date.now(),
    };

    // 2. Mobile Flutter Bridge (Zero-Touch Native Save)
    if (this.isMobileBridgePresent()) {
      try {
        window.UnityGameChannel.postMessage(JSON.stringify(payload));
      } catch (err) {
        console.warn("[KokebGameSdk] UnityGameChannel postMessage failed:", err);
      }
      return; // Skip duplicate web HTTP requests on mobile to prevent 522 timeouts
    }

    // 3. PostMessage to parent (Web iframe / portal)
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage(payload, "*");
        window.parent.postMessage({ ...payload, type: "GAME_PROGRESS_UPDATE" }, "*");
      } catch (e) {
        console.warn("[KokebGameSdk] Parent postMessage failed:", e);
      }
    }

    // 4. Standalone Web HTTP fallback
    const shouldSync = new URLSearchParams(window.location.search).get("syncProgress") === "true";
    if (shouldSync && this.token) {
      // Sent in the background so the game never waits on the network.
      const body = JSON.stringify(payload);
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;

      fetch(`${this.apiBaseUrl}/api/games/${encodeURIComponent(this.gameId)}/progress`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        body,
        // keepalive lets the save finish if the player leaves the page; browsers cap it at 64 KB.
        keepalive: body.length < 60000,
        signal: controller?.signal,
      })
        .catch((err) => console.warn("[KokebGameSdk] Web HTTP progress save skipped:", err))
        .finally(() => {
          if (timeoutId) clearTimeout(timeoutId);
        });
    }
  }

  async fetchRemoteProgress() {
    if (this.isMobileBridgePresent() || !this.token || this.isGuestMode) {
      return null;
    }

    const shouldSync = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("syncProgress") === "true";
    if (!shouldSync) return null;

    try {
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;

      const res = await fetch(`${this.apiBaseUrl}/api/games/${encodeURIComponent(this.gameId)}/progress`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        signal: controller?.signal,
      });

      if (timeoutId) clearTimeout(timeoutId);

      if (res.ok) {
        const json = await res.json();
        return json.data || json;
      }
    } catch (err) {
      console.warn("[KokebGameSdk] Could not fetch remote progress:", err);
    }
    return null;
  }
}

export const kokebGameSdk = KokebGameSdk.getInstance();
