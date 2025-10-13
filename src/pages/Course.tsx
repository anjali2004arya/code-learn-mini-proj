import { useParams } from "react-router-dom";

const courses: Record<
  string,
  { 
    title: string; 
    description: string; 
    links: { name: string; url: string }[]; 
    prerequisites?: string[];
    duration?: string;
    projects?: string[];
    learningMethodology?: string;
  }
> = {
  javascript: {
    title: "JavaScript Fundamentals",
    description:
      "Master the basics of JavaScript including variables, functions, loops, and DOM manipulation.",
    prerequisites: ["Basic HTML & CSS knowledge"],
    duration: "Approx. 20 hours",
    projects: ["To-Do App", "Calculator", "Interactive Quiz"],
    learningMethodology: "If you are a hands-on learner who prefers building while learning, this is the perfect course for you.",
    links: [
      { name: "MDN JavaScript Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "FreeCodeCamp JS Course", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/" },
      { name: "W3Schools JS Tutorial", url: "https://www.w3schools.com/js/" },
    ],
  },
  react: {
    title: "React Basics",
    description:
      "Learn to build interactive UIs with components, props, hooks, and React Router.",
    prerequisites: ["JavaScript Fundamentals", "Basic HTML & CSS"],
    duration: "Approx. 25 hours",
    projects: ["To-Do App with React", "Weather App", "Simple Blog"],
    learningMethodology: "Ideal for learners who enjoy building interactive user interfaces while learning concepts.",
    links: [
      { name: "React Official Docs", url: "https://react.dev/learn" },
      { name: "Scrimba React Course", url: "https://scrimba.com/learn/learnreact" },
      { name: "FreeCodeCamp React", url: "https://www.freecodecamp.org/learn/front-end-development-libraries/react/" },
    ],
  },
  css: {
    title: "CSS Advanced",
    description:
      "Explore advanced styling with Flexbox, Grid, animations, and responsive layouts.",
    prerequisites: ["Basic HTML & CSS knowledge"],
    duration: "Approx. 15 hours",
    projects: ["Portfolio Page", "Landing Page", "Responsive Navigation Bar"],
    learningMethodology: "Perfect for learners who like experimenting with styles and visual layouts.",
    links: [
      { name: "MDN CSS Reference", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "CSS Tricks", url: "https://css-tricks.com/" },
      { name: "FreeCodeCamp Responsive Design", url: "https://www.freecodecamp.org/learn/responsive-web-design/" },
    ],
  },
};

export default function Course() {
  const { id } = useParams<{ id: string }>();
  const course = courses[id || ""];

  if (!course) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-semibold text-red-600">Course Not Found</h2>
        <p className="mt-2 text-gray-600">
          Please go back and select a valid course from the dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold mb-3">{course.title}</h1>
      <p className="text-gray-700 mb-4">{course.description}</p>

      {course.learningMethodology && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
          <p className="text-blue-800 font-medium">
            💡 {course.learningMethodology}
          </p>
        </div>
      )}

      {course.prerequisites && (
        <div className="mb-4">
          <h2 className="text-xl font-semibold mb-1">Prerequisites</h2>
          <ul className="list-disc pl-6 text-gray-700">
            {course.prerequisites.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {course.duration && (
        <p className="text-gray-600 mb-4">⏱ Estimated Duration: {course.duration}</p>
      )}

      {course.projects && (
        <div className="mb-4">
          <h2 className="text-xl font-semibold mb-1">Projects You'll Build</h2>
          <ul className="list-disc pl-6 text-gray-700">
            {course.projects.map((proj) => (
              <li key={proj}>{proj}</li>
            ))}
          </ul>
        </div>
      )}

      <h2 className="text-xl font-semibold mb-2">Recommended Learning Resources</h2>
      <ul className="list-disc pl-6 space-y-2">
        {course.links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
