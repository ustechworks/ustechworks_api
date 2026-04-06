export function createSlug(title: string) {
  return title
    .toLowerCase() // Convert to lowercase
    .replace(/[^\w\s-]/g, "") // Remove non-word characters
    .replace(/\s+/g, "-") // Replace spaces with dashes
    .replace(/-+/g, "-") // Replace consecutive dashes with a single dash
    .trim(); // Trim leading and trailing spaces
}
export function getSlugIndex(title: string) {
  const data = title.split("-");
  const index = data[data.length - 1];
  if (isNaN(+index)) return 0;
  return +index;
}
