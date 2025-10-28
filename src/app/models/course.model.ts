export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: {
    id: string;
    name: string;
    avatar?: string;
  };
  duration: number; // in minutes
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  price: number;
  rating: number;
  enrolledCount: number;
  createdAt: string;
  updatedAt: string;
  isPublished: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  type: 'video' | 'quiz' | 'assignment' | '3d-model';
  content: {
    videoUrl?: string;
    quizData?: QuizData;
    assignmentData?: AssignmentData;
    modelData?: ModelData;
  };
  duration: number; // in minutes
  order: number;
  isPreview: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuizData {
  questions: Question[];
  timeLimit?: number; // in minutes
  passingScore: number; // percentage
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'fill-in-blank';
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  points: number;
}

export interface AssignmentData {
  instructions: string;
  attachments?: string[];
  dueDate?: string;
  maxPoints: number;
}

export interface ModelData {
  modelUrl: string;
  format: 'gltf' | 'glb' | 'obj' | 'fbx';
  textures?: string[];
  animations?: string[];
  cameraSettings?: {
    position: [number, number, number];
    target: [number, number, number];
  };
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  progress: number; // percentage
  completedLessons: string[];
  lastAccessedAt: string;
}

export interface Progress {
  lessonId: string;
  completed: boolean;
  score?: number;
  timeSpent: number; // in minutes
  lastAccessedAt: string;
}
