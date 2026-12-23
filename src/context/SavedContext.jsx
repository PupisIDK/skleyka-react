import { createContext, useContext, useEffect, useState } from 'react';
const SavedContext = createContext(null);
// Provider хранит избранное для всех страниц приложения.
export function SavedProvider({ children }) {
  const [saved, setSaved] = useState(() => {
    try { const data = JSON.parse(localStorage.getItem('skleyka.saved.v2')); return Array.isArray(data) ? data : []; }
    catch { return []; }
  });
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try { localStorage.setItem('skleyka.saved.v2', JSON.stringify(saved)); setStorageError(false); }
    catch { setStorageError(true); }
  }, [saved]);
  function toggle(id) { setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]); }
  function forget(id) { setSaved(old => old.filter(x => x !== id)); }
  return <SavedContext.Provider value={{ saved, toggle, forget, storageError }}>{children}</SavedContext.Provider>;
}
// useSaved получает данные из общего контекста.
export const useSaved = () => useContext(SavedContext);
