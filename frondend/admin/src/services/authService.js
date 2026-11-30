import api from "./api";

export class MissingTokenError extends Error {
  constructor() {
    super(
      "Login response mein token nahi mila. Backend response check karein."
    );
    this.name = "MissingTokenError";
  }
}

export async function loginAdmin(username, password) {
  const response = await api.post("/admin/login", { username, password });
  const token = response.data?.token;

  if (!token) {
    throw new MissingTokenError();
  }

  return token;
}
