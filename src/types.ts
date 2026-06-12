/**
 * Student Information and Result Management System (SIRMS) - Core Data Types
 */

export type UserRole = 'SUPER_ADMIN' | 'SCHOOL_ADMIN' | 'TEACHER' | 'STUDENT';

export interface User {
  id: string;
  username: string;
  password?: string; // Omitting or keeping for mock database authentication
  role: UserRole;
  fullName: string;
  schoolId?: string; // For multi-school support (Super Admin can create/manage schools)
}

export interface School {
  id: string;
  name: string;
  logoUrl?: string;
  address: string;
  phone: string;
  email: string;
  motto: string;
}

export interface Student {
  id: string;
  admission_no: string;
  surname: string;
  first_name: string;
  middle_name?: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  state_of_origin: string;
  nationality: string;
  religion: string;
  blood_group: string;
  
  // Contact
  home_address: string;
  parent_name: string;
  parent_phone: string;
  parent_email: string;

  // Academic
  admission_date: string;
  class_id: string;
  current_session: string; // e.g. "2025/2026"
  status: 'Active' | 'Suspended' | 'Alumni' | 'Transferred';

  // Files
  passport_url?: string; // base64 or placeholder
  birth_cert_name?: string;
  prev_records_name?: string;
}

export interface Class {
  id: string;
  class_name: string; // e.g., "JSS1A", "SS1 Science"
  class_teacher_id?: string; // Reference to teacher ID
}

export interface Subject {
  id: string;
  subject_name: string; // e.g., "Mathematics"
  code: string; // e.g., "MTH101"
}

export interface ClassSubjectTeacher {
  id: string;
  class_id: string;
  subject_id: string;
  teacher_id: string;
}

export interface Teacher {
  id: string;
  staff_no: string;
  name: string;
  userId: string;
  phone: string;
  email: string;
  specialization: string;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface Attendance {
  id: string;
  student_id: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  term: 'First Term' | 'Second Term' | 'Third Term';
  session: string;
}

export interface AssessmentConfig {
  ca1Max: number; // default: 10
  ca2Max: number; // default: 10
  assignmentMax: number; // default: 10
  projectMax: number; // default: 10
  examMax: number; // default: 60
  totalMax: number; // default: 100
}

export interface Score {
  id: string;
  student_id: string;
  subject_id: string;
  term: 'First Term' | 'Second Term' | 'Third Term';
  session: string;
  
  ca1: number;
  ca2: number;
  assignment: number;
  project: number;
  exam_score: number;
  
  total_score: number;
  grade: string;
  remark: string;
  position?: number;

  isSubmitted: boolean; // teacher submitted to administrator
  isApproved: boolean; // administrator approved
}

export interface TermResultSummary {
  id: string;
  student_id: string;
  term: 'First Term' | 'Second Term' | 'Third Term';
  session: string;

  total_score: number;
  average_score: number;
  grade: string;
  position: number;
  total_students: number;

  teacher_comment: string;
  principal_comment: string;
  resumption_date: string;
  isApproved: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  category: 'General' | 'Academic' | 'Exam' | 'Event';
}

export interface NewsPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  imageUrl?: string;
}

export interface WebsiteContent {
  homeHeroBadge: string;
  homeHeroTitle: string;
  homeHeroDescription: string;
  homeHeroImageUrl: string;
  
  aboutTitle: string;
  aboutSubtitle: string;
  aboutVal1Title: string;
  aboutVal1Desc: string;
  aboutVal2Title: string;
  aboutVal2Desc: string;
  aboutVal3Title: string;
  aboutVal3Desc: string;
  aboutPrincipalTitle: string;
  aboutPrincipalQuote: string;
  aboutPrincipalName: string;
  aboutPrincipalCredentials: string;
  aboutPrincipalImageUrl: string;

  contactTitle: string;
  contactDescription: string;
  contactOfficeHoursMonFri: string;
  contactOfficeHoursSat: string;
  contactOfficeHoursSun: string;
}
