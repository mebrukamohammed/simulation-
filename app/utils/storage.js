
const STORAGE_KEY = "chemical_physical_objects";
export const fileToDataUrl = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read file."));

    reader.readAsDataURL(file);
  });
};

// Retrieve all objects
export const getObjects = () => {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
  } catch {
    return [];
  }
};

// Add a new object
export const addObject = async ({
  name,
  translations,
  engine,
  svg,
  audio,
}) => {
  const objects = getObjects();

  const newObject = {
    id: crypto.randomUUID(),
    name,
    translations,
    engine,
    svg: await fileToDataUrl(svg),
    audio: audio ? await fileToDataUrl(audio) : null,
  };

  objects.push(newObject);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(objects)
  );

  return newObject;
};

// Delete an object
export const deleteObject = (id) => {
  const objects = getObjects();

  const updatedObjects = objects.filter(
    (object) => object.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedObjects)
  );

  return updatedObjects;
};
