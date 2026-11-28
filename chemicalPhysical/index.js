// To add an engine: create the file, import it here. Everything else updates itself.
import burn from "./burn";
import melt from "./melt";
import evaporate from "./evaporate";
import rust from "./rust";
import fizz from "./fizz";

export const engineList = [burn, melt, evaporate, rust];
export const engines = Object.fromEntries(engineList.map(e => [e.id, e]));
