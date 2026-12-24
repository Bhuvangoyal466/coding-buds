export type CourseId = "scratch" | "python" | "web" | "java" | "ai";

export interface Course {
  id: CourseId;
  slug: string;
  name: string;
  subtitle: string;
  ages: string;
  level: string;
  /** Left out where the number of sessions has not been confirmed. */
  sessions?: string;
  color: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  note: string;
  category: { description: string; icon: string };
}

export const courses: Course[] = [
  {
    id: "scratch", slug: "scratch", name: "Scratch", subtitle: "Your child's first step into coding",
    ages: "6–10", level: "Beginner", sessions: "48 sessions", color: "#1f8b57",
    image: "/assets/images/scratch-game.webp", imageAlt: "Scratch programming course for children aged 6 to 10",
    summary: "Games, animations and stories. Children learn logic with drag-and-drop blocks, without typing.",
    highlights: ["Build real games and animations", "Grows logical thinking", "No prior experience needed"],
    note: "Perfect for complete beginners aged 6–10",
    category: { description: "Build games and animations with visual programming blocks.", icon: "/assets/images/category-1.svg" },
  },
  {
    id: "python", slug: "python", name: "Python", subtitle: "The language Google, NASA and Netflix use",
    ages: "10–14", level: "Intermediate", sessions: "48 sessions", color: "#d93464",
    image: "/assets/images/python-class.webp", imageAlt: "Python programming course for children aged 10 to 14",
    summary: "Real code. Children build games and apps and learn logic by solving real problems.",
    highlights: ["Text-based coding from day one", "Games, apps and logic", "A skill used by top tech companies"],
    note: "A natural step up after Scratch",
    category: { description: "Write real code and build apps, games and logic puzzles.", icon: "/assets/images/category-2.svg" },
  },
  {
    id: "web", slug: "web-dev", name: "Web Development", subtitle: "Build websites your child can show off",
    ages: "10–14", level: "Intermediate", sessions: "48 sessions", color: "#1f63d6",
    image: "/assets/images/web-development.webp", imageAlt: "Web development course teaching HTML, CSS and JavaScript",
    summary: "HTML, CSS and JavaScript. Children publish a real website of their own.",
    highlights: ["Publish a real live website", "Design, layout and interactivity", "A portfolio they can show"],
    note: "Ideal for creative children who love visible results",
    category: { description: "Learn HTML, CSS and JavaScript and publish a real website.", icon: "/assets/images/category-3.svg" },
  },
  {
    id: "java", slug: "java", name: "Java", subtitle: "Computer science for ambitious learners",
    ages: "10–14", level: "Intermediate", sessions: "48 sessions", color: "#b45f06",
    image: "/assets/images/java.webp", imageAlt: "Java programming course building computer science foundations",
    summary: "Object-oriented programming and computer science foundations.",
    highlights: ["Supports school CS syllabuses", "Exam and competition practice", "Object-oriented programming"],
    note: "Best for a head start on school computer science",
    category: { description: "Object-oriented programming and computer science foundations.", icon: "/assets/images/category-4.svg" },
  },
  {
    id: "ai", slug: "ai", name: "Beginner AI", subtitle: "Understand the technology around you",
    ages: "10–14", level: "Beginner", color: "#5640dd",
    image: "/assets/images/ai.svg", imageAlt: "Diagram of a small neural network",
    summary: "How AI works, built through child-friendly projects.",
    highlights: ["How computers learn from examples", "Hands-on, child-friendly projects", "Using AI safely and fairly"],
    note: "For curious children who ask how smart apps work",
    category: { description: "Discover how AI works through child-friendly projects.", icon: "/assets/images/category-5.svg" },
  },
];
