import { useNavigate } from "react-router-dom";
import { ROUTES } from "../config/constants";
import { clearSession } from "../services/authStorage";

export default function useLogout() {
  const navigate = useNavigate();

  return function logout() {
    clearSession();
    navigate(ROUTES.login, { replace: true });
  };
}
