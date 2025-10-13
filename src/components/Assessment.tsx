import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Clock, 
  TrendingUp, 
  Star, 
  CheckCircle,
  Code,
  Brain
} from "lucide-react";

interface AssessmentProps {
  onComplete: (category: 'slow' | 'medium' | 'fast') => void;
  onBack: () => void;
}

const questions = [
  {
    id: 1,
    question: "How do you prefer to learn new programming concepts?",
    options: [
      { value: "slow", text: "Take my time, read documentation thoroughly, and practice extensively" },
      { value: "medium", text: "Read examples, try some practice, then apply the concept" },
      { value: "fast", text: "Quickly scan examples and start applying immediately" }
    ]
  },
  {
    id: 2,
    question: "When debugging code, what's your typical approach?",
    options: [
      { value: "slow", text: "Systematically check each line and understand every step" },
      { value: "medium", text: "Look for obvious errors first, then dig deeper if needed" },
      { value: "fast", text: "Make educated guesses and test solutions quickly" }
    ]
  },
  {
    id: 3,
    question: "How quickly do you typically complete coding exercises?",
    options: [
      { value: "slow", text: "I prefer to take my time and ensure my solution is perfect" },
      { value: "medium", text: "I work at a steady pace, balancing speed and accuracy" },
      { value: "fast", text: "I like to solve problems quickly and iterate if needed" }
    ]
  },
  {
    id: 4,
    question: "What's your preferred way to handle complex programming topics?",
    options: [
      { value: "slow", text: "Break them into very small parts and master each thoroughly" },
      { value: "medium", text: "Learn the basics first, then gradually add complexity" },
      { value: "fast", text: "Dive into the big picture and figure out details as I go" }
    ]
  },
  {
    id: 5,
    question: "How do you feel about coding challenges or time pressure?",
    options: [
      { value: "slow", text: "I prefer no time pressure to think things through completely" },
      { value: "medium", text: "Some time pressure is okay, but I need reasonable deadlines" },
      { value: "fast", text: "I thrive under pressure and enjoy quick problem-solving" }
    ]
  }
];

const Assessment = ({ onComplete, onBack }: AssessmentProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState<'slow' | 'medium' | 'fast' | null>(null);

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResult();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const calculateResult = () => {
    const scores = { slow: 0, medium: 0, fast: 0 };
    
    Object.values(answers).forEach(answer => {
      scores[answer as keyof typeof scores]++;
    });

    const maxScore = Math.max(scores.slow, scores.medium, scores.fast);
    const resultCategory = Object.entries(scores).find(([_, score]) => score === maxScore)?.[0] as 'slow' | 'medium' | 'fast';
    
    setResult(resultCategory);
    setIsCompleted(true);
  };

  const getResultInfo = (category: 'slow' | 'medium' | 'fast') => {
    switch (category) {
      case 'slow':
        return {
          icon: Clock,
          title: "Steady Learner",
          description: "You prefer to take your time and master concepts thoroughly. This methodical approach ensures deep understanding.",
          color: "info",
          recommendations: [
            "Extended practice sessions with detailed explanations",
            "Step-by-step tutorials with plenty of examples",
            "Regular review sessions to reinforce concepts",
            "No time pressure on assignments"
          ]
        };
      case 'medium':
        return {
          icon: TrendingUp,
          title: "Balanced Learner",
          description: "You learn at a steady, moderate pace, balancing speed with understanding. This is an excellent learning style.",
          color: "warning",
          recommendations: [
            "Mix of theory and hands-on practice",
            "Regular coding challenges with moderate difficulty",
            "Structured learning path with clear milestones",
            "Peer programming and group activities"
          ]
        };
      case 'fast':
        return {
          icon: Star,
          title: "Quick Learner",
          description: "You rapidly absorb new concepts and like to learn by doing. You thrive with challenging, fast-paced content.",
          color: "success",
          recommendations: [
            "Advanced challenges and complex projects",
            "Self-directed learning with minimal guidance",
            "Fast-paced courses with immediate application",
            "Opportunities to explore cutting-edge technologies"
          ]
        };
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentAnswer = answers[questions[currentQuestion]?.id] || "";

  if (isCompleted && result) {
    const resultInfo = getResultInfo(result);
    const ResultIcon = resultInfo.icon;

    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center">
            <Button variant="ghost" onClick={onBack} className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex items-center space-x-2">
              <Code className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                CodeLearn
              </span>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            {/* Results Card */}
            <Card className="shadow-glow mb-8">
              <CardHeader className="text-center">
                <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4 ${
                  resultInfo.color === 'success' ? 'bg-success' :
                  resultInfo.color === 'warning' ? 'bg-warning' :
                  'bg-info'
                }`}>
                  <ResultIcon className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl mb-2">Assessment Complete!</CardTitle>
                <Badge 
                  variant="secondary" 
                  className={`text-lg px-4 py-2 ${
                    resultInfo.color === 'success' ? 'bg-success text-success-foreground' :
                    resultInfo.color === 'warning' ? 'bg-warning text-warning-foreground' :
                    'bg-info text-info-foreground'
                  }`}
                >
                  {resultInfo.title}
                </Badge>
                <CardDescription className="text-base mt-4">
                  {resultInfo.description}
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Recommendations */}
            <Card className="shadow-card mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-5 w-5 mr-2" />
                  Personalized Recommendations
                </CardTitle>
                <CardDescription>
                  Based on your learning style, here's what we recommend:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {resultInfo.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-success mr-3 mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <Button onClick={() => onComplete(result)} className="bg-gradient-primary hover:opacity-90 transition-opacity">
                Continue to Dashboard
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setCurrentQuestion(0);
                  setAnswers({});
                  setIsCompleted(false);
                  setResult(null);
                }}
              >
                Retake Assessment
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Button variant="ghost" onClick={onBack} className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center space-x-2">
              <Code className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                CodeLearn
              </span>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Assessment Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question Card */}
          <Card className="shadow-glow">
            <CardHeader>
              <CardTitle className="text-xl">
                {questions[currentQuestion]?.question}
              </CardTitle>
              <CardDescription>
                Choose the option that best describes your learning style
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={currentAnswer} onValueChange={handleAnswerChange}>
                <div className="space-y-4">
                  {questions[currentQuestion]?.options.map((option, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <RadioGroupItem value={option.value} id={`option-${index}`} className="mt-1" />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer leading-relaxed">
                        {option.text}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button 
              variant="outline" 
              onClick={handlePrevious} 
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button 
              onClick={handleNext} 
              disabled={!currentAnswer}
              className="bg-gradient-primary hover:opacity-90 transition-opacity"
            >
              {currentQuestion === questions.length - 1 ? 'Finish Assessment' : 'Next Question'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessment;