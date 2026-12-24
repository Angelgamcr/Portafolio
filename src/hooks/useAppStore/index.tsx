import { useContext } from "react";
import { AppContext } from "./AuthContext";

// Funcion para obtener el Context y obtener las variables usadas en el Provider
// export const useAppStore = () => {
export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppStore must be used within a AppProvider");
  }
  return context;
};
