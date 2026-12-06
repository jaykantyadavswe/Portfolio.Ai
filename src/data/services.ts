
import {
  Globe,
  BrainCircuit,
  Workflow,
  Server,
  Blocks,
  Database,
} from "lucide-react";

import type { Service } from "../types/services";

export const services: Service[] = [
  {
    id: 1,
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications designed to deliver useful digital experiences.",
    icon: Globe,
    offerings: [
      "Business Websites",
      "Landing Pages",
      "Personal Portfolios",
      "Full-Stack Applications",
      "Custom Dashboards",
    ],
    status: "available",
  },
  {
    id: 2,
    title: "AI Engineering",
    description:
      "Intelligent applications powered by large language models and modern AI technologies.",
    icon: BrainCircuit,
    offerings: [
      "AI Chatbots",
      "LLM Integrations",
      "RAG Applications",
      "Document Intelligence",
      "AI-Powered Search",
    ],
    status: "developing",
  },
  {
    id: 3,
    title: "AI Automation",
    description:
      "Automating repetitive workflows and connecting tools to improve business processes.",
    icon: Workflow,
    offerings: [
      "Workflow Automation",
      "API Integrations",
      "AI Assistants",
      "Document Processing",
      "Customer Support Automation",
    ],
    status: "developing",
  },
  {
    id: 4,
    title: "Backend Development",
    description:
      "Building application backends, APIs and database-connected services.",
    icon: Server,
    offerings: [
      "REST API Development",
      "Python & FastAPI",
      "Database Integration",
      "Authentication",
      "Backend Architecture",
    ],
    status: "available",
  },
  {
    id: 5,
    title: "SaaS & Digital Products",
    description:
      "Turning product ideas into functional prototypes, MVPs and scalable software.",
    icon: Blocks,
    offerings: [
      "MVP Development",
      "SaaS Applications",
      "Admin Panels",
      "Product Prototypes",
      "Business Software",
    ],
    status: "developing",
  },
  {
    id: 6,
    title: "Data Solutions",
    description:
      "Working with structured data to build useful processing and analytics solutions.",
    icon: Database,
    offerings: [
      "Data Processing",
      "SQL Solutions",
      "Data Visualization",
      "Analytics Dashboards",
    ],
    status: "developing",
  },
];
