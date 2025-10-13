import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./hooks/useAuth";

// Pages
import Index from "./pages/Index"; // Dashboard (shown after login)
import Auth from "./pages/Auth";   // Login / Signup
import NotFound from "./pages/NotFound";
import Course from "./pages/Course"; // Individual course page

const queryClient = new QueryClient();

// Handles routing based on login status
const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* If logged in → Dashboard (Index), else → Auth */}
      <Route path="/" element={user ? <Index /> : <Navigate to="/auth" replace />} />
      
      {/* Auth route → redirect back if already logged in */}
      <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" replace />} />
      
      {/* Course pages (JavaScript, CSS, React, etc.) */}
      <Route path="/courses/:id" element={<Course />} />

      {/* Fallback for undefined routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

// Root App component
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
