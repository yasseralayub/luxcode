export function saveToken(token: string) {
  if (typeof window !== "undefined") localStorage.setItem("luxcode_token", token);
}
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("luxcode_token");
}
export function clearToken() {
  if (typeof window !== "undefined") localStorage.removeItem("luxcode_token");
}
