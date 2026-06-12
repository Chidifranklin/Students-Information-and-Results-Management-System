import { 
  School, 
  User, 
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
  NewsPost 
} from '../types';

export const DEFAULT_SCHOOLS: School[] = [
  {
    id: 'sch-01',
    name: 'Horizon International Academy',
    motto: 'Excellence in Character and Learning',
    address: '14 Academic Way, Victoria Island, Lagos, Nigeria',
    phone: '+234 803 123 4567',
    email: 'info@horizonacademy.edu',
    logoUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'sch-02',
    name: 'Summit Hill College',
    motto: 'Knowledge is Power',
    address: '8 Summit Crescent, Maitama, Abuja, Nigeria',
    phone: '+234 809 987 6543',
    email: 'contact@summithill.edu',
    logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const DEFAULT_USERS: User[] = [
  {
    id: 'usr-01',
    username: 'superadmin',
    password: 'password',
    role: 'SUPER_ADMIN',
    fullName: 'Dr. Evelyn Peters',
    schoolId: undefined
  },
  {
    id: 'usr-02',
    username: 'schooladmin',
    password: 'password',
    role: 'SCHOOL_ADMIN',
    fullName: 'Principal Michael Adebayo',
    schoolId: 'sch-01'
  },
  {
    id: 'usr-03',
    username: 'david.mensah',
    password: 'password',
    role: 'TEACHER',
    fullName: 'Mr. David Mensah',
    schoolId: 'sch-01'
  },
  {
    id: 'usr-04',
    username: 'sarah.jones',
    password: 'password',
    role: 'TEACHER',
    fullName: 'Mrs. Sarah Jones',
    schoolId: 'sch-01'
  },
  {
    id: 'usr-05',
    username: 'james.nwosu',
    password: 'password',
    role: 'TEACHER',
    fullName: 'Dr. James Nwosu',
    schoolId: 'sch-01'
  },
  {
    id: 'usr-06',
    username: 'std.johnson',
    password: 'password',
    role: 'STUDENT',
    fullName: 'Johnson Chukwudi',
    schoolId: 'sch-01'
  },
  {
    id: 'usr-07',
    username: 'std.fatima',
    password: 'password',
    role: 'STUDENT',
    fullName: 'Fatima Bello',
    schoolId: 'sch-01'
  }
];

export const DEFAULT_TEACHERS: Teacher[] = [
  {
    id: 'tch-01',
    staff_no: 'HIA/T/001',
    name: 'Mr. David Mensah',
    userId: 'usr-03',
    phone: '+234 802 111 2222',
    email: 'david.mensah@horizonacademy.edu',
    specialization: 'Mathematics & Further Mathematics'
  },
  {
    id: 'tch-02',
    staff_no: 'HIA/T/002',
    name: 'Mrs. Sarah Jones',
    userId: 'usr-04',
    phone: '+234 815 333 4444',
    email: 'sarah.jones@horizonacademy.edu',
    specialization: 'English Language & Literature'
  },
  {
    id: 'tch-03',
    staff_no: 'HIA/T/003',
    name: 'Dr. James Nwosu',
    userId: 'usr-05',
    phone: '+234 805 555 6666',
    email: 'james.nwosu@horizonacademy.edu',
    specialization: 'Physics & Chemistry'
  }
];

export const DEFAULT_CLASSES: Class[] = [
  { id: 'cls-01', class_name: 'JSS1A', class_teacher_id: 'tch-01' },
  { id: 'cls-02', class_name: 'JSS2A', class_teacher_id: 'tch-02' },
  { id: 'cls-03', class_name: 'SS1 Science', class_teacher_id: 'tch-03' },
  { id: 'cls-04', class_name: 'SS1 Arts', class_teacher_id: 'tch-02' }
];

export const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'sub-01', subject_name: 'Mathematics', code: 'MTH 101' },
  { id: 'sub-02', subject_name: 'English Language', code: 'ENG 101' },
  { id: 'sub-03', subject_name: 'Physics', code: 'PHY 201' },
  { id: 'sub-04', subject_name: 'Chemistry', code: 'CHM 201' },
  { id: 'sub-05', subject_name: 'Basic Science', code: 'BSC 101' },
  { id: 'sub-06', subject_name: 'Civic Education', code: 'CIV 101' }
];

export const DEFAULT_RELATIONSHIPS: ClassSubjectTeacher[] = [
  // JSS1A
  { id: 'rel-01', class_id: 'cls-01', subject_id: 'sub-01', teacher_id: 'tch-01' },
  { id: 'rel-02', class_id: 'cls-01', subject_id: 'sub-02', teacher_id: 'tch-02' },
  { id: 'rel-03', class_id: 'cls-01', subject_id: 'sub-05', teacher_id: 'tch-03' },
  // SS1 Science
  { id: 'rel-04', class_id: 'cls-03', subject_id: 'sub-01', teacher_id: 'tch-01' },
  { id: 'rel-05', class_id: 'cls-03', subject_id: 'sub-02', teacher_id: 'tch-02' },
  { id: 'rel-06', class_id: 'cls-03', subject_id: 'sub-03', teacher_id: 'tch-03' },
  { id: 'rel-07', class_id: 'cls-03', subject_id: 'sub-04', teacher_id: 'tch-03' }
];

export const DEFAULT_STUDENTS: Student[] = [
  {
    id: 'std-01',
    admission_no: 'HIA-2025-001',
    surname: 'Johnson',
    first_name: 'Chukwudi',
    middle_name: 'Emeka',
    gender: 'Male',
    dob: '2013-05-14',
    state_of_origin: 'Anambra',
    nationality: 'Nigerian',
    religion: 'Christianity',
    blood_group: 'O+',
    home_address: 'Flat 4B, Blue Water Estate, Lekki, Lagos',
    parent_name: 'Mr. & Mrs. Festus Johnson',
    parent_phone: '+234 803 999 8888',
    parent_email: 'festus.johnson@example.com',
    admission_date: '2025-09-01',
    class_id: 'cls-01', // JSS1A
    current_session: '2025/2026',
    status: 'Active',
    passport_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150&h=150',
    birth_cert_name: 'christopher_emeka_birth_cert.pdf',
    prev_records_name: 'primary_school_leaving_cert.pdf'
  },
  {
    id: 'std-02',
    admission_no: 'HIA-2025-002',
    surname: 'Bello',
    first_name: 'Fatima',
    middle_name: 'Zara',
    gender: 'Female',
    dob: '2013-11-20',
    state_of_origin: 'Kano',
    nationality: 'Nigerian',
    religion: 'Islam',
    blood_group: 'A+',
    home_address: '12 Gwarinpa Close, Lekki Phase 1, Lagos',
    parent_name: 'Alhaji Ibrahim Bello',
    parent_phone: '+234 811 000 1111',
    parent_email: 'ibrahim.bello@example.com',
    admission_date: '2025-09-01',
    class_id: 'cls-01', // JSS1A
    current_session: '2025/2026',
    status: 'Active',
    passport_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150',
    birth_cert_name: 'fatima_zara_birth_cert.pdf',
    prev_records_name: 'abuja_primary_transcript.pdf'
  },
  {
    id: 'std-03',
    admission_no: 'HIA-2025-003',
    surname: 'Adeyemi',
    first_name: 'Tobi',
    middle_name: 'Samuel',
    gender: 'Male',
    dob: '2012-03-08',
    state_of_origin: 'Oyo',
    nationality: 'Nigerian',
    religion: 'Christianity',
    blood_group: 'B+',
    home_address: '22 Agbado Crescent, Ikeja, Lagos',
    parent_name: 'Pastor Benson Adeyemi',
    parent_phone: '+234 808 222 3333',
    parent_email: 'benson.adeyemi@example.com',
    admission_date: '2025-09-01',
    class_id: 'cls-01', // JSS1A
    current_session: '2025/2026',
    status: 'Active',
    passport_url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'std-04',
    admission_no: 'HIA-2024-045',
    surname: 'Okonkwo',
    first_name: 'Amara',
    middle_name: 'Jane',
    gender: 'Female',
    dob: '2011-08-25',
    state_of_origin: 'Enugu',
    nationality: 'Nigerian',
    religion: 'Christianity',
    blood_group: 'O-',
    home_address: 'Block A, Orchid Estate, Chevron, Lagos',
    parent_name: 'Mrs. Grace Okonkwo',
    parent_phone: '+234 902 444 5555',
    parent_email: 'grace.okonkwo@example.com',
    admission_date: '2024-09-01',
    class_id: 'cls-03', // SS1 Science
    current_session: '2025/2026',
    status: 'Active',
    passport_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'std-05',
    admission_no: 'HIA-2024-080',
    surname: 'Tarfa',
    first_name: 'Yusuf',
    middle_name: 'Bulama',
    gender: 'Male',
    dob: '2011-01-30',
    state_of_origin: 'Borno',
    nationality: 'Nigerian',
    religion: 'Islam',
    blood_group: 'AB+',
    home_address: 'Plot 777, Ajah Highway, Lagos',
    parent_name: 'Dr. Bulama Tarfa',
    parent_phone: '+234 805 777 8888',
    parent_email: 'bulama.tarfa@example.com',
    admission_date: '2024-09-01',
    class_id: 'cls-03', // SS1 Science
    current_session: '2025/2026',
    status: 'Active',
    passport_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const DEFAULT_ASSESSMENT_CONFIG: AssessmentConfig = {
  ca1Max: 10,
  ca2Max: 10,
  assignmentMax: 10,
  projectMax: 10,
  examMax: 60,
  totalMax: 100
};

export const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-01',
    title: 'Resumption for Academic Term 2026/2027',
    content: 'We are pleased to notify parents, students, and stakeholders that the 2026/2027 Academic Session resumes officially on Monday, September 14, 2026. Boarding students are expected to move in by Sunday, September 13.',
    date: '2026-06-08',
    author: 'Principal Michael Adebayo',
    category: 'General'
  },
  {
    id: 'ann-02',
    title: 'Inter-House Sports Competition and Festival',
    content: 'The High Academy is hosting our annual Inter-house athletics meet at the University Stadium of Lagos grounds on Thursday, July 2, 2024. All color houses (Red, Blue, Green, Yellow) are advised to complete team list registrations with house leaders.',
    date: '2026-06-01',
    author: 'Director of Athletics',
    category: 'Event'
  },
  {
    id: 'ann-03',
    title: 'Examination Rules and Prohibited Materials',
    content: 'As examinations draw close, please remember that no parent or student is permitted to bring cellphones, smartwatches, calculators (unless scientific and authorized), or scripts into the examination hall. Violators will face immediate disciplinary action.',
    date: '2026-05-25',
    author: 'Dean of Studies',
    category: 'Exam'
  }
];

export const DEFAULT_NEWS: NewsPost[] = [
  {
    id: 'news-01',
    title: 'Academy Secures First Position in National Mathematics Olympiad',
    summary: 'Our exceptionally talented JSS1 student, Chukwudi Emeka, clinched the gold medal in the Lagos state regional finals.',
    content: 'Horizon International Academy has once again confirmed its position as a center of scientific academic mastery. Under the tutoring of our esteemed Mathematics Head, Mr. David Mensah, students represented the academy across various levels and secured three awards in the top five. Our champion Chukwudi Johnson scored 98% in the rapid equations division.',
    date: '2026-05-18',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400&h=250'
  },
  {
    id: 'news-02',
    title: 'New Virtual Reality Laboratory Commissioned',
    summary: 'Commissioned by Lagos Education Board Officers, the facility features 25 High-Definition headsets for chemistry stereology and anatomy.',
    content: 'To support the growing physics and biological curriculum demands, Summit Hill and Horizon schools developed collaborative laboratories. The room enables complex particle physics experiments and heart dissection loops online via modern VR gear. Academic excellence remains our focal compass.',
    date: '2026-05-02',
    imageUrl: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=400&h=250'
  }
];

// Rich Preset Scores for Second Term, Session 2025/2026
// This makes sure John, Mary, and others automatically have scores!
export const DEFAULT_SCORES: Score[] = [
  // JSS1A - Chukwudi Johnson (std-01) - Mathematics (sub-01)
  {
    id: 'scr-01',
    student_id: 'std-01',
    subject_id: 'sub-01', // Math
    term: 'Second Term',
    session: '2025/2026',
    ca1: 9,
    ca2: 8,
    assignment: 10,
    project: 8,
    exam_score: 55,
    total_score: 90,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },
  // JSS1A - Chukwudi Johnson (std-01) - English Language (sub-02)
  {
    id: 'scr-02',
    student_id: 'std-01',
    subject_id: 'sub-02', // English
    term: 'Second Term',
    session: '2025/2026',
    ca1: 8,
    ca2: 9,
    assignment: 9,
    project: 7,
    exam_score: 48,
    total_score: 81,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },
  // JSS1A - Chukwudi Johnson (std-01) - Basic Science (sub-05)
  {
    id: 'scr-03',
    student_id: 'std-01',
    subject_id: 'sub-05', // Basic Science
    term: 'Second Term',
    session: '2025/2026',
    ca1: 7,
    ca2: 8,
    assignment: 8,
    project: 9,
    exam_score: 42,
    total_score: 74,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },

  // JSS1A - Fatima Bello (std-02) - Mathematics (sub-01)
  {
    id: 'scr-04',
    student_id: 'std-02',
    subject_id: 'sub-01',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 10,
    ca2: 9,
    assignment: 10,
    project: 9,
    exam_score: 57,
    total_score: 95,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },
  // JSS1A - Fatima Bello (std-02) - English Language (sub-02)
  {
    id: 'scr-05',
    student_id: 'std-02',
    subject_id: 'sub-02',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 9,
    ca2: 10,
    assignment: 10,
    project: 8,
    exam_score: 52,
    total_score: 89,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },
  // JSS1A - Fatima Bello (std-02) - Basic Science (sub-05)
  {
    id: 'scr-06',
    student_id: 'std-02',
    subject_id: 'sub-05',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 8,
    ca2: 8,
    assignment: 8,
    project: 8,
    exam_score: 45,
    total_score: 77,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },

  // JSS1A - Tobi Adeyemi (std-03) - Mathematics (sub-01)
  {
    id: 'scr-07',
    student_id: 'std-03',
    subject_id: 'sub-01',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 6,
    ca2: 7,
    assignment: 6,
    project: 7,
    exam_score: 31,
    total_score: 57,
    grade: 'C',
    remark: 'Good',
    isSubmitted: true,
    isApproved: true
  },
  // JSS1A - Tobi Adeyemi (std-03) - English Language (sub-02)
  {
    id: 'scr-08',
    student_id: 'std-03',
    subject_id: 'sub-02',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 7,
    ca2: 8,
    assignment: 7,
    project: 6,
    exam_score: 35,
    total_score: 63,
    grade: 'B',
    remark: 'Very Good',
    isSubmitted: true,
    isApproved: true
  },
  // JSS1A - Tobi Adeyemi (std-03) - Basic Science (sub-05)
  {
    id: 'scr-09',
    student_id: 'std-03',
    subject_id: 'sub-05',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 6,
    ca2: 6,
    assignment: 7,
    project: 6,
    exam_score: 25,
    total_score: 50,
    grade: 'C',
    remark: 'Good',
    isSubmitted: true,
    isApproved: true
  },

  // SS1 Science - Amara Okonkwo (std-04) - Physics (sub-03)
  {
    id: 'scr-10',
    student_id: 'std-04',
    subject_id: 'sub-03',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 8,
    ca2: 8,
    assignment: 9,
    project: 8,
    exam_score: 50,
    total_score: 83,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },
  // SS1 Science - Amara Okonkwo (std-04) - Chemistry (sub-04)
  {
    id: 'scr-11',
    student_id: 'std-04',
    subject_id: 'sub-04',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 7,
    ca2: 8,
    assignment: 8,
    project: 8,
    exam_score: 43,
    total_score: 74,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },

  // SS1 Science - Yusuf Tarfa (std-05) - Physics (sub-03)
  {
    id: 'scr-12',
    student_id: 'std-05',
    subject_id: 'sub-03',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 9,
    ca2: 9,
    assignment: 10,
    project: 9,
    exam_score: 54,
    total_score: 91,
    grade: 'A',
    remark: 'Excellent',
    isSubmitted: true,
    isApproved: true
  },
  // SS1 Science - Yusuf Tarfa (std-05) - Chemistry (sub-04)
  {
    id: 'scr-13',
    student_id: 'std-05',
    subject_id: 'sub-04',
    term: 'Second Term',
    session: '2025/2026',
    ca1: 5,
    ca2: 6,
    assignment: 7,
    project: 6,
    exam_score: 22,
    total_score: 46,
    grade: 'D',
    remark: 'Fair',
    isSubmitted: true,
    isApproved: false // A waiting review!
  }
];

// Term results summaries pre-computed for quick retrieval
export const DEFAULT_TERM_SUMMARIES: TermResultSummary[] = [
  {
    id: 'sum-01',
    student_id: 'std-01',
    term: 'Second Term',
    session: '2025/2026',
    total_score: 245,
    average_score: 81.67,
    grade: 'A',
    position: 2,
    total_students: 3,
    teacher_comment: 'Chukwudi is an exceptionally dedicated student who excels in mathematical operations. Keep up the brilliant performance.',
    principal_comment: 'A stellar result! He is a credit to this institution.',
    resumption_date: '2026-09-14',
    isApproved: true
  },
  {
    id: 'sum-02',
    student_id: 'std-02',
    term: 'Second Term',
    session: '2025/2026',
    total_score: 261,
    average_score: 87.00,
    grade: 'A',
    position: 1,
    total_students: 3,
    teacher_comment: 'Fatima is a brilliant, organized, and highly driven student. Her continuous assessments are impeccable.',
    principal_comment: 'Splendid results! First position well-deserved.',
    resumption_date: '2026-09-14',
    isApproved: true
  },
  {
    id: 'sum-03',
    student_id: 'std-03',
    term: 'Second Term',
    session: '2025/2026',
    total_score: 170,
    average_score: 56.67,
    grade: 'C',
    position: 3,
    total_students: 3,
    teacher_comment: 'Tobi makes steady efforts, but needs to pay more attention to science assignments and homework formulas.',
    principal_comment: 'An average session result. He is capable of far greater achievements.',
    resumption_date: '2026-09-14',
    isApproved: true
  }
];

// Rich seed attendance dates
export const DEFAULT_ATTENDANCE: Attendance[] = [
  // Chukwudi
  { id: 'att-01', student_id: 'std-01', date: '2026-06-01', status: 'Present', term: 'Second Term', session: '2025/2026' },
  { id: 'att-02', student_id: 'std-01', date: '2026-06-02', status: 'Present', term: 'Second Term', session: '2025/2026' },
  { id: 'att-03', student_id: 'std-01', date: '2026-06-03', status: 'Late', term: 'Second Term', session: '2025/2026' },
  { id: 'att-04', student_id: 'std-01', date: '2026-06-04', status: 'Present', term: 'Second Term', session: '2025/2026' },
  { id: 'att-05', student_id: 'std-01', date: '2026-06-05', status: 'Absent', term: 'Second Term', session: '2025/2026' },
  // Fatima
  { id: 'att-06', student_id: 'std-02', date: '2026-06-01', status: 'Present', term: 'Second Term', session: '2025/2026' },
  { id: 'att-07', student_id: 'std-02', date: '2026-06-02', status: 'Present', term: 'Second Term', session: '2025/2026' },
  { id: 'att-08', student_id: 'std-02', date: '2026-06-03', status: 'Present', term: 'Second Term', session: '2025/2026' },
  { id: 'att-09', student_id: 'std-02', date: '2026-06-04', status: 'Present', term: 'Second Term', session: '2025/2026' },
  { id: 'att-10', student_id: 'std-02', date: '2026-06-05', status: 'Present', term: 'Second Term', session: '2025/2026' }
];
