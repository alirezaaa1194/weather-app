export const getFromLocalStorage = (key: string) => {
  const data = localStorage.getItem(key);

  if (data === null) return null;

  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
};

export const setToLocalStorage = (key: string, value: any) => {
  const stringifiedValue = JSON.stringify(value);
  localStorage.setItem(key, stringifiedValue);
};

export const removeFromLocalStorage = (key: string) => {
  localStorage.removeItem(key);
};
