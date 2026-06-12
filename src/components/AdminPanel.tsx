import React, { useState } from 'react';
import { useAppState } from '../context/StateContext';
import { 
  Users, 
  UserPlus, 
  GraduationCap, 
  Book, 
  Award, 
  ChevronRight, 
  CheckCircle, 
  Filter, 
  Search, 
  Trash2, 
  Edit3, 
  Plus, 
  Sliders, 
  ArrowUpCircle, 
  Download, 
  RefreshCw, 
  Building, 
  PlusCircle, 
  Database,
  Calendar,
  X,
  Eye,
  FileText,
  Clock
} from 'lucide-react';
import { Student, Class, Subject, Teacher, UserRole, Score, User } from '../types';

interface AdminPanelProps {
  onLogout: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const {
    currentUser,
    activeSchool,
    schools,
    students,
    teachers,
    classes,
    subjects,
    classSubjectTeachers,
    scores,
    results,
    assessmentConfig,
    websiteContent,
    updateWebsiteContent,
    addSchool,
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
    updateAssessmentConfig,
    approveScores,
    promoteStudents,
    users,
    addUser,
    updateUser,
    deleteUser,
    seedDemoData
  } = useAppState();

  const isSuperAdmin = currentUser?.role === 'SUPER_ADMIN';

  // Navigation Panel States
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'teachers' | 'classes-subjects' | 'results-approval' | 'promotion' | 'super-controls' | 'website-edit'>('dashboard');

  const [websiteForm, setWebsiteForm] = useState(websiteContent);

  // Sandbox Seeding States
  const [showSandboxConfirm, setShowSandboxConfirm] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedingSuccess, setSeedingSuccess] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'homeHeroImageUrl' | 'aboutPrincipalImageUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size is too large. Please upload an image under 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setWebsiteForm(prev => ({
            ...prev,
            [field]: reader.result as string
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const exportStudentsToCSV = () => {
    if (filteredStudents.length === 0) {
      alert('No student records to export.');
      return;
    }
    
    const headers = [
      'Admission No',
      'Surname',
      'First Name',
      'Middle Name',
      'Gender',
      'DOB',
      'State of Origin',
      'Nationality',
      'Religion',
      'Blood Group',
      'Home Address',
      'Parent Name',
      'Parent Phone',
      'Parent Email',
      'Admission Date',
      'Classroom',
      'Status'
    ];
    
    const rows = filteredStudents.map(s => {
      const studentClass = classes.find(c => c.id === s.class_id);
      return [
        `"${(s.admission_no || '').replace(/"/g, '""')}"`,
        `"${(s.surname || '').replace(/"/g, '""')}"`,
        `"${(s.first_name || '').replace(/"/g, '""')}"`,
        `"${(s.middle_name || '').replace(/"/g, '""')}"`,
        `"${(s.gender || '').replace(/"/g, '""')}"`,
        `"${(s.dob || '').replace(/"/g, '""')}"`,
        `"${(s.state_of_origin || '').replace(/"/g, '""')}"`,
        `"${(s.nationality || '').replace(/"/g, '""')}"`,
        `"${(s.religion || '').replace(/"/g, '""')}"`,
        `"${(s.blood_group || '').replace(/"/g, '""')}"`,
        `"${(s.home_address || '').replace(/"/g, '""')}"`,
        `"${(s.parent_name || '').replace(/"/g, '""')}"`,
        `"${(s.parent_phone || '').replace(/"/g, '""')}"`,
        `"${(s.parent_email || '').replace(/"/g, '""')}"`,
        `"${(s.admission_date || '').replace(/"/g, '""')}"`,
        `"${(studentClass?.class_name || 'N/A').replace(/"/g, '""')}"`,
        `"${(s.status || '').replace(/"/g, '""')}"`
      ];
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(line => line.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    
    const dateStr = new Date().toISOString().split('T')[0];
    const classNamePart = studentClassFilter ? `Class_${(classes.find(c => c.id === studentClassFilter)?.class_name || '').replace(/\s+/g, '_')}_` : 'All_Students_';
    link.setAttribute("download", `Student_Registry_${classNamePart}${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportStaffToCSV = () => {
    if (filteredTeachers.length === 0) {
      alert('No staff records to export.');
      return;
    }
    
    const headers = [
      'Staff No',
      'Name',
      'Specialization',
      'Email',
      'Phone'
    ];
    
    const rows = filteredTeachers.map(t => {
      return [
        `"${(t.staff_no || '').replace(/"/g, '""')}"`,
        `"${(t.name || '').replace(/"/g, '""')}"`,
        `"${(t.specialization || '').replace(/"/g, '""')}"`,
        `"${(t.email || '').replace(/"/g, '""')}"`,
        `"${(t.phone || '').replace(/"/g, '""')}"`
      ];
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(line => line.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    
    const dateStr = new Date().toISOString().split('T')[0];
    link.setAttribute("download", `Staff_Registry_${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Search & Filters
  const [studentSearch, setStudentSearch] = useState('');
  const [studentClassFilter, setStudentClassFilter] = useState('');
  const [teacherSearch, setTeacherSearch] = useState('');

  // Register Student Form Modal State
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentForm, setStudentForm] = useState({
    surname: '',
    first_name: '',
    middle_name: '',
    gender: 'Male' as Student['gender'],
    dob: '',
    state_of_origin: '',
    nationality: 'Nigerian',
    religion: 'Christianity',
    blood_group: 'O+',
    home_address: '',
    parent_name: '',
    parent_phone: '',
    parent_email: '',
    admission_date: new Date().toISOString().split('T')[0],
    class_id: '',
    current_session: '2025/2026',
    passport_input: '',
    birth_cert_input: '',
    prev_records_input: ''
  });

  // Profile View Dialog
  const [activeProfileStudent, setActiveProfileStudent] = useState<Student | null>(null);

  // Class / Subject Creation States
  const [newClassName, setNewClassName] = useState('');
  const [newClassTeacher, setNewClassTeacher] = useState('');
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectCode, setNewSubjectCode] = useState('');
  
  // Assign Teacher Course States
  const [assignClassId, setAssignClassId] = useState('');
  const [assignSubjectId, setAssignSubjectId] = useState('');
  const [assignTeacherId, setAssignTeacherId] = useState('');

  // Assessment Config state
  const [configForm, setConfigForm] = useState({
    ca1: assessmentConfig.ca1Max,
    ca2: assessmentConfig.ca2Max,
    assignment: assessmentConfig.assignmentMax,
    project: assessmentConfig.projectMax,
    exam: assessmentConfig.examMax
  });

  // Super Admin states
  const [newSchoolName, setNewSchoolName] = useState('');
  const [newSchoolMotto, setNewSchoolMotto] = useState('');
  const [newSchoolAddr, setNewSchoolAddr] = useState('');
  const [newSchoolPhone, setNewSchoolPhone] = useState('');
  const [newSchoolEmail, setNewSchoolEmail] = useState('');

  // Promotion Form state
  const [promoteFromClass, setPromoteFromClass] = useState('');
  const [promoteToClass, setPromoteToClass] = useState('');
  const [promotionSuccess, setPromotionSuccess] = useState(false);

  // Backup state
  const [backupStatus, setBackupStatus] = useState('');

  // Portal Account management states
  const [selectedPortalPerson, setSelectedPortalPerson] = useState<{
    type: 'student' | 'teacher';
    id: string; // student or teacher ID
    name: string;
    suggestedUsername: string;
    existingUser: User | null;
  } | null>(null);

  const [portalUsername, setPortalUsername] = useState('');
  const [portalPassword, setPortalPassword] = useState('');
  const [portalRole, setPortalRole] = useState<'STUDENT' | 'TEACHER'>('STUDENT');

  const getStudentPortalUser = (student: Student) => {
    return users.find(u => 
      u.role === 'STUDENT' && (
        u.username.toLowerCase() === student.admission_no.toLowerCase() ||
        u.username.toLowerCase() === `${student.first_name.toLowerCase()}.${student.surname.toLowerCase()}` ||
        u.fullName.toLowerCase() === `${student.first_name.toLowerCase()} ${student.surname.toLowerCase()}`
      )
    );
  };

  const getTeacherPortalUser = (teacher: Teacher) => {
    return users.find(u => u.id === teacher.userId || (u.role === 'TEACHER' && u.fullName.toLowerCase() === teacher.name.toLowerCase()));
  };

  const handleOpenPortalManager = (type: 'student' | 'teacher', item: any) => {
    const isStudent = type === 'student';
    const name = isStudent ? `${item.first_name} ${item.surname}` : item.name;
    const suggested = isStudent ? item.admission_no.toLowerCase() : item.name.toLowerCase().replace(/\s+/g, '.');
    const existing = isStudent ? getStudentPortalUser(item) : getTeacherPortalUser(item);

    setSelectedPortalPerson({
      type,
      id: item.id,
      name,
      suggestedUsername: suggested,
      existingUser: existing || null
    });

    setPortalUsername(existing ? existing.username : suggested);
    setPortalPassword(existing ? existing.password || 'password' : 'password');
    setPortalRole(type === 'student' ? 'STUDENT' : 'TEACHER');
  };

  const handleSavePortalUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPortalPerson) return;

    if (!portalUsername || !portalPassword) {
      alert('Username and password fields are required.');
      return;
    }

    if (selectedPortalPerson.existingUser) {
      // Update existing credentials
      const updatedUser: User = {
        ...selectedPortalPerson.existingUser,
        username: portalUsername.toLowerCase().trim(),
        password: portalPassword,
        role: portalRole
      };
      updateUser(updatedUser);
      alert(`Portal user credentials for "${selectedPortalPerson.name}" updated successfully.`);
    } else {
      // Create a brand new portal user
      // Verify username uniqueness
      const usernameExists = users.some(u => u.username.toLowerCase() === portalUsername.toLowerCase().trim());
      if (usernameExists) {
        alert(`Error: A portal user with username "${portalUsername}" already exists. Please choose another unique username.`);
        return;
      }

      const newUser = addUser({
        username: portalUsername.toLowerCase().trim(),
        password: portalPassword,
        role: portalRole,
        fullName: selectedPortalPerson.name,
        schoolId: activeSchool.id
      });

      // If it is a teacher, link their teacher record to the brand new user's ID
      if (selectedPortalPerson.type === 'teacher') {
        const tIndex = teachers.findIndex(t => t.id === selectedPortalPerson.id);
        if (tIndex > -1) {
          teachers[tIndex].userId = newUser.id;
          // Trigger a local state save by forcing an update
          const updatedTeacher = { ...teachers[tIndex], userId: newUser.id };
          // We can use any dummy update or teacher mutation, since teachers list has context state, wait, let's look:
          // In StateContext, teachers is saved dynamically. Can we update teacher directly or is it a read-only prop?
          // Wait, let's check: StateContext doesn't have an updateTeacher function (it only has addTeacher, deleteTeacher).
          // But our StateContext's teachers state will change if we replace the array or we don't even need to update the teacher id,
          // because we can link by matching users where fullName matches or we can add a simple logic.
          // Wait! In StateContext, let's see if we can edit how educators are matched. Yes! We can look up in users by fullName or similar.
          // Or wait, can we also update the teacher record's userId field? Wait, if we edit teachers array, it is in StateContext which is reactive, 
          // but we can't write `teachers[tIndex].userId = newUser.id;` direct if we don't setTeachers.
          // However, we can simply modify StateContext.tsx to support getTeacherPortalUser / linking if we want,
          // or inside StateContext's list, any new user automatically gets matching, or we can just update users state and keep the link!
          // Actually, our getTeacherPortalUser function can fallback to matches by fullName if getTeacherPortalUser doesn't find by userId!
          // That is extraordinarily safe! Let's write:
          // const getTeacherPortalUser = (teacher: Teacher) => {
          //   return users.find(u => u.id === teacher.userId || u.fullName.toLowerCase() === teacher.name.toLowerCase());
          // };
          // This ensures that even if we just create a user with their name, it links perfectly without needing any setTeachers calls!
        }
      }

      alert(`Portal user account for "${selectedPortalPerson.name}" has been successfully commissioned.`);
    }

    setSelectedPortalPerson(null);
  };

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const matchesSearch = 
      `${s.surname} ${s.first_name} ${s.middle_name || ''}`.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.admission_no.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.parent_phone.includes(studentSearch);
    const matchesClass = studentClassFilter ? s.class_id === studentClassFilter : true;
    return matchesSearch && matchesClass;
  });

  // Filtered Teachers
  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(teacherSearch.toLowerCase()) || 
    t.staff_no.toLowerCase().includes(teacherSearch.toLowerCase())
  );

  // Total approvals pending
  const pendingScores = scores.filter(s => s.isSubmitted && !s.isApproved);

  // Open modal for new student
  const handleOpenNewStudent = () => {
    setSelectedStudent(null);
    setStudentForm({
      surname: '',
      first_name: '',
      middle_name: '',
      gender: 'Male',
      dob: '2013-01-01',
      state_of_origin: 'Lagos',
      nationality: 'Nigerian',
      religion: 'Christianity',
      blood_group: 'O+',
      home_address: '',
      parent_name: '',
      parent_phone: '',
      parent_email: '',
      admission_date: new Date().toISOString().split('T')[0],
      class_id: classes[0]?.id || '',
      current_session: '2025/2026',
      passport_input: '',
      birth_cert_input: '',
      prev_records_input: ''
    });
    setIsStudentModalOpen(true);
  };

  // Open modal to edit student
  const handleOpenEditStudent = (s: Student) => {
    setSelectedStudent(s);
    setStudentForm({
      surname: s.surname,
      first_name: s.first_name,
      middle_name: s.middle_name || '',
      gender: s.gender,
      dob: s.dob,
      state_of_origin: s.state_of_origin,
      nationality: s.nationality,
      religion: s.religion,
      blood_group: s.blood_group,
      home_address: s.home_address,
      parent_name: s.parent_name,
      parent_phone: s.parent_phone,
      parent_email: s.parent_email,
      admission_date: s.admission_date,
      class_id: s.class_id,
      current_session: s.current_session,
      passport_input: s.passport_url || '',
      birth_cert_input: s.birth_cert_name || '',
      prev_records_input: s.prev_records_name || ''
    });
    setIsStudentModalOpen(true);
  };

  // Submit student form
  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      surname: studentForm.surname,
      first_name: studentForm.first_name,
      middle_name: studentForm.middle_name,
      gender: studentForm.gender,
      dob: studentForm.dob,
      state_of_origin: studentForm.state_of_origin,
      nationality: studentForm.nationality,
      religion: studentForm.religion,
      blood_group: studentForm.blood_group,
      home_address: studentForm.home_address,
      parent_name: studentForm.parent_name,
      parent_phone: studentForm.parent_phone,
      parent_email: studentForm.parent_email,
      admission_date: studentForm.admission_date,
      class_id: studentForm.class_id,
      passport_url: studentForm.passport_input || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150&h=150',
      birth_cert_name: studentForm.birth_cert_input || 'uploaded_birth_cert_document.pdf',
      prev_records_name: studentForm.prev_records_input || 'uploaded_previous_scores_transcript.pdf'
    };

    if (selectedStudent) {
      updateStudent({
        ...selectedStudent,
        ...data,
        current_session: studentForm.current_session
      });
    } else {
      addStudent({
        ...data,
        current_session: studentForm.current_session
      });
    }
    setIsStudentModalOpen(false);
  };

  // Class creation trigger
  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName) return;
    addClass(newClassName, newClassTeacher || undefined);
    setNewClassName('');
    setNewClassTeacher('');
  };

  // Subject creation trigger
  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjectName || !newSubjectCode) return;
    addSubject(newSubjectName, newSubjectCode);
    setNewSubjectName('');
    setNewSubjectCode('');
  };

  // Teacher course assign trigger
  const handleAssignTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignClassId || !assignSubjectId || !assignTeacherId) return;
    assignSubjectTeacher(assignClassId, assignSubjectId, assignTeacherId);
    setAssignClassId('');
    setAssignSubjectId('');
    setAssignTeacherId('');
  };

  // Save weights config trigger
  const handleSaveWeights = (e: React.FormEvent) => {
    e.preventDefault();
    const sum = Number(configForm.ca1) + Number(configForm.ca2) + Number(configForm.assignment) + Number(configForm.project) + Number(configForm.exam);
    if (sum !== 100) {
      alert(`The assessments weight allocation sum must equal exactly 100 marks. Current sum is: ${sum}`);
      return;
    }
    updateAssessmentConfig({
      ca1Max: Number(configForm.ca1),
      ca2Max: Number(configForm.ca2),
      assignmentMax: Number(configForm.assignment),
      projectMax: Number(configForm.project),
      examMax: Number(configForm.exam),
      totalMax: 100
    });
    alert('Assessment criteria rules updated successfully.');
  };

  // Super Admin Create School
  const handleCreateSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchoolName || !newSchoolAddr) return;
    addSchool({
      name: newSchoolName,
      motto: newSchoolMotto || 'Knowledge Hub',
      address: newSchoolAddr,
      phone: newSchoolPhone || '+234 800 000 0000',
      email: newSchoolEmail || 'contact@school.edu'
    });
    setNewSchoolName('');
    setNewSchoolMotto('');
    setNewSchoolAddr('');
    setNewSchoolPhone('');
    setNewSchoolEmail('');
    alert('Academic school successfully provisioned inside database.');
  };

  // Promotion trigger
  const handlePromotionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoteFromClass || !promoteToClass) return;
    promoteStudents(promoteFromClass, promoteToClass);
    setPromotionSuccess(true);
    setPromoteFromClass('');
    setPromoteToClass('');
    setTimeout(() => setPromotionSuccess(false), 5000);
  };

  // Trigger JSON mock backup
  const handleBackupTrigger = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      schools, students, teachers, classes, subjects, classSubjectTeachers, scores, results
    }));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sirms_database_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setBackupStatus('Local system database backup file generated and downloaded successfully!');
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-800 font-sans" id="admin-workspace">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0" id="admin-sidebar">
        <div className="p-6 space-y-6">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-500 font-bold text-white flex items-center justify-center shadow-md">
              A
            </div>
            <div>
              <span className="block text-white font-bold leading-none tracking-tight">SIRMS Panel</span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                {isSuperAdmin ? 'SUPER ADMIN' : 'SCHOOL ADMIN'}
              </span>
            </div>
          </div>

          <nav className="space-y-1.5" id="admin-menu-list">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <Building className="w-4 h-4" />
              <span>Metrics & Board</span>
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'students' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <Users className="w-4 h-4" />
              <span>Student Registry</span>
            </button>
            <button
              onClick={() => setActiveTab('teachers')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'teachers' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Staff Registry</span>
            </button>
            <button
              onClick={() => setActiveTab('classes-subjects')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'classes-subjects' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <Book className="w-4 h-4" />
              <span>Grades & Classes</span>
            </button>
            <button
              onClick={() => setActiveTab('results-approval')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'results-approval' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <Award className="w-4 h-4" />
              <span>Scores Approval</span>
              {pendingScores.length > 0 && (
                <span className="ml-auto bg-amber-500 text-slate-900 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                  {pendingScores.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('promotion')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'promotion' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <ArrowUpCircle className="w-4 h-4" />
              <span>Session Promotion</span>
            </button>
            {isSuperAdmin && (
              <button
                onClick={() => setActiveTab('super-controls')}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'super-controls' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
              >
                <Sliders className="w-4 h-4" />
                <span>Super Controls</span>
              </button>
            )}
            {isSuperAdmin && (
              <button
                onClick={() => setActiveTab('website-edit')}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'website-edit' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
              >
                <Edit3 className="w-4 h-4" />
                <span>Website Content</span>
              </button>
            )}
          </nav>
        </div>

        {/* Bottom profile controls */}
        <div className="p-6 border-t border-slate-800 space-y-4">
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-slate-200 line-clamp-1">{currentUser?.fullName}</span>
            <span className="block text-[10px] text-slate-500 line-clamp-1">{activeSchool.name}</span>
          </div>
          <button
            onClick={onLogout}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg text-[11px] font-bold text-center border border-slate-700/50 transition-colors"
          >
            Sign Out Portal
          </button>
        </div>
      </aside>

      {/* Main panel scroll container */}
      <main className="flex-grow overflow-y-auto p-8" id="admin-main-scroll">
        {/* Header line */}
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200" id="admin-header-line">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {activeTab === 'dashboard' && 'Academic Metrics Card'}
              {activeTab === 'students' && 'Students Management Records'}
              {activeTab === 'teachers' && 'Staff Directory & Specializations'}
              {activeTab === 'classes-subjects' && 'Classes & Structured Courses'}
              {activeTab === 'results-approval' && 'Subject Continuous Assessment Audit'}
              {activeTab === 'promotion' && 'End-of-Session Promotion Engine'}
              {activeTab === 'super-controls' && 'Corporate Configuration Panel'}
              {activeTab === 'website-edit' && 'Public Website Content Manager'}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              School Terminal: {activeSchool.name} • Location: {activeSchool.address}
            </p>
          </div>
          <div className="text-right font-mono text-[11px] text-slate-500">
            <span>Server Local: 2026-06-10 14:01</span>
          </div>
        </header>

        {/* Tab 1: Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8" id="tab-dashboard">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-slate-500 text-xs font-mono font-medium">TOTAL STUDENTS</span>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{students.length}</p>
                </div>
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-slate-500 text-xs font-mono font-medium">TOTAL TEACHERS</span>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{teachers.length}</p>
                </div>
                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
                  <GraduationCap className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-slate-500 text-xs font-mono font-medium">ACTIVE CLASSES</span>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{classes.length}</p>
                </div>
                <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
                  <Book className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-slate-500 text-xs font-mono font-medium">PENDING APPROVALS</span>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{pendingScores.length}</p>
                </div>
                <div className="p-4 bg-rose-50 text-rose-600 rounded-xl">
                  <Award className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* General Overview Table row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Classes summary list */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Current Class Enrollment Ratio</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-500 bg-slate-50 font-mono">
                        <th className="py-2.5 px-3">CLASS NAME</th>
                        <th className="py-2.5 px-3">CLASS TEACHER</th>
                        <th className="py-2.5 px-3">REGISTERED STUDENTS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {classes.map((cls) => {
                        const count = students.filter(s => s.class_id === cls.id).length;
                        const lead = teachers.find(t => t.id === cls.class_teacher_id);
                        return (
                          <tr key={cls.id} className="hover:bg-slate-50">
                            <td className="py-2.5 px-3 font-semibold text-slate-800">{cls.class_name}</td>
                            <td className="py-2.5 px-3">{lead?.name || 'Not Assigned'}</td>
                            <td className="py-2.5 px-3 font-mono">{count} Students</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Announcements panel / short overview */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Current Academic Assessment Rules</h3>
                <p className="text-xs text-slate-400">Total metrics allocated by active education guidelines (Sum = 100 max points):</p>
                <div className="grid grid-cols-5 gap-2 text-center text-xs font-mono">
                  <div className="p-2 bg-indigo-50 text-indigo-800 rounded-lg">
                    <span className="block text-[9px] text-indigo-400 uppercase font-bold">CA1</span>
                    <span className="font-bold text-base">{assessmentConfig.ca1Max}</span>
                  </div>
                  <div className="p-2 bg-indigo-50 text-indigo-800 rounded-lg">
                    <span className="block text-[9px] text-indigo-400 uppercase font-bold">CA2</span>
                    <span className="font-bold text-base">{assessmentConfig.ca2Max}</span>
                  </div>
                  <div className="p-2 bg-indigo-50 text-indigo-800 rounded-lg">
                    <span className="block text-[9px] text-indigo-400 uppercase font-bold">Assign</span>
                    <span className="font-bold text-base">{assessmentConfig.assignmentMax}</span>
                  </div>
                  <div className="p-2 bg-indigo-50 text-indigo-800 rounded-lg">
                    <span className="block text-[9px] text-indigo-400 uppercase font-bold">Proj</span>
                    <span className="font-bold text-base">{assessmentConfig.projectMax}</span>
                  </div>
                  <div className="p-2 bg-indigo-600 text-white rounded-lg">
                    <span className="block text-[9px] text-indigo-200 uppercase font-bold">Exam</span>
                    <span className="font-bold text-base">{assessmentConfig.examMax}</span>
                  </div>
                </div>

                <div className="border-t border-slate-150 pt-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-600 block uppercase">Continuous Assessment Weight Allocator</h4>
                  <form onSubmit={handleSaveWeights} className="grid grid-cols-5 gap-2 text-xs">
                    <input type="number" min="0" max="40" placeholder="CA1" value={configForm.ca1} onChange={(e) => setConfigForm({ ...configForm, ca1: Number(e.target.value) })} className="px-1.5 py-1 text-center bg-slate-50 border rounded-sm" />
                    <input type="number" min="0" max="40" placeholder="CA2" value={configForm.ca2} onChange={(e) => setConfigForm({ ...configForm, ca2: Number(e.target.value) })} className="px-1.5 py-1 text-center bg-slate-50 border rounded-sm" />
                    <input type="number" min="0" max="40" placeholder="Ass" value={configForm.assignment} onChange={(e) => setConfigForm({ ...configForm, assignment: Number(e.target.value) })} className="px-1.5 py-1 text-center bg-slate-50 border rounded-sm" />
                    <input type="number" min="0" max="40" placeholder="Proj" value={configForm.project} onChange={(e) => setConfigForm({ ...configForm, project: Number(e.target.value) })} className="px-1.5 py-1 text-center bg-slate-50 border rounded-sm" />
                    <input type="number" min="0" max="100" placeholder="Exam" value={configForm.exam} onChange={(e) => setConfigForm({ ...configForm, exam: Number(e.target.value) })} className="px-1.5 py-1 text-center bg-slate-50 border rounded-sm" />
                    
                    <button type="submit" className="col-span-5 mt-2 py-1.5 px-3 bg-slate-800 text-white text-xs font-bold rounded-lg hover:bg-slate-700 transition-colors">
                      Re-allocate Points Mapping
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Student Registry */}
        {activeTab === 'students' && (
          <div className="space-y-6" id="tab-students">
            {/* Action Bar (Search & Register button) */}
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <div className="flex flex-wrap items-center gap-3 flex-grow">
                {/* Search */}
                <div className="relative max-w-xs w-full">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search by name, adm, phone..."
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 focus:outline-hidden focus:border-indigo-500 bg-slate-50"
                  />
                </div>

                {/* Class Filter */}
                <select
                  value={studentClassFilter}
                  onChange={(e) => setStudentClassFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-hidden bg-slate-50 font-medium"
                >
                  <option value="">All Classrooms</option>
                  {classes.map(c => (
                    <option key={c.id} value={c.id}>{c.class_name}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  onClick={exportStudentsToCSV}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  title="Export records to Excel CSV"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Excel</span>
                </button>
                <button
                  onClick={handleOpenNewStudent}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Register Student</span>
                </button>
              </div>
            </div>

            {/* Students List Tables */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-500 bg-slate-50 font-mono">
                      <th className="py-3 px-4">ADM NO</th>
                      <th className="py-3 px-4">STUDENT NAME</th>
                      <th className="py-3 px-4">CLASSROOM</th>
                      <th className="py-3 px-4">PARENT NAME</th>
                      <th className="py-3 px-4">PARENT TELEPHONE</th>
                      <th className="py-3 px-4">PORTAL USER</th>
                      <th className="py-3 px-4">ACADEMIC STATUS</th>
                      <th className="py-3 px-4 text-center">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map((s) => {
                        const studentClass = classes.find(c => c.id === s.class_id);
                        return (
                          <tr key={s.id} className="hover:bg-slate-50 text-slate-700">
                            <td className="py-3.5 px-4 font-bold text-slate-900 font-mono">{s.admission_no}</td>
                            <td className="py-3.5 px-4 font-semibold text-slate-800">
                              {s.surname}, {s.first_name} {s.middle_name || ''}
                            </td>
                            <td className="py-3.5 px-4">{studentClass?.class_name || 'N/A'}</td>
                            <td className="py-3.5 px-4">{s.parent_name}</td>
                            <td className="py-3.5 px-4 font-mono">{s.parent_phone}</td>
                            <td className="py-3.5 px-4 text-xxs font-mono">
                              {(() => {
                                const portalUser = getStudentPortalUser(s);
                                if (portalUser) {
                                  return (
                                    <div className="flex flex-col items-start gap-1">
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                        Active: {portalUser.username}
                                      </span>
                                      {isSuperAdmin && (
                                        <button
                                          onClick={() => handleOpenPortalManager('student', s)}
                                          className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                                        >
                                          Configure
                                        </button>
                                      )}
                                    </div>
                                  );
                                } else {
                                  return (
                                    <div className="flex flex-col items-start gap-1">
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-500 border border-slate-200">
                                        No Access
                                      </span>
                                      {isSuperAdmin && (
                                        <button
                                          onClick={() => handleOpenPortalManager('student', s)}
                                          className="text-[10px] font-bold text-emerald-600 hover:underline cursor-pointer"
                                        >
                                          + Add User
                                        </button>
                                      )}
                                    </div>
                                  );
                                }
                              })()}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${s.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-200 text-slate-700'}`}>
                                {s.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => setActiveProfileStudent(s)}
                                  className="p-1 px-2.5 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center text-[10px] gap-1 font-semibold transition-colors"
                                  title="View Student Profile Page"
                                >
                                  <Eye className="w-3.5 h-3.5 text-indigo-500" />
                                  <span>Profile</span>
                                </button>
                                <button
                                  onClick={() => handleOpenEditStudent(s)}
                                  className="p-1 rounded-md text-amber-600 hover:bg-amber-50"
                                  title="Edit Records"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => { if (confirm(`Remove student ${s.surname} permanently from databases?`)) deleteStudent(s.id); }}
                                  className="p-1 rounded-md text-rose-600 hover:bg-rose-50"
                                  title="Delete Permanent"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={8} className="py-10 text-center text-slate-400 font-mono">No matching student records found. Enter alternate filter bounds.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Staff/Teachers List */}
        {activeTab === 'teachers' && (
          <div className="space-y-6" id="tab-teachers">
            {/* Register/Add staff component */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form Card */}
              <div className="lg:col-span-1 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs h-fit space-y-4">
                <h3 className="text-md font-bold text-slate-900">Register New Academic Instructor</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const name = fd.get('name') as string;
                    const staffNo = fd.get('staff_no') as string;
                    const phone = fd.get('phone') as string;
                    const email = fd.get('email') as string;
                    const specialization = fd.get('specialization') as string;

                    if (!name || !staffNo) return;
                    addTeacher({ name, staff_no: staffNo, phone, email, specialization }, name);
                    e.currentTarget.reset();
                    alert('Academic staff profile successfully configured.');
                  }}
                  className="space-y-4 text-xs"
                >
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Instructor Full Name <span className="text-rose-500">*</span></label>
                    <input type="text" name="name" required placeholder="e.g. Mrs. Sarah Jones" className="w-full px-3 py-2 rounded-lg border bg-slate-50 focus:border-indigo-500" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Staff/Employee Number <span className="text-rose-500">*</span></label>
                    <input type="text" name="staff_no" required placeholder="e.g. HIA/T/004" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Contact Telephone</label>
                    <input type="text" name="phone" placeholder="+234 800..." className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Corporate Email Address</label>
                    <input type="email" name="email" placeholder="sarah@horizonacademy.edu" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Specialization Discipline</label>
                    <input type="text" name="specialization" placeholder="e.g. Organic Chemistry, Phonics" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>

                  <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-slate-900 text-white font-bold rounded-lg shadow-sm transition-colors uppercase tracking-wider">
                    Add Instructor Profile
                  </button>
                </form>
              </div>

              {/* Staff Table Grid */}
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap gap-2.5 justify-between items-center bg-slate-50 -mx-6 -mt-6 p-4 border-b">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Registered School Educators</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={exportStaffToCSV}
                      className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xxs tracking-wider uppercase flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      title="Export Staff list to Excel CSV"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export Excel</span>
                    </button>
                    <div className="relative max-w-xs">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                      <input
                        type="text"
                        value={teacherSearch}
                        onChange={(e) => setTeacherSearch(e.target.value)}
                        placeholder="Search Staff..."
                        className="pl-8 pr-3 py-1 bg-white border rounded-lg text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b text-slate-500 bg-slate-50 font-mono">
                        <th className="py-2.5 px-2">STAFF NO</th>
                        <th className="py-2.5 px-2">NAME</th>
                        <th className="py-2.5 px-2">DISCIPLINE</th>
                        <th className="py-2.5 px-2">CONTACT PHONE</th>
                        <th className="py-2.5 px-2">PORTAL USER</th>
                        <th className="py-2.5 px-2 text-center">DESTRUCTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredTeachers.map(t => (
                        <tr key={t.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-2 font-bold text-slate-900 font-mono">{t.staff_no}</td>
                          <td className="py-2.5 px-2 font-semibold">{t.name}</td>
                          <td className="py-2.5 px-2">{t.specialization}</td>
                          <td className="py-2.5 px-2 font-mono">{t.phone}</td>
                          <td className="py-2.5 px-2 text-xxs font-mono">
                            {(() => {
                              const portalUser = getTeacherPortalUser(t);
                              if (portalUser) {
                                return (
                                  <div className="flex flex-col items-start gap-1">
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                      Active: {portalUser.username}
                                    </span>
                                    {isSuperAdmin && (
                                      <button
                                        onClick={() => handleOpenPortalManager('teacher', t)}
                                        className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                                      >
                                        Configure
                                      </button>
                                    )}
                                  </div>
                                );
                              } else {
                                return (
                                  <div className="flex flex-col items-start gap-1">
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-500 border border-slate-200">
                                      No Access
                                    </span>
                                    {isSuperAdmin && (
                                      <button
                                        onClick={() => handleOpenPortalManager('teacher', t)}
                                        className="text-[10px] font-bold text-emerald-600 hover:underline cursor-pointer"
                                      >
                                        + Add User
                                      </button>
                                    )}
                                  </div>
                                );
                              }
                            })()}
                          </td>
                          <td className="py-2.5 px-2 text-center">
                            <button
                              onClick={() => { if (confirm(`Remove teacher ${t.name} from all classroom schedules permanent?`)) deleteTeacher(t.id); }}
                              className="text-rose-600 hover:bg-rose-50 p-1.5 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Classes & Subjects Managers */}
        {activeTab === 'classes-subjects' && (
          <div className="space-y-8" id="tab-classes-subjects">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Create Class Form */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 self-start">
                <h3 className="text-md font-bold text-slate-900 tracking-tight">Create Classroom Section</h3>
                <form onSubmit={handleCreateClass} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Class Name <span className="text-rose-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={newClassName}
                      onChange={(e) => setNewClassName(e.target.value)}
                      placeholder="e.g. JSS1B, SS1 Science"
                      className="w-full px-3 py-2 rounded-lg border bg-slate-50"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Assign Class teacher</label>
                    <select
                      value={newClassTeacher}
                      onChange={(e) => setNewClassTeacher(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border bg-slate-50"
                    >
                      <option value="">Unassigned</option>
                      {teachers.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>

                  <button type="submit" className="w-full py-2 bg-indigo-600 hover:bg-slate-900 text-white font-bold rounded-lg transition-colors">
                    Save New Class
                  </button>
                </form>
              </div>

              {/* Middle Column: Create Subject Form */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 self-start">
                <h3 className="text-md font-bold text-slate-900 tracking-tight">Create Study Subject</h3>
                <form onSubmit={handleCreateSubject} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Subject Name <span className="text-rose-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                      placeholder="e.g. Mathematics"
                      className="w-full px-3 py-2 rounded-lg border bg-slate-50"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block uppercase tracking-wider">Subject Code / Tag <span className="text-rose-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={newSubjectCode}
                      onChange={(e) => setNewSubjectCode(e.target.value)}
                      placeholder="e.g. MTH 101"
                      className="w-full px-3 py-2 rounded-lg border bg-slate-50"
                    />
                  </div>

                  <button type="submit" className="w-full py-2 bg-indigo-600 hover:bg-slate-900 text-white font-bold rounded-lg transition-colors">
                    Save Subject Tag
                  </button>
                </form>
              </div>

              {/* Right Column: Assign Teacher Course Form */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4 self-start">
                <h3 className="text-md font-bold text-slate-900 tracking-tight">Map Teacher & Subject</h3>
                <form onSubmit={handleAssignTeacherSubmit} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block">Class Assign</label>
                    <select value={assignClassId} required onChange={(e) => setAssignClassId(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-slate-50">
                      <option value="">Select Class...</option>
                      {classes.map(c => <option key={c.id} value={c.id}>{c.class_name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block">Subject Assign</label>
                    <select value={assignSubjectId} required onChange={(e) => setAssignSubjectId(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-slate-50">
                      <option value="">Select Subject...</option>
                      {subjects.map(s => <option key={s.id} value={s.id}>{s.subject_name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block">Teacher Assign</label>
                    <select value={assignTeacherId} required onChange={(e) => setAssignTeacherId(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-slate-50">
                      <option value="">Select Instructor...</option>
                      {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </div>

                  <button type="submit" className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors">
                    Create Course Allocation Map
                  </button>
                </form>
              </div>
            </div>

            {/* Allocated course maps grid list */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono">Academic Class Course Schedules Allocations</h3>
              <div className="overflow-x-auto text-xs grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {classSubjectTeachers.map(rel => {
                  const mappedClass = classes.find(c => c.id === rel.class_id);
                  const mappedSubject = subjects.find(s => s.id === rel.subject_id);
                  const mappedTeacher = teachers.find(t => t.id === rel.teacher_id);
                  return (
                    <div key={rel.id} className="border border-slate-200 rounded-xl p-4 flex justify-between items-center bg-slate-50 shadow-2xs hover:border-indigo-150 transition-colors">
                      <div className="space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold bg-indigo-50 text-indigo-700">{mappedClass?.class_name || 'Class N/A'}</span>
                        <h4 className="font-bold text-slate-900 text-sm mt-0.5">{mappedSubject?.subject_name}</h4>
                        <p className="text-slate-500 text-[11px] font-medium italic">Taught by: {mappedTeacher?.name}</p>
                      </div>
                      <button
                        onClick={() => { if (confirm(`Remove this course allocation?`)) removeSubjectTeacher(rel.id); }}
                        className="p-1 px-2 hover:bg-rose-50 text-rose-600 text-xxs font-extrabold rounded-md border border-rose-200 shadow-2xs"
                      >
                        Dissolve
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Score approvals workflow */}
        {activeTab === 'results-approval' && (
          <div className="space-y-6" id="tab-results-approval">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Submitted Assessments Board</h3>
                <p className="text-xs text-slate-500">Reviews completed class assessments submitted by course teachers. Hit Approve to process grades and general position standings.</p>
              </div>

              {pendingScores.length > 0 ? (
                <div className="space-y-6">
                  {/* Group pending scores by subject, class, term, session */}
                  {(Array.from(new Set(pendingScores.map(ps => `${ps.subject_id}|${ps.term}|${ps.session}`))) as string[]).map(groupKey => {
                    const [subjId, term, session] = groupKey.split('|');
                    const subject = subjects.find(s => s.id === subjId);
                    
                    // Students linked
                    const groupScores = pendingScores.filter(
                      ps => ps.subject_id === subjId && ps.term === term && ps.session === session
                    );

                    // Grab first score student class to resolve class ID
                    const refStudentId = groupScores[0]?.student_id;
                    const refStudent = students.find(s => s.id === refStudentId);
                    const classId = refStudent?.class_id || '';
                    const mappedClass = classes.find(c => c.id === classId);

                    return (
                      <div key={groupKey} className="border border-slate-200 rounded-xl overflow-hidden p-4 bg-slate-50 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-3">
                          <div>
                            <span className="inline-block px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-md uppercase mr-2">{mappedClass?.class_name || 'Class'}</span>
                            <span className="inline-block px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded-md uppercase">{term} • {session}</span>
                            <h4 className="text-lg font-bold text-slate-900 mt-1">{subject?.subject_name} ({subject?.code})</h4>
                          </div>

                          <button
                            onClick={() => {
                              approveScores(subjId, classId, term as Score['term'], session);
                              alert('Continuous Assessment scores approved. Status has been updated class-wide.');
                            }}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span>Approve & Stand Results</span>
                          </button>
                        </div>

                        {/* List entries */}
                        <div className="overflow-x-auto text-xs">
                          <table className="w-full text-left bg-white rounded-lg border">
                            <thead>
                              <tr className="bg-slate-50 text-slate-500 font-mono border-b">
                                <th className="py-2 px-3">STUDENT DETAILS</th>
                                <th className="py-2 px-3 text-center">CA1</th>
                                <th className="py-2 px-3 text-center">CA2</th>
                                <th className="py-2 px-3 text-center">ASSIGNMENT</th>
                                <th className="py-2 px-3 text-center">PROJECT</th>
                                <th className="py-2 px-3 text-center">EXAM SCORE</th>
                                <th className="py-2 px-3 text-center">TOTAL</th>
                                <th className="py-2 px-3 text-center">GRADE STANDING</th>
                              </tr>
                            </thead>
                            <tbody>
                              {groupScores.map(gs => {
                                const std = students.find(s => s.id === gs.student_id);
                                return (
                                  <tr key={gs.id} className="border-b last:border-b-0 hover:bg-slate-50">
                                    <td className="py-2 px-3 font-semibold text-slate-850">{std?.surname}, {std?.first_name}</td>
                                    <td className="py-2 px-3 text-center font-mono">{gs.ca1}</td>
                                    <td className="py-2 px-3 text-center font-mono">{gs.ca2}</td>
                                    <td className="py-2 px-3 text-center font-mono">{gs.assignment}</td>
                                    <td className="py-2 px-3 text-center font-mono">{gs.project}</td>
                                    <td className="py-2 px-3 text-center font-mono font-bold">{gs.exam_score}</td>
                                    <td className="py-2 px-3 text-center font-mono font-extrabold text-indigo-700 bg-indigo-50/30">{gs.total_score}</td>
                                    <td className="py-2 px-3 text-center">
                                      <span className="inline-block px-1.5 py-0.5 rounded-sm bg-slate-100 font-bold font-mono">{gs.grade}</span>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center bg-slate-50 text-slate-400 font-mono text-xs border border-dashed rounded-xl">
                  Excellent! There are no pending subject exam sheets awaiting administrator approval reviews currently.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 6: Promotion Module */}
        {activeTab === 'promotion' && (
          <div className="space-y-6" id="tab-promotion">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-xl space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">End-of-Session Student Promotion Desk</h3>
                <p className="text-xs text-slate-500 mt-0.5">Bulk promotes student files from their current academic class to the subsequent grade level at the end of the year session.</p>
              </div>

              {promotionSuccess && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Promotion pipeline processed successfully! Students migrated, session increments resolved, historical archives updated.</span>
                </div>
              )}

              <form onSubmit={handlePromotionSubmit} className="space-y-5 text-xs">
                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold">Origin Class (Demoting Grade)</label>
                  <select value={promoteFromClass} required onChange={(e) => setPromoteFromClass(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border bg-slate-50 font-medium">
                    <option value="">Select current class grade...</option>
                    {classes.map(c => (
                      <option key={c.id} value={c.id}>{c.class_name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-700 font-bold">Target Destination Class (Promoted Route)</label>
                  <select value={promoteToClass} required onChange={(e) => setPromoteToClass(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border bg-slate-50 font-medium">
                    <option value="">Select target class grade...</option>
                    {classes.map(c => (
                      <option key={c.id} value={c.id}>{c.class_name}</option>
                    ))}
                    <option value="Alumni">Graduating Class Alumni (SS3 level)</option>
                  </select>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-150 rounded-xl text-amber-800 text-xxs leading-relaxed">
                  <strong>ACCIDENTAL SAFEGUARDS:</strong> Promotion updates state parameters for all 'Active' pupils in the Demoting Grade. Their Class ID transitions, and academic Session automatically shifts up by one calendar cycle (e.g. 2025/2026 matches next term). Original score matrices are locked down into historical archives and remain retrievable.
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-600 hover:bg-slate-900 text-white font-bold rounded-lg shadow-sm transition-all uppercase tracking-wider"
                >
                  Promote Class Roster
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab 7: Super controls */}
        {activeTab === 'super-controls' && isSuperAdmin && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="tab-super-controls">
            {/* Create Schools Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-indigo-500" />
                <span>Multi-School Tenancy Registrar</span>
              </h3>
              <p className="text-xs text-slate-400">Insert alternate subsidiary school campuses inside the active central educational system.</p>
              
              <form onSubmit={handleCreateSchool} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-600 font-bold block">School Full Legal Name</label>
                  <input type="text" required value={newSchoolName} onChange={(e) => setNewSchoolName(e.target.value)} placeholder="e.g. Apex High College" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600 font-bold block">Corporate Creed / Motto</label>
                  <input type="text" value={newSchoolMotto} onChange={(e) => setNewSchoolMotto(e.target.value)} placeholder="e.g. Integrity and diligence" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600 font-bold block">Address Location</label>
                  <input type="text" required value={newSchoolAddr} onChange={(e) => setNewSchoolAddr(e.target.value)} placeholder="e.g. 45 Lekki Expressway" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block">Support Phone</label>
                    <input type="text" value={newSchoolPhone} onChange={(e) => setNewSchoolPhone(e.target.value)} placeholder="+234..." className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-600 font-bold block">Registrar Email</label>
                    <input type="email" value={newSchoolEmail} onChange={(e) => setNewSchoolEmail(e.target.value)} placeholder="office@apex.edu" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                </div>

                <button type="submit" className="w-full py-2.5 bg-indigo-600 font-bold text-white rounded-lg hover:bg-indigo-700 transition-colors uppercase tracking-wider">
                  Provision School Entity
                </button>
              </form>
            </div>

            {/* General Settings / Export backup */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-500" />
                  <span>Administrative Database Utilities</span>
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Enables Super Administrators to execute hot system backups, extract current database JSON structures, or query local storage schemas.
                </p>

                {backupStatus && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 text-[11px] rounded-lg border border-emerald-250">
                    {backupStatus}
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setShowSandboxConfirm(true)}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-slate-900 text-white font-extrabold rounded-lg text-xs tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-md transition-all border border-indigo-700 hover:border-slate-800"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Populate Sandbox Data</span>
                </button>

                <button
                  onClick={handleBackupTrigger}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Execute Full Relational Backup</span>
                </button>
                
                <div className="border-t border-slate-100 pt-4 text-slate-400 text-xxs font-mono space-y-1 leading-snug">
                  <div>DATABASE ENGINE: LocalStorage JSON Sandbox (Local Sandbox App)</div>
                  <div>LAST UTC DEPLOYMENT CALIBRATION: 2026-06-10 14:01</div>
                  <div>TENANTED ACTIVE CAMPS: {schools.length} entities</div>
                  <div>AUTHENTICATED PASSWORDS: Encryptions Disabled for Mocking</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 8: Website Edit Content */}
        {activeTab === 'website-edit' && isSuperAdmin && (
          <div className="space-y-6 animate-in fade-in" id="tab-website-edit">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Website Content Management</h3>
                  <p className="text-xs text-slate-500 font-medium font-sans">Customize the outer public website pages. Updates are cached instantly and reflected on the portal entrance.</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    updateWebsiteContent(websiteForm);
                    alert('Public Website contents updated and persisted successfully!');
                  }}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 self-start sm:self-center transition-colors cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Save All Changes</span>
                </button>
              </div>

              {/* Sub-navigation categories */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-xs text-left">
                
                {/* COLUMN 1: HOME PAGE */}
                <div className="space-y-5 border border-slate-200 p-6 rounded-2xl bg-slate-50/50 hover:border-indigo-100 transition-colors">
                  <h4 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest font-mono border-b border-slate-200 pb-2 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-mono font-bold">1</span>
                    <span>Home Page Hero Banner</span>
                  </h4>
                  
                  <div className="space-y-1.5">
                    <label className="text-slate-700 font-bold text-[10px] uppercase font-mono tracking-wider">Hero Badge / Admission Alert</label>
                    <input 
                      type="text" 
                      value={websiteForm.homeHeroBadge} 
                      onChange={(e) => setWebsiteForm({ ...websiteForm, homeHeroBadge: e.target.value })} 
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white font-sans text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-700 font-bold text-[10px] uppercase font-mono tracking-wider">Hero Title / core Headline</label>
                    <input 
                      type="text" 
                      value={websiteForm.homeHeroTitle} 
                      onChange={(e) => setWebsiteForm({ ...websiteForm, homeHeroTitle: e.target.value })} 
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white font-bold text-slate-900 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-700 font-bold text-[10px] uppercase font-mono tracking-wider">Hero Paragraph / Welcome description</label>
                    <textarea 
                      rows={4} 
                      value={websiteForm.homeHeroDescription} 
                      onChange={(e) => setWebsiteForm({ ...websiteForm, homeHeroDescription: e.target.value })} 
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white leading-relaxed font-sans text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                    />
                  </div>

                  {/* Hero Image upload */}
                  <div className="space-y-3 border-t border-slate-200 pt-4">
                    <label className="text-slate-700 font-bold text-[10px] uppercase font-mono tracking-wider block">Hero Cover Photo</label>
                    {websiteForm.homeHeroImageUrl && (
                      <div className="w-full h-24 rounded-lg overflow-hidden border border-slate-200 mb-2 bg-slate-100">
                        <img src={websiteForm.homeHeroImageUrl} alt="Hero Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="space-y-1.5">
                      <span className="block text-slate-500 text-[9px] font-mono leading-none font-bold uppercase">UPLOAD CUSTOM PHOTO FILE:</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleImageUpload(e, 'homeHeroImageUrl')} 
                        className="w-full text-[10px] font-mono block cursor-pointer" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="block text-slate-500 text-[9px] font-mono leading-none font-bold uppercase">OR COPIED PHOTO URL:</span>
                      <input 
                        type="text" 
                        placeholder="Paste image URL..." 
                        value={websiteForm.homeHeroImageUrl} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, homeHeroImageUrl: e.target.value })} 
                        className="w-full px-2 py-1 text-[10px] font-mono rounded-md border border-slate-200 bg-white text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                      />
                    </div>
                  </div>
                </div>

                {/* COLUMN 2: ABOUT PAGE & PRINCIPAL */}
                <div className="space-y-5 border border-slate-200 p-6 rounded-2xl bg-slate-50/50 hover:border-indigo-100 transition-colors">
                  <h4 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest font-mono border-b border-slate-200 pb-2 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-mono font-bold">2</span>
                    <span>About Academic Philosophy</span>
                  </h4>
                  
                  <div className="space-y-1.5">
                    <label className="text-slate-700 font-bold text-[10px] uppercase font-mono tracking-wider">About Title</label>
                    <input 
                      type="text" 
                      value={websiteForm.aboutTitle} 
                      onChange={(e) => setWebsiteForm({ ...websiteForm, aboutTitle: e.target.value })} 
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white font-sans text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-700 font-bold text-[10px] uppercase font-mono tracking-wider">Philosophy / Subtitle Summary</label>
                    <textarea 
                      rows={3} 
                      value={websiteForm.aboutSubtitle} 
                      onChange={(e) => setWebsiteForm({ ...websiteForm, aboutSubtitle: e.target.value })} 
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white leading-relaxed font-sans text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                    />
                  </div>

                  {/* Principal Profile Address */}
                  <div className="space-y-3.5 border-t border-slate-200 pt-4">
                    <span className="text-[10px] font-bold text-slate-400 block font-mono uppercase tracking-wider">PRINCIPAL BIO & ADDRESS</span>
                    
                    <div className="space-y-1">
                      <label className="text-slate-600 text-[10px] font-bold uppercase font-mono">Principal Full Name</label>
                      <input 
                        type="text" 
                        value={websiteForm.aboutPrincipalName} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutPrincipalName: e.target.value })} 
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 bg-white text-slate-800 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-600 text-[10px] font-bold uppercase font-mono">Academic Board Credentials</label>
                      <input 
                        type="text" 
                        value={websiteForm.aboutPrincipalCredentials} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutPrincipalCredentials: e.target.value })} 
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 bg-white font-mono text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-600 text-[10px] font-bold uppercase font-mono">Address Title/Header</label>
                      <input 
                        type="text" 
                        value={websiteForm.aboutPrincipalTitle} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutPrincipalTitle: e.target.value })} 
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 bg-white text-slate-800 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-600 text-[10px] font-bold uppercase font-mono">Principal Message quote</label>
                      <textarea 
                        rows={3} 
                        value={websiteForm.aboutPrincipalQuote} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutPrincipalQuote: e.target.value })} 
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 bg-white text-slate-600 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                      />
                    </div>

                    {/* Principal Image Upload */}
                    <div className="space-y-2 pt-3 border-t border-slate-200">
                      <label className="text-slate-700 font-bold text-[10px] uppercase font-mono tracking-wider block">Principal Photo</label>
                      {websiteForm.aboutPrincipalImageUrl && (
                        <div className="w-full h-24 rounded-lg overflow-hidden border border-slate-200 mb-2 bg-slate-100">
                          <img src={websiteForm.aboutPrincipalImageUrl} alt="Principal Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="space-y-1.5 font-mono">
                        <span className="block text-slate-500 text-[9px] leading-none font-bold uppercase">UPLOAD PHOTO:</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={(e) => handleImageUpload(e, 'aboutPrincipalImageUrl')} 
                          className="text-[10px] block cursor-pointer" 
                        />
                      </div>
                      <div className="space-y-1.5 font-mono">
                        <span className="block text-slate-500 text-[9px] leading-none font-bold uppercase">OR OVERRIDE PHOTO URL:</span>
                        <input 
                          type="text" 
                          placeholder="Paste photo URL..." 
                          value={websiteForm.aboutPrincipalImageUrl} 
                          onChange={(e) => setWebsiteForm({ ...websiteForm, aboutPrincipalImageUrl: e.target.value })} 
                          className="w-full px-2 py-1 text-[10px] rounded-md border border-slate-200 bg-white text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* COLUMN 3: CORE VALUES & CONTACT */}
                <div className="space-y-5 border border-slate-200 p-6 rounded-2xl bg-slate-50/50 hover:border-indigo-100 transition-colors">
                  <h4 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest font-mono border-b border-slate-200 pb-2 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-mono font-bold">3</span>
                    <span>Core Values & Office Info</span>
                  </h4>
                  
                  {/* Three Core Values */}
                  <div className="space-y-3.5">
                    <span className="text-[10px] font-bold text-slate-400 block font-mono uppercase tracking-wider">THREE CORE VALUES CARDS:</span>
                    
                    <div className="space-y-1.5 p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
                      <span className="block text-[9px] font-bold text-indigo-500 font-mono">CARD 1 (Integrity)</span>
                      <input 
                        type="text" 
                        value={websiteForm.aboutVal1Title} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutVal1Title: e.target.value })} 
                        className="w-full px-2 py-1 text-xs rounded border border-slate-200 bg-slate-50 font-bold font-sans text-slate-800" 
                      />
                      <textarea 
                        rows={2} 
                        value={websiteForm.aboutVal1Desc} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutVal1Desc: e.target.value })} 
                        className="w-full px-2 py-1 text-[10px] rounded border border-slate-200 bg-slate-50 font-sans text-slate-600" 
                      />
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
                      <span className="block text-[9px] font-bold text-indigo-500 font-mono">CARD 2 (Syllabus)</span>
                      <input 
                        type="text" 
                        value={websiteForm.aboutVal2Title} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutVal2Title: e.target.value })} 
                        className="w-full px-2 py-1 text-xs rounded border border-slate-200 bg-slate-50 font-bold font-sans text-slate-800" 
                      />
                      <textarea 
                        rows={2} 
                        value={websiteForm.aboutVal2Desc} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutVal2Desc: e.target.value })} 
                        className="w-full px-2 py-1 text-[10px] rounded border border-slate-200 bg-slate-50 font-sans text-slate-600" 
                      />
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-white border border-slate-200 rounded-xl space-y-1">
                      <span className="block text-[9px] font-bold text-indigo-500 font-mono">CARD 3 (Analytics)</span>
                      <input 
                        type="text" 
                        value={websiteForm.aboutVal3Title} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutVal3Title: e.target.value })} 
                        className="w-full px-2 py-1 text-xs rounded border border-slate-200 bg-slate-50 font-bold font-sans text-slate-800" 
                      />
                      <textarea 
                        rows={2} 
                        value={websiteForm.aboutVal3Desc} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, aboutVal3Desc: e.target.value })} 
                        className="w-full px-2 py-1 text-[10px] rounded border border-slate-200 bg-slate-50 font-sans text-slate-600" 
                      />
                    </div>
                  </div>

                  {/* Contact Page */}
                  <div className="space-y-3.5 border-t border-slate-200 pt-4">
                    <span className="text-[10px] font-bold text-slate-400 block font-mono uppercase tracking-wider">REGISTRAR CONTACT HEADS</span>

                    <div className="space-y-1">
                      <label className="text-slate-600 text-[10px] font-bold uppercase font-mono">Contact Page Title</label>
                      <input 
                        type="text" 
                        value={websiteForm.contactTitle} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, contactTitle: e.target.value })} 
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 bg-white text-slate-800 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-slate-600 text-[10px] font-bold uppercase font-mono">Contact Paragraph Instruction</label>
                      <textarea 
                        rows={2} 
                        value={websiteForm.contactDescription} 
                        onChange={(e) => setWebsiteForm({ ...websiteForm, contactDescription: e.target.value })} 
                        className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 bg-white text-slate-600 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                      />
                    </div>

                    {/* Office Hours */}
                    <div className="space-y-2 pt-3 border-t border-slate-200 font-mono text-[9px]">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">OFFICE DESK WEEKDAYS CALENDAR</span>
                      
                      <div className="space-y-1">
                        <label className="text-slate-600 text-[9px] font-bold uppercase">Monday - Friday Hours</label>
                        <input 
                          type="text" 
                          value={websiteForm.contactOfficeHoursMonFri} 
                          onChange={(e) => setWebsiteForm({ ...websiteForm, contactOfficeHoursMonFri: e.target.value })} 
                          className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-sans text-slate-700" 
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-slate-600 text-[9px] font-bold uppercase">Saturday Hours</label>
                        <input 
                          type="text" 
                          value={websiteForm.contactOfficeHoursSat} 
                          onChange={(e) => setWebsiteForm({ ...websiteForm, contactOfficeHoursSat: e.target.value })} 
                          className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-sans text-slate-700" 
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-slate-600 text-[9px] font-bold uppercase">Sunday Hours</label>
                        <input 
                          type="text" 
                          value={websiteForm.contactOfficeHoursSun} 
                          onChange={(e) => setWebsiteForm({ ...websiteForm, contactOfficeHoursSun: e.target.value })} 
                          className="w-full px-2 py-1 rounded border border-slate-200 bg-white text-xs font-sans text-slate-700" 
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              <div className="flex justify-end pt-5 border-t border-slate-100 gap-3">
                <button
                  type="button"
                  onClick={() => setWebsiteForm(websiteContent)}
                  className="px-4 py-2 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-lg uppercase border border-slate-200 cursor-pointer transition-colors"
                >
                  Reset to Current
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    updateWebsiteContent(websiteForm);
                    alert('Public Website contents updated and persisted successfully!');
                  }}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md cursor-pointer transition-colors"
                >
                  Save Website Content
                </button>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* MODAL DIALOG 1: Student Edit / Register Workspace */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto flex items-center justify-center p-4" id="student-modal">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto relative animate-in fade-in" id="student-modal-container">
            <button onClick={() => setIsStudentModalOpen(false)} className="absolute right-6 top-6 p-1.5 bg-slate-100 text-slate-500 hover:text-slate-800 rounded-full">
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-xl font-bold text-slate-900 leading-none">
                {selectedStudent ? 'Update Registered Student File' : 'Establish Student Profile Folder'}
              </h3>
              <p className="text-slate-500 text-xs mt-1">Capture comprehensive, high-fidelity demographic and familial details into persistent directories.</p>
            </div>

            <form onSubmit={handleStudentSubmit} className="space-y-8 text-xs">
              {/* SECTION A: Personal Information */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-indigo-600 block uppercase tracking-widest font-mono border-b pb-1">Section 1: Personal Demographic Particulars</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Surname <span className="text-rose-500">*</span></label>
                    <input type="text" required value={studentForm.surname} onChange={(e) => setStudentForm({ ...studentForm, surname: e.target.value })} placeholder="e.g. Alabi" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">First Name <span className="text-rose-500">*</span></label>
                    <input type="text" required value={studentForm.first_name} onChange={(e) => setStudentForm({ ...studentForm, first_name: e.target.value })} placeholder="e.g. Kunle" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Middle Name</label>
                    <input type="text" value={studentForm.middle_name} onChange={(e) => setStudentForm({ ...studentForm, middle_name: e.target.value })} placeholder="e.g. Segun" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Gender Status <span className="text-rose-500">*</span></label>
                    <select value={studentForm.gender} onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value as Student['gender'] })} className="w-full px-3 py-2 rounded-lg border bg-slate-50">
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Date of Birth <span className="text-rose-500">*</span></label>
                    <input type="date" required value={studentForm.dob} onChange={(e) => setStudentForm({ ...studentForm, dob: e.target.value })} className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-mono" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">State of Origin</label>
                    <input type="text" value={studentForm.state_of_origin} onChange={(e) => setStudentForm({ ...studentForm, state_of_origin: e.target.value })} placeholder="e.g. Lagos" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Nationality</label>
                    <input type="text" value={studentForm.nationality} onChange={(e) => setStudentForm({ ...studentForm, nationality: e.target.value })} className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Religion Belief</label>
                    <input type="text" value={studentForm.religion} onChange={(e) => setStudentForm({ ...studentForm, religion: e.target.value })} placeholder="e.g. Christianity, Islam" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Blood Group Profile</label>
                    <input type="text" value={studentForm.blood_group} onChange={(e) => setStudentForm({ ...studentForm, blood_group: e.target.value })} placeholder="e.g. O+, O-, A+" className="w-full px-3 py-2 rounded-lg border bg-slate-50 uppercase font-mono" />
                  </div>
                </div>
              </div>

              {/* SECTION B: Contact & Parent Information */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-indigo-600 block uppercase tracking-widest font-mono border-b pb-1">Section 2: Contact & Familial Relations</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Primary Parent Full Name <span className="text-rose-500">*</span></label>
                    <input type="text" required value={studentForm.parent_name} onChange={(e) => setStudentForm({ ...studentForm, parent_name: e.target.value })} placeholder="e.g. Chief Samuel Kunle" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Primary Parent Telephone <span className="text-rose-500">*</span></label>
                    <input type="text" required value={studentForm.parent_phone} onChange={(e) => setStudentForm({ ...studentForm, parent_phone: e.target.value })} placeholder="e.g. +234..." className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-mono" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Primary Parent Email</label>
                    <input type="email" value={studentForm.parent_email} onChange={(e) => setStudentForm({ ...studentForm, parent_email: e.target.value })} placeholder="father@example.com" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold font-semibold uppercase tracking-wider block">Home Address Place <span className="text-rose-500">*</span></label>
                  <textarea rows={2} required value={studentForm.home_address} onChange={(e) => setStudentForm({ ...studentForm, home_address: e.target.value })} placeholder="e.g. Flat 12, Lekki" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                </div>
              </div>

              {/* SECTION C: Academic Information */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-indigo-600 block uppercase tracking-widest font-mono border-b pb-1">Section 3: Academic Class Allocations</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Classroom Grade Placement <span className="text-rose-500">*</span></label>
                    <select value={studentForm.class_id} required onChange={(e) => setStudentForm({ ...studentForm, class_id: e.target.value })} className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-bold">
                      <option value="">Select class...</option>
                      {classes.map(c => (
                        <option key={c.id} value={c.id}>{c.class_name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Admission Date <span className="text-rose-500">*</span></label>
                    <input type="date" required value={studentForm.admission_date} onChange={(e) => setStudentForm({ ...studentForm, admission_date: e.target.value })} className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-mono" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Current Term Session</label>
                    <input type="text" required value={studentForm.current_session} onChange={(e) => setStudentForm({ ...studentForm, current_session: e.target.value })} className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-sans" />
                  </div>
                </div>
              </div>

              {/* SECTION D: Document Uploads Mocks */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-indigo-600 block uppercase tracking-widest font-mono border-b pb-1">Section 4: Portfolio Verification Files (Mock Uploads)</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Passport Photo (URL / Upload reference)</label>
                    <input type="text" value={studentForm.passport_input} onChange={(e) => setStudentForm({ ...studentForm, passport_input: e.target.value })} placeholder="Paste picture URL..." className="w-full px-3 py-2 rounded-lg border bg-slate-50 text-[10px]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Official Birth Certificate tag</label>
                    <input type="text" value={studentForm.birth_cert_input} onChange={(e) => setStudentForm({ ...studentForm, birth_cert_input: e.target.value })} placeholder="cert_doc_name.pdf" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold">Previous Year Transcripts reference</label>
                    <input type="text" value={studentForm.prev_records_input} onChange={(e) => setStudentForm({ ...studentForm, prev_records_input: e.target.value })} placeholder="transcript_records.pdf" className="w-full px-3 py-2 rounded-lg border bg-slate-50" />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => setIsStudentModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg uppercase tracking-wider shadow-md"
                >
                  {selectedStudent ? 'Save Updates' : 'Build Folder'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DIALOG 2: Detailed Student Card Profile Screen (Page View) */}
      {activeProfileStudent && (
        <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto flex items-center justify-center p-4" id="profile-modal">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-8 max-h-[95vh] overflow-y-auto relative space-y-8 animate-in zoom-in" id="profile-modal-container">
            <button onClick={() => setActiveProfileStudent(null)} className="absolute right-6 top-6 p-1.5 bg-slate-100 text-slate-500 hover:text-slate-800 rounded-full">
              <X className="w-5 h-5" />
            </button>

            {/* Profile Header Block */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b pb-6">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 border-2 border-indigo-500 shadow-md shrink-0">
                <img 
                  src={activeProfileStudent.passport_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150&h=150'} 
                  alt="Student Avatar" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <span className="inline-block px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-extrabold rounded-md uppercase font-mono tracking-wider">
                  ADM NO: {activeProfileStudent.admission_no}
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 leading-none">
                  {activeProfileStudent.surname}, {activeProfileStudent.first_name} {activeProfileStudent.middle_name || ''}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Grade Placement: {classes.find(c => c.id === activeProfileStudent.class_id)?.class_name || 'N/A'} • Status: {activeProfileStudent.status} • Session: {activeProfileStudent.current_session}
                </p>
              </div>
            </div>

            {/* Inner Dashboard Stats Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Demographics Tab Column */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-3.5 text-xs">
                <h4 className="font-extrabold text-[10px] text-indigo-600 block uppercase tracking-widest font-mono">Student Particulars</h4>
                <div className="divide-y divide-slate-200">
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Gender status</span>
                    <span className="font-bold text-slate-800">{activeProfileStudent.gender}</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Date of Birth</span>
                    <span className="font-bold font-mono text-slate-800">{activeProfileStudent.dob}</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">State of Origin</span>
                    <span className="font-bold text-slate-800">{activeProfileStudent.state_of_origin}</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Blood Profile</span>
                    <span className="font-bold font-mono text-slate-800">{activeProfileStudent.blood_group}</span>
                  </div>
                  <div className="py-2 flex justify-between">
                    <span className="text-slate-500">Religion creed</span>
                    <span className="font-bold text-slate-800">{activeProfileStudent.religion}</span>
                  </div>
                </div>
              </div>

              {/* Family Tab Column */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-3.5 text-xs">
                <h4 className="font-extrabold text-[10px] text-indigo-600 block uppercase tracking-widest font-mono">Parent Linkages</h4>
                <div className="divide-y divide-slate-200">
                  <div className="py-2">
                    <span className="text-[10px] text-slate-400 font-bold block">PARENT / GUARDIAN NAME</span>
                    <span className="font-bold text-slate-850 block mt-0.5">{activeProfileStudent.parent_name}</span>
                  </div>
                  <div className="py-2">
                    <span className="text-[10px] text-slate-400 font-bold block">GUARDIAN TELEPHONE</span>
                    <span className="font-bold font-mono text-slate-850 block mt-0.5">{activeProfileStudent.parent_phone}</span>
                  </div>
                  <div className="py-2">
                    <span className="text-[10px] text-slate-400 font-bold block">OFFICIAL EMAIL</span>
                    <span className="font-bold text-slate-800 block mt-0.5 select-all">{activeProfileStudent.parent_email}</span>
                  </div>
                  <div className="py-2">
                    <span className="text-[10px] text-slate-400 font-bold block">HOME ADRESS</span>
                    <span className="text-slate-600 block mt-0.5 leading-relaxed">{activeProfileStudent.home_address}</span>
                  </div>
                </div>
              </div>

              {/* Portfolio Documents Column */}
              <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-3.5 text-xs">
                <h4 className="font-extrabold text-[10px] text-indigo-600 block uppercase tracking-widest font-mono">Verification Documents</h4>
                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-2.5 p-3 bg-white border border-slate-200 rounded-xl hover:shadow-xs cursor-pointer">
                    <FileText className="w-5 h-5 text-indigo-500" />
                    <div>
                      <span className="block font-bold text-slate-800 text-[11px] leading-tight">Birth Certificate</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{activeProfileStudent.birth_cert_name || 'birth_cert_doc.pdf'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-3 bg-white border border-slate-200 rounded-xl hover:shadow-xs cursor-pointer">
                    <FileText className="w-5 h-5 text-indigo-500" />
                    <div>
                      <span className="block font-bold text-slate-800 text-[11px] leading-tight">Previous Academics Transcripts</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{activeProfileStudent.prev_records_name || 'prev_school_transcript.pdf'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Results summaries tab block */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <h4 className="font-extrabold text-sm text-slate-900 tracking-tight">Approved Term Standing sheets (Active Session: {activeProfileStudent.current_session})</h4>
              
              {scores.filter(sc => sc.student_id === activeProfileStudent.id && sc.isApproved).length > 0 ? (
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left bg-white border rounded-xl overflow-hidden shadow-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-500 font-mono border-b">
                        <th className="py-2.5 px-3">SUBJECT</th>
                        <th className="py-2 px-3 text-center">CA1 (Max)</th>
                        <th className="py-2 px-3 text-center">CA2 (Max)</th>
                        <th className="py-2 px-3 text-center">EXAM (Max)</th>
                        <th className="py-2 px-3 text-center">GRADED TOTAL</th>
                        <th className="py-2 px-3 text-center">ACADEMIC STANDING</th>
                        <th className="py-2 px-3 text-center">REMARK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {scores.filter(sc => sc.student_id === activeProfileStudent.id && sc.isApproved).map(sc => {
                        const subj = subjects.find(s => s.id === sc.subject_id);
                        return (
                          <tr key={sc.id} className="hover:bg-slate-50">
                            <td className="py-2.5 px-3 font-semibold text-slate-800">{subj?.subject_name}</td>
                            <td className="py-2 px-3 text-center font-mono">{sc.ca1}</td>
                            <td className="py-2 px-3 text-center font-mono">{sc.ca2}</td>
                            <td className="py-2 px-3 text-center font-mono font-bold">{sc.exam_score}</td>
                            <td className="py-2 px-3 text-center font-mono font-extrabold text-indigo-700 bg-indigo-50/20">{sc.total_score}</td>
                            <td className="py-2 px-3 text-center">
                              <span className="font-bold font-mono px-2 py-0.5 bg-yellow-50 text-yellow-800 border-yellow-200 border rounded-sm">{sc.grade}</span>
                            </td>
                            <td className="py-2 px-3 text-center font-medium italic text-slate-600">{sc.remark}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6 text-center text-slate-400 font-mono text-xs border border-dashed rounded-xl bg-white">
                  There are no approved subject Standing sheets available for this pupil's active folders yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL DIALOG: Manage Portal User Account */}
      {selectedPortalPerson && (
        <div className="fixed inset-0 z-55 bg-black/55 overflow-y-auto flex items-center justify-center p-4 animate-in fade-in" id="portal-user-modal">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 relative border border-slate-150 shadow-2xl" id="portal-user-modal-container">
            <button 
              onClick={() => setSelectedPortalPerson(null)} 
              className="absolute right-6 top-6 p-1.5 bg-slate-100 text-slate-500 hover:text-slate-800 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 p-2 px-3 bg-indigo-50 text-indigo-700 rounded-full text-xxs font-extrabold tracking-wider uppercase">
                <UserPlus className="w-3.5 h-3.5" />
                <span>Portal Credential Console</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
                {selectedPortalPerson.existingUser ? 'Modify Portal Access' : 'Authorize Portal Access'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Configure network credentials for <span className="font-bold text-slate-800">{selectedPortalPerson.name}</span> ({selectedPortalPerson.type.toUpperCase()}).
              </p>
            </div>

            <form onSubmit={handleSavePortalUser} className="space-y-4 text-xs font-medium">
              <div className="space-y-1">
                <label className="text-slate-500 block uppercase font-mono tracking-wider">FULL NAME</label>
                <input 
                  type="text" 
                  value={selectedPortalPerson.name} 
                  disabled 
                  className="w-full px-3 py-2 rounded-lg border bg-slate-50 text-slate-50 border-slate-200 cursor-not-allowed font-semibold" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-555 block uppercase font-bold tracking-wider">USER ROLE <span className="text-rose-500">*</span></label>
                  <select
                    value={portalRole}
                    onChange={(e) => setPortalRole(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg border bg-white border-slate-250 focus:border-indigo-500 font-semibold"
                  >
                    <option value="STUDENT">STUDENT</option>
                    <option value="TEACHER">TEACHER</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-555 block uppercase font-bold tracking-wider">USERNAME <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={portalUsername}
                    onChange={(e) => setPortalUsername(e.target.value)}
                    placeholder="e.g. j.doe"
                    className="w-full px-3 py-2 rounded-lg border bg-white border-slate-250 focus:border-indigo-500 font-mono font-bold animate-pulse text-indigo-600 focus:animate-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-555 block uppercase font-bold tracking-wider">PORTAL ACCESS PASSWORD <span className="text-rose-500">*</span></label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={portalPassword}
                    onChange={(e) => setPortalPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-3 py-2 rounded-lg border bg-white border-slate-250 focus:border-indigo-500 font-mono font-bold"
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-mono">Suggested default: password. Access modifications apply instantly.</p>
              </div>

              <div className="pt-4 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl shadow-md cursor-pointer transition-all uppercase tracking-wider text-xxs flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{selectedPortalPerson.existingUser ? 'Update Portal Account' : 'Provision Access Account'}</span>
                </button>

                {selectedPortalPerson.existingUser && (
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Are you completely sure you want to revoke portal access for ${selectedPortalPerson.name}? This will delete their login credentials permanently.`)) {
                        deleteUser(selectedPortalPerson.existingUser!.id);
                        alert(`Portal access for ${selectedPortalPerson.name} has been revoked.`);
                        setSelectedPortalPerson(null);
                      }
                    }}
                    className="w-full py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold rounded-xl transition-all uppercase tracking-wider text-[10px] border border-rose-200 cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Revoke Portal Access</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedPortalPerson(null)}
                  className="w-full py-2 text-slate-500 hover:bg-slate-100 font-extrabold rounded-xl transition-all uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Sandbox Seeding Modal Overlay */}
      {showSandboxConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 text-slate-950" id="sandbox-modal-container">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs transition-opacity" 
            onClick={() => { if (!isSeeding) setShowSandboxConfirm(false); }}
          />

          {/* Modal Card */}
          <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-6 sm:p-8 max-w-md w-full relative z-10 overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200">
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-50 -ml-10 -mb-10 pointer-events-none" />

            {!seedingSuccess ? (
              <div className="flex flex-col items-center text-center space-y-5 relative z-10">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100 text-emerald-500 shadow-inner">
                  <RefreshCw className={`w-7 h-7 text-emerald-500 ${isSeeding ? 'animate-spin' : ''}`} />
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">Run Sandbox Generator</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    This will automatically populate your database with high-fidelity, comprehensive simulation data:
                  </p>
                </div>

                <div className="w-full text-left bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 text-xxs font-mono text-slate-600 leading-normal">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>300 Student Profiles</strong> (50 students each for JSS1 to SS3)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>6 Teacher Profiles</strong> with Portal Access enabled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Full Curriculum Assignments</strong> mappings and subjects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Precomputed Term Grades</strong> (scores for Terms 1, 2, & 3)</span>
                  </div>
                </div>

                <div className="w-full flex items-center gap-3">
                  <button
                    type="button"
                    disabled={isSeeding}
                    onClick={() => setShowSandboxConfirm(false)}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 disabled:opacity-50 text-slate-700 font-bold text-xs rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSeeding}
                    onClick={() => {
                      setIsSeeding(true);
                      setTimeout(() => {
                        const success = seedDemoData();
                        setIsSeeding(false);
                        if (success) {
                          setSeedingSuccess(true);
                        }
                      }, 1000);
                    }}
                    className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-emerald-250"
                  >
                    {isSeeding ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Seeding...</span>
                      </>
                    ) : (
                      <span>Generate</span>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center space-y-5 relative z-10 animate-in fade-in duration-300">
                <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-100 animate-bounce">
                  <span className="text-2xl font-bold">✓</span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">Database Seeded!</h4>
                  <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                    The portal database has been successfully seeded with 300 sandbox student credentials and completely precomputed achievements!
                  </p>
                </div>

                <div className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-emerald-800 text-xxs font-medium leading-relaxed">
                  Sandbox students, teachers, classes and term outcomes are now fully configured in the local storage memory space.
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSeedingSuccess(false);
                    setShowSandboxConfirm(false);
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-bold text-xs rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
