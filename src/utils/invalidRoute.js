import { useLocation } from "react-router-dom";

export function useCheckRoute() {
  const location = useLocation();
  const currentPath = location.pathname;

  return !(currentPath === "/Organization" || currentPath === "/admin-login" || currentPath === "/venue-manager");
}