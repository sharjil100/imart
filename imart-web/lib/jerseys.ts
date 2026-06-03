export type Jersey = {
  slug: string;
  country: string;
  tag: string;
  no: string;
  colors: [string, string];
  price: string;
  moq: string;
};

// Wholesale "from" price per unit in Bangladeshi Taka (৳) + minimum order qty — demo numbers.
export const jerseys: Jersey[] = [
  { slug: "argentina", country: "Argentina", tag: "La Albiceleste", no: "10", colors: ["#75AADB", "#ffffff"], price: "৳490", moq: "50 pcs" },
  { slug: "brazil", country: "Brazil", tag: "Seleção", no: "10", colors: ["#FFDF00", "#009C3B"], price: "৳490", moq: "50 pcs" },
  { slug: "france", country: "France", tag: "Les Bleus", no: "10", colors: ["#1E3A8A", "#EF4444"], price: "৳540", moq: "50 pcs" },
  { slug: "germany", country: "Germany", tag: "Die Mannschaft", no: "13", colors: ["#f4f4f6", "#111111"], price: "৳540", moq: "50 pcs" },
  { slug: "spain", country: "Spain", tag: "La Roja", no: "9", colors: ["#C60B1E", "#FFC400"], price: "৳490", moq: "50 pcs" },
  { slug: "portugal", country: "Portugal", tag: "A Seleção", no: "7", colors: ["#9B1B1B", "#0B7A3B"], price: "৳540", moq: "50 pcs" },
  { slug: "england", country: "England", tag: "Three Lions", no: "9", colors: ["#f4f4f6", "#1D4ED8"], price: "৳590", moq: "50 pcs" },
  { slug: "netherlands", country: "Netherlands", tag: "Oranje", no: "11", colors: ["#FF6A00", "#111111"], price: "৳490", moq: "50 pcs" },
];
