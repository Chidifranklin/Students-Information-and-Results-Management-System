import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  School, 
  Student, 
  Class, 
  Subject, 
  Teacher, 
  ClassSubjectTeacher, 
  Attendance, 
  AssessmentConfig, 
  Score, 
  TermResultSummary, 
  Announcement, 
  NewsPost,
  UserRole,
  WebsiteContent
} from '../types';

import {
  DEFAULT_SCHOOLS,
  DEFAULT_USERS,
  DEFAULT_TEACHERS,
  DEFAULT_CLASSES,
  DEFAULT_SUBJECTS,
  DEFAULT_RELATIONSHIPS,
  DEFAULT_STUDENTS,
  DEFAULT_ASSESSMENT_CONFIG,
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_NEWS,
  DEFAULT_SCORES,
  DEFAULT_TERM_SUMMARIES,
  DEFAULT_ATTENDANCE
} from '../utils/seeding';

interface StateContextType {
  schools: School[];
  users: User[];
  students: Student[];
  classes: Class[];
  subjects: Subject[];
  teachers: Teacher[];
  classSubjectTeachers: ClassSubjectTeacher[];
  attendance: Attendance[];
  assessmentConfig: AssessmentConfig;
  scores: Score[];
  results: TermResultSummary[];
  announcements: Announcement[];
  news: NewsPost[];
  currentUser: User | null;
  activeSchool: School;
  websiteContent: WebsiteContent;
  updateWebsiteContent: (content: WebsiteContent) => void;

  // Actions
  login: (username: string, password: string) => boolean;
  logout: () => void;
  
  // Schools & Settings
  addSchool: (school: Omit<School, 'id'>) => void;
  updateSchool: (school: School) => void;
  updateAssessmentConfig: (config: AssessmentConfig) => void;

  // Users & Teachers
  addUser: (user: Omit<User, 'id'>) => User;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  addTeacher: (teacher: Omit<Teacher, 'id' | 'userId'>, username: string) => void;
  deleteTeacher: (id: string) => void;

  // Students & Parents
  addStudent: (student: Omit<Student, 'id' | 'admission_no' | 'current_session' | 'status'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;

  // Classes & Subjects
  addClass: (className: string, teacherId?: string) => void;
  updateClass: (id: string, className: string, teacherId?: string) => void;
  deleteClass: (id: string) => void;
  addSubject: (name: string, code: string) => void;
  updateSubject: (id: string, name: string, code: string) => void;
  deleteSubject: (id: string) => void;
  assignSubjectTeacher: (classId: string, subjectId: string, teacherId: string) => void;
  removeSubjectTeacher: (id: string) => void;

  // Attendance
  takeAttendance: (records: { student_id: string; status: Attendance['status'] }[], date: string, term: Attendance['term'], session: string) => void;

  // Scores & Approval
  saveScores: (scoresToSave: Omit<Score, 'id' | 'total_score' | 'grade' | 'remark' | 'position' | 'isApproved'>[]) => void;
  submitScores: (subjectId: string, classId: string, term: Score['term'], session: string) => void;
  approveScores: (subjectId: string, classId: string, term: Score['term'], session: string) => void;
  
  // Promotion
  promoteStudents: (fromClassId: string, toClassIdOrAlumni: string) => void;

  // Utility Calculations
  calculateGradesAndPositions: (classId: string, subjectId: string, term: Score['term'], session: string) => void;
  recalculateClassSummaries: (classId: string, term: Score['term'], session: string) => void;
  seedDemoData: () => boolean;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Helper to load localStorage or fallback
  const getStored = <T,>(key: string, fallback: T): T => {
    const value = localStorage.getItem(`sirms_${key}`);
    return value ? JSON.parse(value) : fallback;
  };

  const [schools, setSchools] = useState<School[]>(() => getStored('schools', DEFAULT_SCHOOLS));
  const [users, setUsers] = useState<User[]>(() => getStored('users', DEFAULT_USERS));
  const [students, setStudents] = useState<Student[]>(() => getStored('students', DEFAULT_STUDENTS));
  const [classes, setClasses] = useState<Class[]>(() => getStored('classes', DEFAULT_CLASSES));
  const [subjects, setSubjects] = useState<Subject[]>(() => getStored('subjects', DEFAULT_SUBJECTS));
  const [teachers, setTeachers] = useState<Teacher[]>(() => getStored('teachers', DEFAULT_TEACHERS));
  const [classSubjectTeachers, setClassSubjectTeachers] = useState<ClassSubjectTeacher[]>(() => getStored('relationships', DEFAULT_RELATIONSHIPS));
  const [attendance, setAttendance] = useState<Attendance[]>(() => getStored('attendance', DEFAULT_ATTENDANCE));
  const [assessmentConfig, setAssessmentConfig] = useState<AssessmentConfig>(() => getStored('assessmentConfig', DEFAULT_ASSESSMENT_CONFIG));
  const [scores, setScores] = useState<Score[]>(() => getStored('scores', DEFAULT_SCORES));
  const [results, setResults] = useState<TermResultSummary[]>(() => getStored('results', DEFAULT_TERM_SUMMARIES));
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => getStored('announcements', DEFAULT_ANNOUNCEMENTS));
  const [news, setNews] = useState<NewsPost[]>(() => getStored('news', DEFAULT_NEWS));
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStored('currentUser', null));

  const defaultWebsiteContent: WebsiteContent = {
    homeHeroBadge: "Admission Progress Session 2025/2026",
    homeHeroTitle: "Nurturing Innovators, Empowering Future Leaders",
    homeHeroDescription: "Welcome to Horizon International Academy. We provide an outstanding foundational syllabus designed to merge academic rigorous precision with high moral excellence.",
    homeHeroImageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1200",
    
    aboutTitle: "About Horizon International Academy",
    aboutSubtitle: "Founded with a vision to revolutionize learning standards, Horizon International Academy is dedicated to training youth through character improvement, mathematical precision, and research-led science.",
    aboutVal1Title: "Academic Integrity",
    aboutVal1Desc: "We maintain structured, robust systems for examination execution and grade validations to support authentic achievements that stand scrutiny globally.",
    aboutVal2Title: "Advanced Curriculums",
    aboutVal2Desc: "Our classes explore modern methodologies across Humanities, Arts, physical laboratories, computational arithmetic, and secondary sciences.",
    aboutVal3Title: "Interactive Analytics",
    aboutVal3Desc: "With our proprietary results computation, student performance analytics and continuous assessment sheets remain clear and highly accessible to supervisors.",
    aboutPrincipalTitle: "A Warm Welcome from Our Principal",
    aboutPrincipalQuote: "At Horizon International Academy, our promise is to elevate every student to achieve their maximal potential. By maintaining transparent scoring processes, customized parameters for Continuous Assessments (CA), and real-time reports, we create an environment where the child, the parent, and the educator work as a unified team.",
    aboutPrincipalName: "Principal Michael Adebayo",
    aboutPrincipalCredentials: "B.Sc. Ed, M.Ed Administration, Lagos State Board",
    aboutPrincipalImageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=600",

    contactTitle: "Get in Touch with Our Registrar",
    contactDescription: "For enrollment inquiries, academic records, transcript requests, or feedback, please reach out to our office desks.",
    contactOfficeHoursMonFri: "8:00 AM - 4:00 PM",
    contactOfficeHoursSat: "9:00 AM - 1:00 PM",
    contactOfficeHoursSun: "Closed"
  };

  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(() => getStored('websiteContent', defaultWebsiteContent));

  // Sync to localStorage
  useEffect(() => { localStorage.setItem('sirms_schools', JSON.stringify(schools)); }, [schools]);
  useEffect(() => { localStorage.setItem('sirms_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('sirms_students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('sirms_classes', JSON.stringify(classes)); }, [classes]);
  useEffect(() => { localStorage.setItem('sirms_subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('sirms_teachers', JSON.stringify(teachers)); }, [teachers]);
  useEffect(() => { localStorage.setItem('sirms_relationships', JSON.stringify(classSubjectTeachers)); }, [classSubjectTeachers]);
  useEffect(() => { localStorage.setItem('sirms_attendance', JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem('sirms_assessmentConfig', JSON.stringify(assessmentConfig)); }, [assessmentConfig]);
  useEffect(() => { localStorage.setItem('sirms_scores', JSON.stringify(scores)); }, [scores]);
  useEffect(() => { localStorage.setItem('sirms_results', JSON.stringify(results)); }, [results]);
  useEffect(() => { localStorage.setItem('sirms_announcements', JSON.stringify(announcements)); }, [announcements]);
  useEffect(() => { localStorage.setItem('sirms_news', JSON.stringify(news)); }, [news]);
  useEffect(() => { localStorage.setItem('sirms_currentUser', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('sirms_websiteContent', JSON.stringify(websiteContent)); }, [websiteContent]);

  // Active School references the first school by default or school linked to school admin
  const activeSchool = schools.find(s => s.id === currentUser?.schoolId) || schools[0];

  // Grade helper based on standard scores table
  const getGradeAndRemark = (total: number) => {
    if (total >= 70) return { grade: 'A', remark: 'Excellent' };
    if (total >= 60) return { grade: 'B', remark: 'Very Good' };
    if (total >= 50) return { grade: 'C', remark: 'Good' };
    if (total >= 45) return { grade: 'D', remark: 'Fair' };
    if (total >= 40) return { grade: 'E', remark: 'Pass' };
    return { grade: 'F', remark: 'Fail' };
  };

  // Login handler
  const login = (username: string, password: string): boolean => {
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      setCurrentUser(found);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Settings
  const addSchool = (schoolData: Omit<School, 'id'>) => {
    const id = `sch-${Date.now()}`;
    setSchools(prev => [...prev, { id, ...schoolData }]);
  };

  const updateSchool = (updated: School) => {
    setSchools(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const updateAssessmentConfig = (config: AssessmentConfig) => {
    setAssessmentConfig(config);
  };

  // Create Users
  const addUser = (userData: Omit<User, 'id'>): User => {
    const id = `usr-${Date.now()}`;
    const newUser = { id, ...userData };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  const updateUser = (updatedConfig: User) => {
    setUsers(prev => prev.map(u => u.id === updatedConfig.id ? updatedConfig : u));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  // Manage Teachers
  const addTeacher = (teacherData: Omit<Teacher, 'id' | 'userId'>, username: string) => {
    const user = addUser({
      username: username.toLowerCase().replace(/\s+/g, '.'),
      password: 'password',
      role: 'TEACHER',
      fullName: teacherData.name,
      schoolId: activeSchool.id
    });

    const id = `tch-${Date.now()}`;
    setTeachers(prev => [...prev, { id, userId: user.id, ...teacherData }]);
  };

  const deleteTeacher = (id: string) => {
    const t = teachers.find(x => x.id === id);
    if (!t) return;
    setTeachers(prev => prev.filter(x => x.id !== id));
    setUsers(prev => prev.filter(x => x.id !== t.userId));
    // Clear associations
    setClassSubjectTeachers(prev => prev.filter(x => x.teacher_id !== id));
  };

  // Manage Students
  const addStudent = (studentData: Omit<Student, 'id' | 'admission_no' | 'status'>) => {
    const year = new Date().getFullYear();
    const count = students.filter(s => s.admission_no.startsWith(`HIA-${year}`)).length + 1;
    const admission_no = `HIA-${year}-${String(count).padStart(3, '0')}`;
    const id = `std-${Date.now()}`;

    // Create a student user account automatically
    const defaultUsername = `${studentData.first_name.toLowerCase()}.${studentData.surname.toLowerCase()}`;
    addUser({
      username: defaultUsername,
      password: 'password',
      role: 'STUDENT',
      fullName: `${studentData.first_name} ${studentData.surname}`,
      schoolId: activeSchool.id
    });

    const newStudent: Student = {
      id,
      admission_no,
      status: 'Active',
      ...studentData
    };

    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (updated: Student) => {
    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    setScores(prev => prev.filter(s => s.student_id !== id));
    setResults(prev => prev.filter(r => r.student_id !== id));
    setAttendance(prev => prev.filter(a => a.student_id !== id));
  };

  // Classes
  const addClass = (className: string, teacherId?: string) => {
    const id = `cls-${Date.now()}`;
    setClasses(prev => [...prev, { id, class_name: className, class_teacher_id: teacherId }]);
  };

  const updateClass = (id: string, className: string, teacherId?: string) => {
    setClasses(prev => prev.map(c => c.id === id ? { ...c, class_name: className, class_teacher_id: teacherId } : c));
  };

  const deleteClass = (id: string) => {
    setClasses(prev => prev.filter(c => c.id !== id));
    // Clear relational teachers
    setClassSubjectTeachers(prev => prev.filter(r => r.class_id !== id));
  };

  // Subjects
  const addSubject = (name: string, code: string) => {
    const id = `sub-${Date.now()}`;
    setSubjects(prev => [...prev, { id, subject_name: name, code }]);
  };

  const updateSubject = (id: string, name: string, code: string) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, subject_name: name, code } : s));
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    setClassSubjectTeachers(prev => prev.filter(r => r.subject_id !== id));
  };

  // Assign Subject Teacher
  const assignSubjectTeacher = (classId: string, subjectId: string, teacherId: string) => {
    const id = `rel-${Date.now()}`;
    // Check duplication
    const duplicate = classSubjectTeachers.some(
      r => r.class_id === classId && r.subject_id === subjectId && r.teacher_id === teacherId
    );
    if (!duplicate) {
      setClassSubjectTeachers(prev => [...prev, { id, class_id: classId, subject_id: subjectId, teacher_id: teacherId }]);
    }
  };

  const removeSubjectTeacher = (id: string) => {
    setClassSubjectTeachers(prev => prev.filter(r => r.id !== id));
  };

  // Take Attendance
  const takeAttendance = (
    records: { student_id: string; status: Attendance['status'] }[],
    date: string,
    term: Attendance['term'],
    session: string
  ) => {
    setAttendance(prev => {
      // Remove original records on this date to support overwrites/updates
      const filtered = prev.filter(a => a.date !== date);
      const newAttendance: Attendance[] = records.map((r, idx) => ({
        id: `att-${Date.now()}-${idx}`,
        student_id: r.student_id,
        date,
        status: r.status,
        term,
        session
      }));
      return [...filtered, ...newAttendance];
    });
  };

  // Save scores entered by teacher
  const saveScores = (scoresToSave: Omit<Score, 'id' | 'total_score' | 'grade' | 'remark' | 'position' | 'isApproved'>[]) => {
    setScores(prev => {
      let updated = [...prev];
      scoresToSave.forEach(s => {
        const total_score = s.ca1 + s.ca2 + s.assignment + s.project + s.exam_score;
        const { grade, remark } = getGradeAndRemark(total_score);

        const index = updated.findIndex(
          found => found.student_id === s.student_id && 
                   found.subject_id === s.subject_id && 
                   found.term === s.term && 
                   found.session === s.session
        );

        if (index > -1) {
          // Edit existing
          updated[index] = {
            ...updated[index],
            ca1: s.ca1,
            ca2: s.ca2,
            assignment: s.assignment,
            project: s.project,
            exam_score: s.exam_score,
            total_score,
            grade,
            remark,
            isSubmitted: s.isSubmitted
          };
        } else {
          // Insert new
          updated.push({
            id: `scr-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            ...s,
            total_score,
            grade,
            remark,
            isSubmitted: s.isSubmitted,
            isApproved: false
          });
        }
      });
      return updated;
    });
  };

  // Submit scores for approval
  const submitScores = (subjectId: string, classId: string, term: Score['term'], session: string) => {
    // Get all students in this class
    const classStudentIds = students.filter(std => std.class_id === classId).map(s => s.id);
    setScores(prev => prev.map(s => {
      if (s.subject_id === subjectId && classStudentIds.includes(s.student_id) && s.term === term && s.session === session) {
        return { ...s, isSubmitted: true };
      }
      return s;
    }));
  };

  // Calculate subject-level positions within a class
  const calculateGradesAndPositions = (classId: string, subjectId: string, term: Score['term'], session: string) => {
    const classStudentIds = students.filter(std => std.class_id === classId).map(s => s.id);
    
    // Grab targets
    setScores(prev => {
      const subjectScores = prev.filter(
        s => s.subject_id === subjectId && classStudentIds.includes(s.student_id) && s.term === term && s.session === session
      );
      
      // Sort in descending order
      const sorted = [...subjectScores].sort((a, b) => b.total_score - a.total_score);
      
      return prev.map(s => {
        if (s.subject_id === subjectId && classStudentIds.includes(s.student_id) && s.term === term && s.session === session) {
          const rank = sorted.findIndex(item => item.student_id === s.student_id) + 1;
          return { ...s, position: rank };
        }
        return s;
      });
    });
  };

  // Approve scores workflow (School Admin level)
  const approveScores = (subjectId: string, classId: string, term: Score['term'], session: string) => {
    const classStudentIds = students.filter(std => std.class_id === classId).map(s => s.id);
    
    setScores(prev => prev.map(s => {
      if (s.subject_id === subjectId && classStudentIds.includes(s.student_id) && s.term === term && s.session === session) {
        return { ...s, isApproved: true };
      }
      return s;
    }));

    // Generate positions at subject level
    calculateGradesAndPositions(classId, subjectId, term, session);
    
    // Automatically recalculate general average class positions and create TermResultSummaries!
    // We defer the execution slightly or execute direct state updates in series
    setTimeout(() => {
      recalculateClassSummaries(classId, term, session);
    }, 100);
  };

  // Build Term Results Summaries & Class Positions
  const recalculateClassSummaries = (classId: string, term: Score['term'], session: string) => {
    const classStudents = students.filter(std => std.class_id === classId);
    
    // For each student, find their approved scores for this term & session
    const studentAverages = classStudents.map(student => {
      const studentApprovedScores = localStorage.getItem('sirms_scores') 
        ? JSON.parse(localStorage.getItem('sirms_scores')!).filter(
            (s: Score) => s.student_id === student.id && s.term === term && s.session === session && s.isApproved
          )
        : scores.filter(s => s.student_id === student.id && s.term === term && s.session === session && s.isApproved);

      const total = studentApprovedScores.reduce((acc: number, item: Score) => acc + item.total_score, 0);
      const count = studentApprovedScores.length;
      const avg = count > 0 ? Number((total / count).toFixed(2)) : 0;

      return {
        student_id: student.id,
        total,
        average: avg,
        count
      };
    });

    // Rank from highest average to lowest
    const sortedAverages = [...studentAverages].sort((a, b) => b.average - a.average);

    setResults(prev => {
      // Clear out original summaries for this class, term, session
      const classStdIds = classStudents.map(s => s.id);
      let filtered = prev.filter(r => !(classStdIds.includes(r.student_id) && r.term === term && r.session === session));

      const newSummaries: TermResultSummary[] = studentAverages.map(sa => {
        const rank = sortedAverages.findIndex(item => item.student_id === sa.student_id) + 1;
        const { grade } = getGradeAndRemark(sa.average);

        const currentTeacherComment = sa.average >= 70 ? 'Excellent results! Strong and critical analytical skill shown.' 
          : sa.average >= 50 ? 'A decent academic result. Ready to put in more study hours next term.' 
          : 'Weak overall performance. Requires close supervision and academic counseling.';

        const currentPrincipalComment = sa.average >= 70 ? 'Spectacular performance of high merit. Exemplary attitude.'
          : sa.average >= 50 ? 'Steady performance. Maintain concentration on target goals.'
          : 'Disappointing turnout. Advise to step up efforts and consult help desks.';

        return {
          id: `sum-${Date.now()}-${sa.student_id}`,
          student_id: sa.student_id,
          term,
          session,
          total_score: sa.total,
          average_score: sa.average,
          grade,
          position: rank,
          total_students: classStudents.length,
          teacher_comment: currentTeacherComment,
          principal_comment: currentPrincipalComment,
          resumption_date: '2026-09-14',
          isApproved: true
        };
      });

      return [...filtered, ...newSummaries];
    });
  };

  // Promotion Module (at session end)
  const promoteStudents = (fromClassId: string, toClassIdOrAlumni: string) => {
    setStudents(prev => prev.map(student => {
      if (student.class_id === fromClassId && student.status === 'Active') {
        const parts = student.current_session.split('/');
        const nextSession = `${Number(parts[0]) + 1}/${Number(parts[1]) + 1}`;

        if (toClassIdOrAlumni === 'Alumni') {
          return {
            ...student,
            status: 'Alumni' as const,
            current_session: nextSession
          };
        } else {
          return {
            ...student,
            class_id: toClassIdOrAlumni,
            current_session: nextSession
          };
        }
      }
      return student;
    }));
  };

  const seedDemoData = () => {
    // 1. Create 6 distinct Classes JSS1 to SS3
    const demoClasses: Class[] = [
      { id: 'demo-cls-jss1', class_name: 'JSS 1 Gold', class_teacher_id: 'demo-tch-01' },
      { id: 'demo-cls-jss2', class_name: 'JSS 2 Gold', class_teacher_id: 'demo-tch-02' },
      { id: 'demo-cls-jss3', class_name: 'JSS 3 Gold', class_teacher_id: 'demo-tch-03' },
      { id: 'demo-cls-ss1', class_name: 'SS 1 Gold', class_teacher_id: 'demo-tch-04' },
      { id: 'demo-cls-ss2', class_name: 'SS 2 Gold', class_teacher_id: 'demo-tch-05' },
      { id: 'demo-cls-ss3', class_name: 'SS 3 Gold', class_teacher_id: 'demo-tch-06' }
    ];

    // 2. Sample Names arrays for realistic student roster spawning
    const firstNamesList = [
      'Chukwudi', 'Fatima', 'Tobi', 'Amara', 'Yusuf', 'Efe', 'Chioma', 'Kelechi', 'Abubakar', 'Olumide', 
      'Zainab', 'Funke', 'Uche', 'Aisha', 'Ibrahim', 'Olamide', 'Nkechi', 'Temitope', 'Damilola', 'Sade', 
      'Chinedu', 'Emeka', 'Amadi', 'Blessing', 'Etim', 'Umar', 'Gideon', 'Somto', 'Grace', 'Joy'
    ];
    const surnamesList = [
      'Johnson', 'Bello', 'Adeyemi', 'Okonkwo', 'Tarfa', 'Alabi', 'Balogun', 'Okafor', 'Nwachukwu', 'Dada', 
      'Ogundipe', 'Suleiman', 'Eze', 'Okoye', 'Sanusi', 'Adedayo', 'Chukwu', 'Effiong', 'Bassey', 'Obi', 
      'Nwosu', 'Adebayo', 'Gbadamosi', 'Oyinlola', 'Babangida'
    ];

    // 3. Create 6 distinct Teachers and corresponding Portal Access login entities
    const demoTeachers: Teacher[] = [
      { id: 'demo-tch-01', staff_no: 'HIA/T/101', name: 'Mrs. Ngozi Obi', userId: 'demo-usr-tch1', phone: '+234 803 111 0001', email: 'ngozi.obi@horizonacademy.edu', specialization: 'Mathematics & STEM' },
      { id: 'demo-tch-02', staff_no: 'HIA/T/102', name: 'Mr. Ademola Adeyemi', userId: 'demo-usr-tch2', phone: '+234 812 222 0002', email: 'ademola.adeyemi@horizonacademy.edu', specialization: 'English & Literature' },
      { id: 'demo-tch-03', staff_no: 'HIA/T/103', name: 'Dr. Kelechi Okafor', userId: 'demo-usr-tch3', phone: '+234 805 333 0003', email: 'kelechi.o@horizonacademy.edu', specialization: 'Basic Sciences' },
      { id: 'demo-tch-04', staff_no: 'HIA/T/104', name: 'Mrs. Fatima Sanusi', userId: 'demo-usr-tch4', phone: '+234 809 444 0004', email: 'fatima.s@horizonacademy.edu', specialization: 'Civic & Arts' },
      { id: 'demo-tch-05', staff_no: 'HIA/T/105', name: 'Mr. Kehinde Alabi', userId: 'demo-usr-tch5', phone: '+234 815 555 0005', email: 'kehinde.a@horizonacademy.edu', specialization: 'Advanced Physics' },
      { id: 'demo-tch-06', staff_no: 'HIA/T/106', name: 'Mrs. Blessing Effiong', userId: 'demo-usr-tch6', phone: '+234 816 666 0006', email: 'blessing.e@horizonacademy.edu', specialization: 'Chemistry & Biology' }
    ];

    const demoTeacherUsers: User[] = [
      { id: 'demo-usr-tch1', username: 'ngozi.obi', password: 'password', role: 'TEACHER', fullName: 'Mrs. Ngozi Obi', schoolId: 'sch-01' },
      { id: 'demo-usr-tch2', username: 'ademola.adeyemi', password: 'password', role: 'TEACHER', fullName: 'Mr. Ademola Adeyemi', schoolId: 'sch-01' },
      { id: 'demo-usr-tch3', username: 'kelechi.okafor', password: 'password', role: 'TEACHER', fullName: 'Dr. Kelechi Okafor', schoolId: 'sch-01' },
      { id: 'demo-usr-tch4', username: 'fatima.sanusi', password: 'password', role: 'TEACHER', fullName: 'Mrs. Fatima Sanusi', schoolId: 'sch-01' },
      { id: 'demo-usr-tch5', username: 'kehinde.alabi', password: 'password', role: 'TEACHER', fullName: 'Mr. Kehinde Alabi', schoolId: 'sch-01' },
      { id: 'demo-usr-tch6', username: 'blessing.effiong', password: 'password', role: 'TEACHER', fullName: 'Mrs. Blessing Effiong', schoolId: 'sch-01' }
    ];

    // 4. Create Subject/Teacher mappings for complete curriculum assignment
    const juniorSubjects = ['sub-01', 'sub-02', 'sub-05', 'sub-06']; // Math, English, Basic Science, Civic Education
    const seniorSubjects = ['sub-01', 'sub-02', 'sub-03', 'sub-04']; // Math, English, Physics, Chemistry

    const demoRelationships: ClassSubjectTeacher[] = [];
    let relIdCounter = 1;

    // Junior mappings
    ['demo-cls-jss1', 'demo-cls-jss2', 'demo-cls-jss3'].forEach(clsId => {
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-01', teacher_id: 'demo-tch-01' }); // Math
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-02', teacher_id: 'demo-tch-02' }); // English
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-05', teacher_id: 'demo-tch-03' }); // Basic Science
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-06', teacher_id: 'demo-tch-04' }); // Civic
    });

    // Senior mappings
    ['demo-cls-ss1', 'demo-cls-ss2', 'demo-cls-ss3'].forEach(clsId => {
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-01', teacher_id: 'demo-tch-01' }); // Math
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-02', teacher_id: 'demo-tch-02' }); // English
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-03', teacher_id: 'demo-tch-05' }); // Physics
      demoRelationships.push({ id: `demo-rel-${relIdCounter++}`, class_id: clsId, subject_id: 'sub-04', teacher_id: 'demo-tch-06' }); // Chemistry
    });

    // 5. Build exactly 50 student records per class and generate all First, Second, and Third term score sheets
    const demoStudents: Student[] = [];
    const demoStudentUsers: User[] = [];
    const demoScores: Score[] = [];
    const demoSummaries: TermResultSummary[] = [];

    const genders: ('Male' | 'Female')[] = ['Male', 'Female'];
    const terms: ('First Term' | 'Second Term' | 'Third Term')[] = ['First Term', 'Second Term', 'Third Term'];

    demoClasses.forEach((cls, classIndex) => {
      const isJunior = cls.id.includes('jss');
      const subjectsInvolved = isJunior ? juniorSubjects : seniorSubjects;

      // Track all student averages of this class for terms, so we can calculate exact positions
      const studentsInThisClass: Student[] = [];

      for (let sIndex = 1; sIndex <= 50; sIndex++) {
        const classStr = cls.id.replace('demo-cls-', '').toUpperCase();
        const admission_no = `HIA-25-DEMO-${classStr}-${sIndex < 10 ? '0' + sIndex : sIndex}`;
        const current_session = '2025/2026';

        // Select name from dictionaries with shift to maximize randomness
        const nameIdx = (classIndex * 50 + sIndex - 1) % firstNamesList.length;
        const surnameIdx = ((classIndex * 50 + sIndex - 1) * 7) % surnamesList.length;

        const first_name = firstNamesList[nameIdx];
        const surname = surnamesList[surnameIdx];
        const studentId = `demo-std-${cls.id.replace('demo-cls-', '')}-${sIndex}`;

        const gender = genders[sIndex % 2];
        const main_parent = gender === 'Male' ? `Mr. Festus ${surname}` : `Alhaji Ibrahim ${surname}`;

        const newStudent: Student = {
          id: studentId,
          admission_no,
          surname,
          first_name,
          middle_name: 'Anene',
          gender,
          dob: '2013-05-14',
          state_of_origin: 'Lagos',
          nationality: 'Nigerian',
          religion: 'Christianity',
          blood_group: 'O+',
          home_address: `${sIndex * 3} Admiralty Way, Lekki, Lagos`,
          parent_name: main_parent,
          parent_phone: `+234 803 999 ${8000 + sIndex}`,
          parent_email: `${first_name.toLowerCase()}.${surname.toLowerCase()}@parent.com`,
          admission_date: '2025-09-01',
          class_id: cls.id,
          current_session,
          status: 'Active',
          passport_url: gender === 'Male' 
            ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150'
            : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
        };

        demoStudents.push(newStudent);
        studentsInThisClass.push(newStudent);

        // Student active credentials mapping
        demoStudentUsers.push({
          id: `demo-usr-std-${cls.id.replace('demo-cls-', '')}-${sIndex}`,
          username: admission_no.toLowerCase(),
          password: 'password',
          role: 'STUDENT',
          fullName: `${first_name} ${surname}`,
          schoolId: 'sch-01'
        });
      }

      // Compute scores and results averages for First, Second, and Third term!
      terms.forEach(term => {
        const termStudentAverages: { student_id: string; total: number; average: number }[] = [];

        studentsInThisClass.forEach(student => {
          let studentTotal = 0;

          subjectsInvolved.forEach(subjectId => {
            // Determine deterministic but organic-looking student performances
            const sIndex = parseInt(student.id.substring(student.id.lastIndexOf('-') + 1));
            const baseFactor = 1.0 - (sIndex / 60.0); // ranges from ~1.0 down to ~0.15

            // Generate score metrics under the standard assessment boundaries
            const ca1 = Math.round(5 + (baseFactor * 4.5) + (Math.sin(sIndex + subjectId.charCodeAt(4)) * 1.2));
            const ca1Clamped = Math.min(10, Math.max(4, ca1));

            const ca2 = Math.round(5 + (baseFactor * 4.5) + (Math.cos(sIndex + subjectId.charCodeAt(4)) * 1.2));
            const ca2Clamped = Math.min(10, Math.max(4, ca2));

            const assignment = Math.round(6 + (baseFactor * 3.5));
            const assignmentClamped = Math.min(10, Math.max(4, assignment));

            const project = Math.round(7 + (baseFactor * 2.5));
            const projectClamped = Math.min(10, Math.max(4, project));

            const examBase = 32 + (baseFactor * 26.0) + (Math.sin(sIndex * 1.9) * 3.5);
            const examClamped = Math.min(60, Math.max(20, Math.round(examBase)));

            const total_score = ca1Clamped + ca2Clamped + assignmentClamped + projectClamped + examClamped;
            const { grade, remark } = getGradeAndRemark(total_score);

            const scoreRecord: Score = {
              id: `demo-scr-${cls.id.replace('demo-cls-', '')}-${term.replace(' ', '')}-${subjectId.replace('sub-', '')}-${student.id.replace('demo-std-', '')}`,
              student_id: student.id,
              subject_id: subjectId,
              term,
              session: '2025/2026',
              ca1: ca1Clamped,
              ca2: ca2Clamped,
              assignment: assignmentClamped,
              project: projectClamped,
              exam_score: examClamped,
              total_score,
              grade,
              remark,
              isSubmitted: true,
              isApproved: true
            };

            demoScores.push(scoreRecord);
            studentTotal += total_score;
          });

          const average = Number((studentTotal / subjectsInvolved.length).toFixed(2));
          termStudentAverages.push({
            student_id: student.id,
            total: studentTotal,
            average
          });
        });

        // Compute exact numeric positions/ranks inside this 50-student class
        const sortedAverages = [...termStudentAverages].sort((a, b) => b.average - a.average);

        termStudentAverages.forEach(sa => {
          const rank = sortedAverages.findIndex(item => item.student_id === sa.student_id) + 1;
          const { grade } = getGradeAndRemark(sa.average);

          const teacher_comment = sa.average >= 75 ? 'Outstanding analytical capabilities. Maintains commendable leadership inside classrooms.'
            : sa.average >= 60 ? 'Splendid work. Keeps proper notes and exhibits exceptional homework habits.'
            : sa.average >= 48 ? 'Good potential. Needs minor attention on exam timing.'
            : 'Pass grade. Significant tutoring needed next academic term.';

          const principal_comment = sa.average >= 75 ? 'A brilliant term result. Keep the banner flying high.'
            : sa.average >= 60 ? 'Satisfactory results. Strive to stay top next term.'
            : sa.average >= 48 ? 'Keep making efforts. Consistency is key to mastery.'
            : 'An average academic output. Parent-teacher session is advised.';

          const summaryRecord: TermResultSummary = {
            id: `demo-sum-${cls.id.replace('demo-cls-', '')}-${term.replace(' ', '')}-${sa.student_id.replace('demo-std-', '')}`,
            student_id: sa.student_id,
            term,
            session: '2025/2026',
            total_score: sa.total,
            average_score: sa.average,
            grade,
            position: rank,
            total_students: 50,
            teacher_comment,
            principal_comment,
            resumption_date: '2026-09-14',
            isApproved: true
          };

          demoSummaries.push(summaryRecord);
        });
      });
    });

    // 6. Bulk state injection
    setClasses(prev => {
      const filtered = prev.filter(c => !c.id.startsWith('demo-cls-'));
      return [...filtered, ...demoClasses];
    });

    setTeachers(prev => {
      const filtered = prev.filter(t => !t.id.startsWith('demo-tch-'));
      return [...filtered, ...demoTeachers];
    });

    setUsers(prev => {
      const filtered = prev.filter(u => !u.id.startsWith('demo-usr-'));
      return [...filtered, ...demoTeacherUsers, ...demoStudentUsers];
    });

    setClassSubjectTeachers(prev => {
      const filtered = prev.filter(r => !r.id.startsWith('demo-rel-'));
      return [...filtered, ...demoRelationships];
    });

    setStudents(prev => {
      const filtered = prev.filter(s => !s.id.startsWith('demo-std-'));
      return [...filtered, ...demoStudents];
    });

    setScores(prev => {
      const filtered = prev.filter(s => !s.id.startsWith('demo-scr-'));
      return [...filtered, ...demoScores];
    });

    setResults(prev => {
      const filtered = prev.filter(r => !r.id.startsWith('demo-sum-'));
      return [...filtered, ...demoSummaries];
    });

    return true;
  };

  const updateWebsiteContent = (updated: WebsiteContent) => {
    setWebsiteContent(updated);
  };

  return (
    <StateContext.Provider value={{
      schools,
      users,
      students,
      classes,
      subjects,
      teachers,
      classSubjectTeachers,
      attendance,
      assessmentConfig,
      scores,
      results,
      announcements,
      news,
      currentUser,
      activeSchool,
      websiteContent,
      updateWebsiteContent,

      login,
      logout,
      addSchool,
      updateSchool,
      updateAssessmentConfig,
      addUser,
      updateUser,
      deleteUser,
      addTeacher,
      deleteTeacher,
      addStudent,
      updateStudent,
      deleteStudent,
      addClass,
      updateClass,
      deleteClass,
      addSubject,
      updateSubject,
      deleteSubject,
      assignSubjectTeacher,
      removeSubjectTeacher,
      takeAttendance,
      saveScores,
      submitScores,
      approveScores,
      promoteStudents,
      calculateGradesAndPositions,
      recalculateClassSummaries,
      seedDemoData
    }}>
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useAppState must be used within a StateProvider');
  }
  return context;
};
