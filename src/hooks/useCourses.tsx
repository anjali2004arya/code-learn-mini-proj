import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';

interface Course {
  id: string;
  title: string;
  description: string;
  total_lessons: number;
}

interface UserCourse {
  id: string;
  course_id: string;
  completed_lessons: number;
  progress: number;
  course: Course;
}

export const useCourses = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [courses, setCourses] = useState<UserCourse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchCourses();
    }
  }, [user]);

  const fetchCourses = async () => {
    try {
      // Get all courses
      const { data: allCourses, error: coursesError } = await supabase
        .from('courses')
        .select('*');

      if (coursesError) throw coursesError;

      // Get user's course progress
      const { data: userCoursesData, error: userCoursesError } = await supabase
        .from('user_courses')
        .select(`
          *,
          course:courses(*)
        `)
        .eq('user_id', user?.id);

      if (userCoursesError) throw userCoursesError;

      // If user has no courses yet, initialize them with sample progress
      if (!userCoursesData || userCoursesData.length === 0) {
        await initializeUserCourses(allCourses || []);
        await fetchCourses(); // Refetch after initialization
        return;
      }

      setCourses(userCoursesData);
    } catch (error: any) {
      console.error('Error fetching courses:', error);
      toast({
        title: "Error",
        description: "Failed to load courses",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const initializeUserCourses = async (allCourses: Course[]) => {
    try {
      const sampleProgress = [
        { completed: 9, progress: 75 },
        { completed: 6, progress: 40 },
        { completed: 7, progress: 90 }
      ];

      const userCoursesToInsert = allCourses.slice(0, 3).map((course, index) => ({
        user_id: user?.id,
        course_id: course.id,
        completed_lessons: sampleProgress[index]?.completed || 0,
        progress: sampleProgress[index]?.progress || 0
      }));

      const { error } = await supabase
        .from('user_courses')
        .insert(userCoursesToInsert);

      if (error) throw error;
    } catch (error: any) {
      console.error('Error initializing courses:', error);
    }
  };

  const updateCourseProgress = async (courseId: string, completedLessons: number, progress: number) => {
    try {
      const { error } = await supabase
        .from('user_courses')
        .update({ completed_lessons: completedLessons, progress })
        .eq('user_id', user?.id)
        .eq('course_id', courseId);

      if (error) throw error;

      await fetchCourses();
      
      toast({
        title: "Progress Updated",
        description: "Your course progress has been saved"
      });
    } catch (error: any) {
      console.error('Error updating progress:', error);
      toast({
        title: "Error",
        description: "Failed to update progress",
        variant: "destructive"
      });
    }
  };

  return { courses, loading, updateCourseProgress };
};
