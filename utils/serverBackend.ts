export function getBackendOrigin(): string {
  const rawBackend =
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    process.env.BACKEND_IP ||
    "3.92.74.11";
  return rawBackend.startsWith("http://") || rawBackend.startsWith("https://")
    ? rawBackend.replace(/\/+$/, "")
    : `http://${rawBackend.replace(/\/+$/, "")}`;
}
