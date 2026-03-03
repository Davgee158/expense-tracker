// Color mapping for all categories in the app
export const categoryColors: Record<string, string> = {
  Entertainment: "#277C78",
  Bills: "#82C9D7",
  "Dining Out": "#F2CDAC",
  "Personal Care": "#626070",
  Groceries: "#AF81BA",
  Education: "#BE6C49",
  Lifestyle: "#ADA13D",
  Shopping: "#C94736",
  Transportation: "#5A7E8C",
  General: "#98A0A6",
};

// Get category color, with fallback to gray
export function getCategoryColor(category: string): string {
  return categoryColors[category] || "#98A0A6";
}

// Get all available categories
export function getAllCategories(): string[] {
  return Object.keys(categoryColors);
}
