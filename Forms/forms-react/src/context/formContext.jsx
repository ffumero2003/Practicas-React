// src/context/FormContext.jsx
import { createContext, useContext, useState } from "react";

const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [entries, setEntries] = useState([]); // [{id, nombre, email}...]

  function addEntry(entry) {
    setEntries(prev => [entry, ...prev]);
  }

  function clearAll() {
    setEntries([]);
  }

  const value = { entries, addEntry, clearAll };
  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

export function useFormStore() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("useFormStore debe usarse dentro de <FormProvider>");
  return ctx;
}
