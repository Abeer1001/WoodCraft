export type Blog = {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string;
  category: "Furniture" | "Wood Tips" | "Interior Design" | "Maintenance";
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  trending: boolean;
};

export const BLOG_CATEGORIES = ["All", "Furniture", "Wood Tips", "Interior Design", "Maintenance"];

export const blogs: Blog[] = [
  {
    id: 1,
    slug: "best-wooden-furniture-modern-homes-2026",
    title: "Best Wooden Furniture for Modern Homes 2026",
    description:
      "Discover the top wooden furniture trends transforming modern Indian homes in 2026 — from minimalist teak beds to statement sheesham sofas that combine tradition with contemporary style.",
    content: "",
    category: "Furniture",
    date: "May 8, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=500&fit=crop&auto=format",
    tags: ["wooden furniture", "modern homes", "interior design 2026", "teak wood"],
    trending: true,
  },
  {
    id: 2,
    slug: "how-to-maintain-wooden-furniture-long-life",
    title: "How to Maintain Wooden Furniture for Long Life",
    description:
      "Learn expert tips and techniques to clean, polish, and protect your wooden furniture from humidity, scratches, and termites — ensuring it stays beautiful for generations.",
    content: "",
    category: "Maintenance",
    date: "May 3, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=800&h=500&fit=crop&auto=format",
    tags: ["furniture maintenance", "wood care", "polish", "long lasting furniture"],
    trending: true,
  },
  {
    id: 3,
    slug: "top-10-wooden-sofa-designs-india",
    title: "Top 10 Wooden Sofa Designs in India 2026",
    description:
      "From royal carved sheesham to sleek mango wood frames — explore the 10 most popular wooden sofa designs loved by Indian homeowners for style, comfort, and durability.",
    content: "",
    category: "Furniture",
    date: "April 28, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=500&fit=crop&auto=format",
    tags: ["wooden sofa", "sofa designs india", "sheesham sofa", "living room furniture"],
    trending: false,
  },
  {
    id: 4,
    slug: "solid-wood-vs-engineered-wood-which-is-better",
    title: "Solid Wood vs Engineered Wood: Which is Better?",
    description:
      "An in-depth comparison of solid wood and engineered wood furniture — covering durability, cost, maintenance, and which option suits Indian climate and budget the best.",
    content: "",
    category: "Wood Tips",
    date: "April 21, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&h=500&fit=crop&auto=format",
    tags: ["solid wood", "engineered wood", "MDF", "plywood furniture", "wood comparison"],
    trending: true,
  },
  {
    id: 5,
    slug: "wooden-furniture-interior-design-tips",
    title: "Wooden Furniture Interior Design Tips for Every Room",
    description:
      "Transform your home with these professional interior design tips on pairing wooden furniture with the right colors, fabrics, and lighting for a warm, luxurious living space.",
    content: "",
    category: "Interior Design",
    date: "April 14, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=500&fit=crop&auto=format",
    tags: ["interior design", "wooden furniture tips", "home decor", "room styling"],
    trending: false,
  },
  {
    id: 6,
    slug: "why-teak-wood-best-choice-furniture",
    title: "Why Teak Wood is the Best Choice for Furniture",
    description:
      "Teak wood has been the gold standard for premium furniture for centuries. Find out why its natural oils, grain strength, and weather resistance make it unbeatable for Indian homes.",
    content: "",
    category: "Wood Tips",
    date: "April 7, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&h=500&fit=crop&auto=format",
    tags: ["teak wood", "best wood furniture", "teak properties", "premium furniture"],
    trending: true,
  },
];
