import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  BookOpen, 
  Trophy, 
  Target, 
  TrendingUp, 
  Clock,
  Code,
  LogOut,
  Play,
  CheckCircle,
  Star
} from "lucide-react";
import { useCourses } from "@/hooks/useCourses";

interface UserProfile {
  name: string;
  email: string;
  level: string;
  category: 'slow' | 'medium' | 'fast';
}

interface DashboardProps {
  userProfile: UserProfile;
  onStartAssessment: () => void;
  onLogout: () => void;
  onContinueCourse: (courseName: string) => void; // ✅ added for dynamic continue
}

const Dashboard = ({ userProfile, onStartAssessment, onLogout, onContinueCourse }: DashboardProps) => {
  const { courses, loading } = useCourses();

  const getCategoryInfo = (category: string) => {
    switch (category) {
      case 'slow':
        return { color: 'info', icon: Clock, label: 'Steady Learner', description: 'Takes time to master concepts thoroughly' };
      case 'medium':
        return { color: 'warning', icon: TrendingUp, label: 'Balanced Learner', description: 'Learns at a consistent, moderate pace' };
      case 'fast':
        return { color: 'success', icon: Star, label: 'Quick Learner', description: 'Rapidly absorbs and applies new concepts' };
      default:
        return { color: 'secondary', icon: User, label: 'New Learner', description: 'Ready to start your coding journey' };
    }
  };

  const categoryInfo = getCategoryInfo(userProfile.category);
  const CategoryIcon = categoryInfo.icon;

  const achievements = [
    { id: 1, title: "First Steps", description: "Completed your first lesson", earned: true },
    { id: 2, title: "Week Streak", description: "7 days of consistent learning", earned: true },
    { id: 3, title: "Quick Learner", description: "Completed 3 courses", earned: false },
  ];

  const totalCompletedLessons = courses.reduce((sum, course) => sum + (course.completed_lessons || 0), 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CodeLearn
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">Welcome back, {userProfile.name}</span>
            <Button variant="ghost" size="sm" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="shadow-card">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto flex items-center justify-center mb-4">
                  <User className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-xl">{userProfile.name}</CardTitle>
                <CardDescription>{userProfile.email}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Badge 
                    variant="secondary" 
                    className={`mb-2 ${
                      categoryInfo.color === 'success' ? 'bg-success text-success-foreground' :
                      categoryInfo.color === 'warning' ? 'bg-warning text-warning-foreground' :
                      categoryInfo.color === 'info' ? 'bg-info text-info-foreground' :
                      'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    <CategoryIcon className="h-3 w-3 mr-1" />
                    {categoryInfo.label}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    {categoryInfo.description}
                  </p>
                </div>
                
                <Button onClick={onStartAssessment} className="w-full" variant="outline">
                  <Target className="h-4 w-4 mr-2" />
                  Retake Assessment
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Courses</span>
                  <span className="font-semibold">{courses.length} Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Lessons</span>
                  <span className="font-semibold">{totalCompletedLessons} Completed</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Streak</span>
                  <span className="font-semibold">7 Days</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-hero rounded-lg p-6">
              <h1 className="text-3xl font-bold mb-2">Welcome back, {userProfile.name}!</h1>
              <p className="text-muted-foreground mb-4">
                Continue your coding journey. You're doing great as a {categoryInfo.label.toLowerCase()}!
              </p>
              <Button className="bg-gradient-primary hover:opacity-90 transition-opacity" onClick={() => onContinueCourse("React Basics")}>
                <Play className="h-4 w-4 mr-2" />
                Continue Learning
              </Button>
            </div>

            {/* Current Courses */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Your Courses
                </CardTitle>
                <CardDescription>Continue where you left off</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {courses.map((userCourse) => (
                      <div key={userCourse.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2">{userCourse.course.title}</h3>
                          {/* ✅ Removed lessons completed line */}
                          <Progress value={userCourse.progress} className="w-full h-2" />
                        </div>
                        <Button 
                          size="sm" 
                          className="ml-4"
                          onClick={() => onContinueCourse(userCourse.course.title)} // ✅ makes Continue dynamic
                        >
                          Continue
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="h-5 w-5 mr-2" />
                  Achievements
                </CardTitle>
                <CardDescription>Track your learning milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {achievements.map((achievement) => (
                    <div 
                      key={achievement.id} 
                      className={`p-4 border rounded-lg ${
                        achievement.earned ? 'bg-success/10 border-success/20' : 'bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{achievement.title}</h4>
                        {achievement.earned ? (
                          <CheckCircle className="h-5 w-5 text-success" />
                        ) : (
                          <div className="h-5 w-5 border-2 border-muted-foreground rounded-full" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
