import { STORAGE_KEYS } from "../config/constants";

export function getToken() {
  return sessionStorage.getItem(STORAGE_KEYS.token);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function saveSession(token, username) {
  sessionStorage.setItem(STORAGE_KEYS.token, token);
  sessionStorage.setItem(STORAGE_KEYS.username, username);
}

export function clearSession() {
  sessionStorage.removeItem(STORAGE_KEYS.token);
  sessionStorage.removeItem(STORAGE_KEYS.username);
}

export function getUsername() {
  return sessionStorage.getItem(STORAGE_KEYS.username) || "Admin";
}
