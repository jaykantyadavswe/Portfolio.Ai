import {
  BrainCircuit,
  FileSearch,
  MessageSquare,
  Workflow,
} from "lucide-react";

import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "AI Resume Screening System",
    category: "AI Engineering",
    description:
      "An AI-powered application designed to analyze resumes against job descriptions.",
    problem:
      "Manually comparing multiple resumes against a job description can be time-consuming.",
    solution:
      "Explore structured resume extraction, job matching, validation, and candidate ranking.",
    technologies: ["Python", "FastAPI", "React", "Pydantic", "LLM"],
    icon: BrainCircuit,
    status: "In Progress",
    featured: true,
  },
  {
    id: 2,
    title: "DocuMind AI",
    category: "Document Intelligence",
    description:
      "A document intelligence application concept for extracting and understanding PDF content.",
    problem:
      "Finding relevant information in lengthy documents takes time.",
    solution:
      "Build PDF extraction, summarization, structured output, and document question answering.",
    technologies: ["Python", "FastAPI", "Pydantic", "React"],
    icon: FileSearch,
    status: "Planned",
  },
  {
    id: 3,
    title: "AI Chatbot",
    category: "AI Application",
    description:
      "An interactive chatbot application powered by a large language model.",
    problem:
      "Users need a simple interface to interact with language models.",
    solution:
      "Connect an LLM API to a backend and build a conversational frontend.",
    technologies: ["Python", "FastAPI", "React", "LLM API"],
    icon: MessageSquare,
    status: "In Progress",
  },
  {
    id: 4,
    title: "RAG Application",
    category: "Generative AI",
    description:
      "A retrieval-augmented generation application concept for answering questions using external knowledge.",
    problem:
      "A language model may not have access to information in a user's private documents.",
    solution:
      "Explore document retrieval and context-based response generation.",
    technologies: ["Python", "LLM", "Vector Database"],
    icon: Workflow,
    status: "Planned",
  },
];