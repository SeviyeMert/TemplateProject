import { createContext, useState, useContext, useEffect } from "react";

const LocalStorageContext = createContext();

export const useLocalStorage = () => useContext(LocalStorageContext);

export const LocalStorageProvider = ({ children }) => {
  const [storageData, setStorageData] = useState(() => {
    const data = localStorage.getItem("user");
    return data ? JSON.parse(data) : null;
  });

  useEffect(() => {
    if (storageData) {
      localStorage.setItem("user", JSON.stringify(storageData));
    } else {
      localStorage.removeItem("user");
    }
  }, [storageData]);

  return (
    <LocalStorageContext.Provider value={{ storageData, setStorageData }}>
      {children}
    </LocalStorageContext.Provider>
  );
};
