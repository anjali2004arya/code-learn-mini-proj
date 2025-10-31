import { useParams, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Clock,
  Target,
  BookOpen,
  Code,
  Zap,
  CheckCircle,
  Star,
  TrendingUp,
  ExternalLink,
  Rocket,
  Lightbulb
} from "lucide-react";

// Define course content for each learner type
const courses: Record<
  string,
  {
    title: string;
    description: string;
    links: { name: string; url: string }[];
    prerequisites?: string[];
    duration?: string;
    learningMethodology?: string;
  }
> = {
  javascript: {
    title: "JavaScript Fundamentals",
    description:
      "Master the basics of JavaScript including variables, functions, loops, and DOM manipulation.",
    prerequisites: ["Basic HTML & CSS knowledge"],
    duration: "Approx. 20 hours",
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
    learningMethodology: "Perfect for learners who like experimenting with styles and visual layouts.",
    links: [
      { name: "MDN CSS Reference", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "CSS Tricks", url: "https://css-tricks.com/" },
      { name: "FreeCodeCamp Responsive Design", url: "https://www.freecodecamp.org/learn/responsive-web-design/" },
    ],
  },
};

// Learner-specific content variations with DIFFERENT PROJECTS
const learnerTypeContent: Record<
  string,
  Record<
    string,
    {
      duration: string;
      pace: string;
      modules: string[];
      projects: string[];
      additionalResources?: { name: string; url: string }[];
    }
  >
> = {
  javascript: {
    slow: {
      duration: "Approx. 40 hours (10 weeks)",
      pace: "Detailed explanations with extra practice exercises. Take your time to master each concept thoroughly.",
      modules: [
        "Week 1-2: Introduction to JavaScript & Variables",
        "Week 3-4: Data Types & Operators in depth",
        "Week 5-6: Functions & Scope with extensive examples",
        "Week 7-8: DOM Manipulation fundamentals",
        "Week 9-10: Events & Final Project with detailed guidance",
      ],
      projects: [
        "Simple Counter App - Learn basic variables and functions",
        "Color Picker Tool - Practice DOM manipulation",
        "Personal Bio Page with Interactivity - Combine HTML, CSS, and JS",
        "Simple Form Validator - Work with events and conditions",
        "Basic Quiz App - Final project bringing all concepts together"
      ],
      additionalResources: [
        { name: "JavaScript for Beginners - Step by Step", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk" },
        { name: "JavaScript Simplified Course", url: "https://javascriptsimplified.com/" },
      ],
    },
    medium: {
      duration: "Approx. 25 hours (6-7 weeks)",
      pace: "Standard pace with balanced practice. Perfect mix of theory and hands-on coding.",
      modules: [
        "Week 1: JavaScript Basics & Data Types",
        "Week 2-3: Functions, Scope & Control Flow",
        "Week 4-5: DOM Manipulation & Events",
        "Week 6-7: Projects & Advanced Concepts",
      ],
      projects: [
        "To-Do List with Local Storage - CRUD operations",
        "Calculator with Advanced Functions - Logic building",
        "Interactive Quiz with Timer - Events and state management",
        "Weather Dashboard - API integration basics",
        "Mini E-commerce Cart - Complex data handling"
      ],
      additionalResources: [
        { name: "JavaScript30 - Build 30 things", url: "https://javascript30.com/" },
      ],
    },
    fast: {
      duration: "Approx. 15 hours (2-3 weeks)",
      pace: "Fast-paced with challenging exercises. Accelerated learning for quick absorption.",
      modules: [
        "Week 1: JS Fundamentals, Functions & Scope",
        "Week 2: DOM, Events & Async Programming",
        "Week 3: Advanced Concepts & Complex Projects",
      ],
      projects: [
        "Real-time Chat Interface - WebSocket implementation",
        "Advanced Calculator with Scientific Functions - Complex logic",
        "Dynamic Data Visualization Dashboard - Charts and graphs",
        "Expense Tracker with Charts - Full CRUD with analytics",
        "Browser Extension - Chrome extension development"
      ],
      additionalResources: [
        { name: "You Don't Know JS (book series)", url: "https://github.com/getify/You-Dont-Know-JS" },
        { name: "JavaScript: The Hard Parts", url: "https://frontendmasters.com/" },
      ],
    },
  },
  react: {
    slow: {
      duration: "Approx. 45 hours (10-12 weeks)",
      pace: "Step-by-step approach with detailed examples. Build solid React foundations gradually.",
      modules: [
        "Week 1-2: React Basics & JSX",
        "Week 3-4: Components & Props in detail",
        "Week 5-6: State Management fundamentals",
        "Week 7-8: Lifecycle & Hooks explained thoroughly",
        "Week 9-10: Context API & Basic Routing",
        "Week 11-12: Final Project with mentorship",
      ],
      projects: [
        "Static Profile Card - Learn JSX and components",
        "Simple Counter with State - Understand useState hook",
        "Basic To-Do App - Props and state management",
        "Recipe Display App - Component composition",
        "Simple Blog with Routing - Multi-page React app"
      ],
      additionalResources: [
        { name: "React for Beginners", url: "https://reactforbeginners.com/" },
      ],
    },
    medium: {
      duration: "Approx. 30 hours (7-8 weeks)",
      pace: "Moderate pace with practical projects. Balanced learning with real-world applications.",
      modules: [
        "Week 1-2: React Fundamentals & Components",
        "Week 3-4: State, Props & Lifecycle",
        "Week 5-6: Hooks, Context & Routing",
        "Week 7-8: Advanced Patterns & Projects",
      ],
      projects: [
        "To-Do App with React Hooks - State management",
        "Weather App with API - Fetch data and display",
        "E-commerce Product Catalog - Complex components",
        "Simple Blog with Comments - CRUD operations",
        "Social Media Dashboard - Context API and routing"
      ],
      additionalResources: [
        { name: "Epic React by Kent C. Dodds", url: "https://epicreact.dev/" },
      ],
    },
    fast: {
      duration: "Approx. 18 hours (3-4 weeks)",
      pace: "Accelerated learning with complex projects. Dive deep into advanced React quickly.",
      modules: [
        "Week 1: React Core, Components & Hooks",
        "Week 2: State Management, Context & Routing",
        "Week 3: Advanced Patterns & Performance",
        "Week 4: Complex Project & Best Practices",
      ],
      projects: [
        "Full-Stack Task Manager - React + Backend integration",
        "Real-time Collaborative Whiteboard - WebSockets and Canvas",
        "Advanced E-commerce Platform - Redux, payments, auth",
        "Video Streaming Platform - Complex state and performance",
        "Developer Portfolio with CMS - Headless CMS integration"
      ],
      additionalResources: [
        { name: "Advanced React Patterns", url: "https://frontendmasters.com/" },
      ],
    },
  },
  css: {
    slow: {
      duration: "Approx. 35 hours (9-10 weeks)",
      pace: "Thorough coverage with plenty of practice. Master styling concepts at your own pace.",
      modules: [
        "Week 1-2: CSS Basics & Selectors",
        "Week 3-4: Box Model & Positioning",
        "Week 5-6: Flexbox in depth",
        "Week 7-8: Grid Layout extensively",
        "Week 9-10: Responsive Design & Final Project",
      ],
      projects: [
        "Simple Card Layout - Learn box model basics",
        "Basic Navigation Bar - Flexbox practice",
        "Photo Gallery Grid - CSS Grid fundamentals",
        "Mobile-first Landing Page - Responsive design",
        "Simple Portfolio Page - Combine all concepts"
      ],
      additionalResources: [
        { name: "CSS for Beginners", url: "https://www.youtube.com/watch?v=1Rs2ND1ryYc" },
      ],
    },
    medium: {
      duration: "Approx. 20 hours (5-6 weeks)",
      pace: "Balanced approach with hands-on projects. Learn modern CSS techniques effectively.",
      modules: [
        "Week 1: CSS Fundamentals & Selectors",
        "Week 2-3: Layout Techniques (Flexbox & Grid)",
        "Week 4-5: Responsive Design & Animations",
        "Week 6: Advanced Styling & Project",
      ],
      projects: [
        "Portfolio Landing Page - Modern layout design",
        "Responsive Navigation Bar - Mobile-friendly menu",
        "Product Card Showcase - Advanced Flexbox/Grid",
        "Animated Login Page - CSS transitions and animations",
        "Complete Business Website - Full responsive site"
      ],
      additionalResources: [
        { name: "CSS Grid by Wes Bos", url: "https://cssgrid.io/" },
      ],
    },
    fast: {
      duration: "Approx. 12 hours (2-3 weeks)",
      pace: "Intensive learning with complex designs. Master modern CSS quickly with challenges.",
      modules: [
        "Week 1: CSS Essentials & Modern Layouts",
        "Week 2: Advanced Flexbox, Grid & Animations",
        "Week 3: Complex Responsive Projects",
      ],
      projects: [
        "Advanced Dashboard UI - Complex grid layouts",
        "3D Card Effects Gallery - Advanced animations and transforms",
        "Glassmorphism Design System - Modern styling trends",
        "Interactive Pricing Table - Complex hover effects",
        "Full E-commerce Homepage - Production-ready design"
      ],
      additionalResources: [
        { name: "Advanced CSS and Sass", url: "https://www.udemy.com/course/advanced-css-and-sass/" },
      ],
    },
  },
};

export default function Course() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get learner type from navigation state
  const learnerType = location.state?.learnerType || 'medium';
  
  const course = courses[id || ""];
  const learnerContent = learnerTypeContent[id || ""]?.[learnerType];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl text-red-600">Course Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Please go back and select a valid course from the dashboard.
            </p>
            <Button onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Get learner type label and icon
  const getLearnerInfo = (type: string) => {
    switch (type) {
      case 'slow': 
        return { 
          label: 'Steady Learner', 
          icon: Clock, 
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          gradient: 'from-blue-50 to-cyan-50'
        };
      case 'medium': 
        return { 
          label: 'Balanced Learner', 
          icon: TrendingUp, 
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          gradient: 'from-yellow-50 to-orange-50'
        };
      case 'fast': 
        return { 
          label: 'Quick Learner', 
          icon: Star, 
          color: 'bg-green-100 text-green-800 border-green-200',
          gradient: 'from-green-50 to-emerald-50'
        };
      default: 
        return { 
          label: 'Learner', 
          icon: BookOpen, 
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          gradient: 'from-gray-50 to-slate-50'
        };
    }
  };

  const learnerInfo = getLearnerInfo(learnerType);
  const LearnerIcon = learnerInfo.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50 backdrop-blur-sm bg-card/95">
        <div className="container mx-auto px-4 py-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Hero Section */}
        <div className={`bg-gradient-to-r ${learnerInfo.gradient} rounded-xl p-8 mb-8 border shadow-lg`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold">{course.title}</h1>
                </div>
              </div>
              <p className="text-lg text-muted-foreground mb-4">
                {course.description}
              </p>
            </div>
            <Badge className={`${learnerInfo.color} border flex items-center gap-1 px-3 py-1`}>
              <LearnerIcon className="h-3 w-3" />
              {learnerInfo.label}
            </Badge>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white/50 backdrop-blur rounded-lg p-4 border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Clock className="h-4 w-4" />
                Duration
              </div>
              <p className="font-semibold">{learnerContent?.duration || course.duration}</p>
            </div>
            <div className="bg-white/50 backdrop-blur rounded-lg p-4 border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Target className="h-4 w-4" />
                Projects
              </div>
              <p className="font-semibold">{learnerContent?.projects.length || 0} Hands-on Projects</p>
            </div>
            <div className="bg-white/50 backdrop-blur rounded-lg p-4 border">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <BookOpen className="h-4 w-4" />
                Modules
              </div>
              <p className="font-semibold">{learnerContent?.modules.length || 0} Learning Modules</p>
            </div>
          </div>
        </div>

        {/* Personalized Learning Pace */}
        {learnerContent && (
          <Card className="mb-8 shadow-card border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Your Personalized Learning Path
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {learnerContent.pace}
              </p>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Learning Path */}
            {learnerContent && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-primary" />
                    Your Learning Path
                  </CardTitle>
                  <CardDescription>
                    Follow this structured path designed for {learnerInfo.label.toLowerCase()}s
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {learnerContent.modules.map((module, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-sm">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{module}</p>
                        </div>
                        <CheckCircle className="h-5 w-5 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Projects Section - Different for each learner type */}
            {learnerContent?.projects && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Projects You'll Build
                  </CardTitle>
                  <CardDescription>
                    Hands-on projects tailored to your learning pace
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {learnerContent.projects.map((project, index) => (
                      <div 
                        key={index} 
                        className="flex items-start gap-3 p-4 rounded-lg border hover:border-primary/50 transition-all hover:shadow-md bg-card"
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
                            <Code className="h-4 w-4 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{project}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Learning Resources */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Recommended Resources
                </CardTitle>
                <CardDescription>
                  Curated learning materials to support your journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {course.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 rounded-lg border hover:border-primary/50 transition-all hover:shadow-md bg-card group"
                    >
                      <span className="font-medium text-sm group-hover:text-primary transition-colors">
                        {link.name}
                      </span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Additional Resources for Learner Type */}
            {learnerContent?.additionalResources && (
              <Card className="shadow-card border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Star className="h-5 w-5" />
                    Bonus Resources for {learnerInfo.label}s
                  </CardTitle>
                  <CardDescription>
                    Extra materials specially selected for your learning style
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {learnerContent.additionalResources.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 rounded-lg border border-primary/20 hover:border-primary/50 transition-all hover:shadow-md bg-primary/5 group"
                      >
                        <span className="font-medium text-sm group-hover:text-primary transition-colors">
                          {link.name}
                        </span>
                        <ExternalLink className="h-4 w-4 text-primary/60 group-hover:text-primary transition-colors" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Prerequisites */}
            {course.prerequisites && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">Prerequisites</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {course.prerequisites.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Course Stats */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Course Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Difficulty</span>
                  <Badge variant="secondary">
                    {learnerType === 'slow' ? 'Beginner Friendly' : 
                     learnerType === 'medium' ? 'Intermediate' : 'Advanced'}
                  </Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Learning Style</span>
                  <span className="font-medium">{learnerInfo.label}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Certificate</span>
                  <span className="font-medium">✓ Included</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
