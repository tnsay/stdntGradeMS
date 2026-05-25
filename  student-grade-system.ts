interface Student {
  studentId: number;       // Required: Must be a number
  firstName: string;       // Required: Must be text
  lastName: string;        // Required: Must be text
  email: string;          // Required: Must be text
  gpa: number;             // Required: Must be between 0 and 4.0
  isActive: boolean;       // Required: Must be true or false
  enrollmentDate?: string; // Optional: Can be a string OR can be missing entirely
}

interface Grade {
  studentId: number;     // Required:
  subjectName: string;   // Required:
  score: number;        // Required: Between 0 and 100
  grade?: string;       // Optional, calculated ('A', 'B', 'C', 'D', 'F')
  semester: number;     // Required: 1-4
}