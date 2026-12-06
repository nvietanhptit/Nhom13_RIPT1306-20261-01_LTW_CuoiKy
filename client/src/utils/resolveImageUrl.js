const SERVER_ORIGIN = import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "");

export const resolveImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${SERVER_ORIGIN}${path}`;
};
