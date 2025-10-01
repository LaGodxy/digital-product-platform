import { Download, BookOpen, Code, Video, FileText, Palette, type LucideIcon } from "lucide-react"

export interface Product {
  id: number
  name: string
  description: string
  fullDescription?: string
  price: number
  category: string
  icon: LucideIcon
  features?: string[]
}

export const products: Product[] = [
  {
    id: 1,
    name: "Complete Web Development Course",
    description: "Master modern web development from scratch with hands-on projects",
    fullDescription:
      "This comprehensive course covers everything you need to become a professional web developer. Learn HTML, CSS, JavaScript, React, Node.js, and more through practical projects and expert instruction.",
    price: 49999,
    category: "Course",
    icon: Code,
    features: [
      "50+ hours of video content",
      "Lifetime access to course materials",
      "10 real-world projects",
      "Certificate of completion",
      "Community support",
    ],
  },
  {
    id: 2,
    name: "Digital Marketing Mastery",
    description: "Learn proven strategies to grow your business online",
    fullDescription:
      "Transform your marketing skills with this comprehensive guide to digital marketing. Master SEO, social media marketing, email campaigns, and analytics to drive real business results.",
    price: 39999,
    category: "Course",
    icon: BookOpen,
    features: [
      "30+ hours of training",
      "Marketing templates included",
      "Case studies from top brands",
      "Actionable strategies",
      "Regular updates",
    ],
  },
  {
    id: 3,
    name: "Premium UI Kit Bundle",
    description: "500+ components for your next project",
    fullDescription:
      "Speed up your design and development workflow with this extensive collection of professionally designed UI components. Compatible with popular frameworks and fully customizable.",
    price: 79999,
    category: "Software",
    icon: Download,
    features: [
      "500+ UI components",
      "Multiple framework support",
      "Figma source files",
      "Regular updates",
      "Commercial license",
    ],
  },
  {
    id: 4,
    name: "Video Editing Masterclass",
    description: "Professional video editing techniques and workflows",
    fullDescription:
      "Learn professional video editing from industry experts. Master advanced techniques, color grading, audio mixing, and efficient workflows used by top content creators.",
    price: 59999,
    category: "Course",
    icon: Video,
    features: [
      "40+ hours of content",
      "Project files included",
      "Industry-standard techniques",
      "Software tutorials",
      "Portfolio projects",
    ],
  },
  {
    id: 5,
    name: "Business Plan Template Pack",
    description: "Professional templates for startups and entrepreneurs",
    fullDescription:
      "Get your business off the ground with these professionally designed business plan templates. Includes financial projections, market analysis, and pitch deck templates.",
    price: 29999,
    category: "Template",
    icon: FileText,
    features: [
      "15+ template variations",
      "Editable in Word & Google Docs",
      "Financial calculators",
      "Pitch deck templates",
      "Step-by-step guide",
    ],
  },
  {
    id: 6,
    name: "Graphic Design Essentials",
    description: "Learn design principles and create stunning visuals",
    fullDescription:
      "Master the fundamentals of graphic design and create professional visuals for any medium. Learn typography, color theory, composition, and industry-standard tools.",
    price: 44999,
    category: "Course",
    icon: Palette,
    features: [
      "35+ hours of lessons",
      "Design project files",
      "Software training",
      "Portfolio building",
      "Design resources library",
    ],
  },
]

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.slice(0, 3)
}
