import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import Dashboard from "@/components/Dashboard";
import Assessment from "@/components/Assessment";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [currentView, setCurrentView] = useState<"dashboard" | "assessment">("dashboard");
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserProfile();
    }
  }, [user]);

  const fetchUserProfile = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user?.id)
        .single();

      if (error) throw error;
      setUserProfile(data);
    } catch (error: any) {
      console.error("Error fetching profile:", error);
      toast({
        title: "Error",
        description: "Failed to load profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteAssessment = async (category: "slow" | "medium" | "fast") => {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ learning_category: category })
        .eq("id", user?.id);

      if (error) throw error;

      setUserProfile((prev: any) => ({ ...prev, learning_category: category }));
      setCurrentView("dashboard");

      toast({
        title: "Assessment Complete!",
        description: "Your learning profile has been updated.",
      });
    } catch (error: any) {
      console.error("Error updating profile:", error);
      toast({
        title: "Error",
        description: "Failed to save assessment results",
        variant: "destructive",
      });
    }
  };

  // ✅ UPDATED: Pass learner type to course page
  const handleContinueCourse = (courseName: string) => {
    const routeMap: Record<string, string> = {
      "JavaScript Fundamentals": "javascript",
      "React Basics": "react",
      "CSS Advanced": "css",
    };

    const id = routeMap[courseName];
    if (id) {
      // ✅ Pass the learner type via state
      navigate(`/courses/${id}`, {
        state: { 
          learnerType: userProfile.learning_category || "medium" 
        }
      });
    } else {
      toast({
        title: "Course not found",
        description: "This course is not yet available.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {currentView === "dashboard" && (
        <Dashboard
          userProfile={{
            name: userProfile.name,
            email: userProfile.email,
            level: "beginner",
            category: userProfile.learning_category || "medium",
          }}
          onStartAssessment={() => setCurrentView("assessment")}
          onLogout={signOut}
          onContinueCourse={handleContinueCourse}
        />
      )}

      {currentView === "assessment" && (
        <Assessment
          onComplete={handleCompleteAssessment}
          onBack={() => setCurrentView("dashboard")}
        />
      )}
    </div>
  );
};

export default Index;
