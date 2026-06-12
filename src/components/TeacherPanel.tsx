import React, { useState } from 'react';
import { useAppState } from '../context/StateContext';
import { 
  Calendar, 
  BookOpen, 
  CheckCircle, 
  Users, 
  Clock, 
  FileSpreadsheet, 
  Edit3, 
  Check, 
  AlertTriangle,
  Eye,
  LogOut,
  Sliders,
  ChevronDown,
  X
} from 'lucide-react';
import { Student, Class, Subject, Score, AttendanceStatus } from '../types';

interface TeacherPanelProps {
  onLogout: () => void;
}

export const TeacherPanel: React.FC<TeacherPanelProps> = ({ onLogout }) => {
  const {
    currentUser,
    activeSchool,
    teachers,
    students,
    classes,
    subjects,
    classSubjectTeachers,
    scores,
    assessmentConfig,
    takeAttendance,
    saveScores,
    submitScores,
    attendance
  } = useAppState();

  const currentTeacher = teachers.find(t => t.userId === currentUser?.id);

  // Active Task
  const [activeTab, setActiveTab] = useState<'classes' | 'attendance' | 'score-entry'>('classes');

  // Attendance Setup State
  const [attendanceClass, setAttendanceClass] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceTerm, setAttendanceTerm] = useState<'First Term' | 'Second Term' | 'Third Term'>('Second Term');
  const [attendanceSession, setAttendanceSession] = useState('2025/2026');
  const [attendanceRoster, setAttendanceRoster] = useState<{ student_id: string; status: AttendanceStatus }[]>([]);
  const [attendanceLogSuccess, setAttendanceLogSuccess] = useState(false);

  // Score Entry setup
  const [scoreClass, setScoreClass] = useState('');
  const [scoreSubject, setScoreSubject] = useState('');
  const [scoreTerm, setScoreTerm] = useState<'First Term' | 'Second Term' | 'Third Term'>('Second Term');
  const [scoreSession, setScoreSession] = useState('2025/2026');
  const [scoreSheets, setScoreSheets] = useState<{
    student_id: string;
    ca1: number;
    ca2: number;
    assignment: number;
    project: number;
    exam_score: number;
  }[]>([]);
  const [scoreSuccessMsg, setScoreSuccessMsg] = useState('');

  // Active profile viewer state
  const [activeProfileStudent, setActiveProfileStudent] = useState<Student | null>(null);

  // My assigned combinations
  const myAssignedRelationships = classSubjectTeachers.filter(
    rel => rel.teacher_id === currentTeacher?.id
  );

  // Resolved classrooms I teach
  const myClasses = classes.filter(c => 
    myAssignedRelationships.some(rel => rel.class_id === c.id) || c.class_teacher_id === currentTeacher?.id
  );

  // Resolved subjects I teach
  const mySubjects = subjects.filter(s => 
    myAssignedRelationships.some(rel => rel.subject_id === s.id)
  );

  // Trigger load student list for Attendance
  const handleLoadAttendanceRoster = () => {
    if (!attendanceClass) return;
    const classStudents = students.filter(s => s.class_id === attendanceClass && s.status === 'Active');
    
    // Check if attendance already exists for this date, class, term, session
    const existingDateRecs = attendance.filter(
      a => a.date === attendanceDate && classStudents.map(cs => cs.id).includes(a.student_id)
    );

    const initialRoster = classStudents.map(s => {
      const existing = existingDateRecs.find(e => e.student_id === s.id);
      return {
        student_id: s.id,
        status: (existing?.status || 'Present') as AttendanceStatus
      };
    });

    setAttendanceRoster(initialRoster);
    setAttendanceLogSuccess(false);
  };

  // Mark all roster pupils as present
  const markAllPresent = () => {
    setAttendanceRoster(prev => prev.map(r => ({ ...r, status: 'Present' })));
  };

  // Save Attendance roster
  const handleSaveAttendance = () => {
    if (attendanceRoster.length === 0) return;
    takeAttendance(attendanceRoster, attendanceDate, attendanceTerm, attendanceSession);
    setAttendanceLogSuccess(true);
    setTimeout(() => setAttendanceLogSuccess(false), 5000);
  };

  // Load Score Spreadsheet elements
  const handleLoadScoreSheets = () => {
    if (!scoreClass || !scoreSubject) return;
    const classStudents = students.filter(s => s.class_id === scoreClass && s.status === 'Active');
    
    // Check if scores already exist in master array
    const sheets = classStudents.map(s => {
      const match = scores.find(
        sc => sc.student_id === s.id && 
              sc.subject_id === scoreSubject && 
              sc.term === scoreTerm && 
              sc.session === scoreSession
      );
      return {
        student_id: s.id,
        ca1: match ? match.ca1 : 0,
        ca2: match ? match.ca2 : 0,
        assignment: match ? match.assignment : 0,
        project: match ? match.project : 0,
        exam_score: match ? match.exam_score : 0,
        isApproved: match ? match.isApproved : false,
        isSubmitted: match ? match.isSubmitted : false
      };
    });

    setScoreSheets(sheets);
    setScoreSuccessMsg('');
  };

  // Dynamic input validation & spreadsheet totals calculator on keypress
  const handleScoreCellChange = (
    studentId: string, 
    field: 'ca1' | 'ca2' | 'assignment' | 'project' | 'exam_score', 
    val: string
  ) => {
    const numeric = val === '' ? 0 : Number(val);
    
    // Limit thresholds verification
    let max = 0;
    if (field === 'ca1') max = assessmentConfig.ca1Max;
    if (field === 'ca2') max = assessmentConfig.ca2Max;
    if (field === 'assignment') max = assessmentConfig.assignmentMax;
    if (field === 'project') max = assessmentConfig.projectMax;
    if (field === 'exam_score') max = assessmentConfig.examMax;

    if (numeric > max) {
      alert(`Invalid Point input. Max allowed points for ${field.toUpperCase()} is: ${max} marks.`);
      return;
    }

    setScoreSheets(prev => prev.map(s => {
      if (s.student_id === studentId) {
        return {
          ...s,
          [field]: numeric
        };
      }
      return s;
    }));
  };

  // Submit/Save Scores drafts action
  const handleCommitScores = (isSubmitWorkflow: boolean) => {
    if (scoreSheets.length === 0) return;

    const formattedPayload = scoreSheets.map(s => ({
      student_id: s.student_id,
      subject_id: scoreSubject,
      term: scoreTerm,
      session: scoreSession,
      ca1: s.ca1,
      ca2: s.ca2,
      assignment: s.assignment,
      project: s.project,
      exam_score: s.exam_score,
      isSubmitted: isSubmitWorkflow
    }));

    saveScores(formattedPayload);

    if (isSubmitWorkflow) {
      setScoreSuccessMsg('Scores locked and successfully submitted to school administration portal for audits.');
      // Refetch rosters states
      setTimeout(() => handleLoadScoreSheets(), 200);
    } else {
      setScoreSuccessMsg('Scores drafts successfully cached locally in active databases.');
    }
    
    setTimeout(() => setScoreSuccessMsg(''), 5000);
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-800 font-sans" id="teacher-workspace">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0" id="teacher-sidebar">
        <div className="p-6 space-y-6">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 font-bold text-white flex items-center justify-center shadow-md">
              T
            </div>
            <div>
              <span className="block text-white font-bold leading-none tracking-tight">SIRMS Teacher</span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">CLASSES MASTER</span>
            </div>
          </div>

          <nav className="space-y-1.5" id="teacher-menu">
            <button
              onClick={() => setActiveTab('classes')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'classes' ? 'bg-emerald-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Assigned Courses</span>
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'attendance' ? 'bg-emerald-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <Calendar className="w-4 h-4" />
              <span>Take Attendance</span>
            </button>
            <button
              onClick={() => setActiveTab('score-entry')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'score-entry' ? 'bg-emerald-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Score Assessment Entry</span>
            </button>
          </nav>
        </div>

        {/* Profile controls */}
        <div className="p-6 border-t border-slate-800 space-y-4">
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-slate-200 line-clamp-1">{currentTeacher?.name}</span>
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
      <main className="flex-grow overflow-y-auto p-8" id="teacher-main-scroll">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200" id="teacher-header-line">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {activeTab === 'classes' && `Welcome, ${currentTeacher?.name || 'Educator'}`}
              {activeTab === 'attendance' && 'Daily Attendance Roster Log'}
              {activeTab === 'score-entry' && 'Assessment Continuous Grading Sheet'}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Academic Term: Second Term • Active Session: 2025/2026
            </p>
          </div>
          <div className="text-right font-mono text-[11px] text-slate-500">
            <span>Staff File: {currentTeacher?.staff_no || 'HIA/T/001'}</span>
          </div>
        </header>

        {/* Tab 1: Classes & Subjects overview */}
        {activeTab === 'classes' && (
          <div className="space-y-8" id="teacher-classes-dashboard">
            <div className="bg-indigo-900 text-white p-6 rounded-2xl flex flex-col md:flex-row items-center md:items-start justify-between shadow-xs">
              <div className="space-y-1 text-center md:text-left">
                <span className="text-indigo-300 font-bold text-xxs block uppercase tracking-wider font-mono">STAFF ADVISOR DISCIPLINE</span>
                <h3 className="text-xl font-bold">{currentTeacher?.specialization || 'Academic Instructor Teaching Office'}</h3>
                <p className="text-xs text-slate-200 leading-relaxed md:max-w-xl">
                  Welcome to your dashboard. From here, you can direct daily student attendance catalogs, enter midterm tests drafts, or final exam numbers for classes you coordinate.
                </p>
              </div>
            </div>

            {/* Structured assigned columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Classes taught columns */}
              <div className="bg-white border rounded-2xl p-6 space-y-4">
                <h4 className="text-md font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                  <Users className="text-emerald-600 w-5 h-5" />
                  <span>My Allocated Class Grade structures</span>
                </h4>
                <div className="space-y-3.5">
                  {myClasses.length > 0 ? (
                    myClasses.map(cls => {
                      const count = students.filter(s => s.class_id === cls.id && s.status === 'Active').length;
                      return (
                        <div key={cls.id} className="p-4 border rounded-xl hover:border-emerald-500 transition-colors bg-slate-50 flex justify-between items-center">
                          <div>
                            <span className="font-bold text-slate-900 text-sm block">{cls.class_name}</span>
                            <span className="text-slate-550 text-xs">Active Class enrollment roster: {count} Pupils</span>
                          </div>
                          <button
                            onClick={() => { setAttendanceClass(cls.id); handleLoadAttendanceRoster(); setActiveTab('attendance'); }}
                            className="p-1.5 px-3 bg-white hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 text-xs border rounded-lg font-bold"
                          >
                            Mark Attendance
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-xs text-slate-400 font-mono">No explicitly led class grades configured currently.</p>
                  )}
                </div>
              </div>

              {/* Subjects taught columns */}
              <div className="bg-white border rounded-2xl p-6 space-y-4">
                <h4 className="text-md font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
                  <BookOpen className="text-emerald-600 w-5 h-5" />
                  <span>My Course Subjects roster directories</span>
                </h4>
                <div className="space-y-3.5">
                  {myAssignedRelationships.length > 0 ? (
                    myAssignedRelationships.map(rel => {
                      const subj = subjects.find(s => s.id === rel.subject_id);
                      const cls = classes.find(c => c.id === rel.class_id);
                      return (
                        <div key={rel.id} className="p-4 border rounded-xl hover:border-emerald-500 transition-colors bg-slate-50 flex justify-between items-center">
                          <div>
                            <span className="font-bold text-slate-900 text-sm block">{subj?.subject_name}</span>
                            <span className="text-slate-550 text-xs">Assigned class grade: {cls?.class_name || 'N/A'} • Code: {subj?.code}</span>
                          </div>
                          <button
                            onClick={() => { setScoreClass(rel.class_id); setScoreSubject(rel.subject_id); handleLoadScoreSheets(); setActiveTab('score-entry'); }}
                            className="p-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs rounded-lg font-bold"
                          >
                            Enter Scores
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-xs text-slate-400 font-mono">No course teaching allocations structured to staff employee number.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Take Attendance */}
        {activeTab === 'attendance' && (
          <div className="space-y-6" id="teacher-attendance-view">
            {/* Control Bar */}
            <div className="bg-white border rounded-2xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
              <div className="space-y-1.5 text-xs">
                <label className="text-slate-600 font-bold block">Classroom selection</label>
                <select
                  value={attendanceClass}
                  onChange={(e) => setAttendanceClass(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-bold"
                >
                  <option value="">Select class grade...</option>
                  {myClasses.map(c => <option key={c.id} value={c.id}>{c.class_name}</option>)}
                </select>
              </div>

              <div className="space-y-1.5 text-xs">
                <label className="text-slate-600 font-bold block">Log Date</label>
                <input
                  type="date"
                  value={attendanceDate}
                  onChange={(e) => setAttendanceDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-mono font-medium"
                />
              </div>

              <div className="space-y-1.5 text-xs">
                <label className="text-slate-600 font-bold block">Academic Term</label>
                <select value={attendanceTerm} onChange={(e) => setAttendanceTerm(e.target.value as any)} className="w-full px-3 py-2 rounded-lg border bg-slate-50">
                  <option value="First Term">First Term</option>
                  <option value="Second Term">Second Term</option>
                  <option value="Third Term">Third Term</option>
                </select>
              </div>

              <button
                onClick={handleLoadAttendanceRoster}
                disabled={!attendanceClass}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors h-fit leading-none"
              >
                Load Attendance sheet
              </button>
            </div>

            {attendanceLogSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span>Attendance records on date logged into master system tables. Overwrite triggers verified.</span>
              </div>
            )}

            {/* Roster entries */}
            {attendanceRoster.length > 0 && (
              <div className="bg-white border rounded-2xl overflow-hidden shadow-xs space-y-4 p-6">
                <div className="flex justify-between items-center -mx-6 -mt-6 bg-slate-50 p-4 border-b">
                  <h4 className="text-sm font-bold text-slate-900 uppercase font-mono tracking-wider">Attendance Class roster: Present days tracker</h4>
                  <button onClick={markAllPresent} className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg transition-all border border-emerald-200">
                    Mark All Present
                  </button>
                </div>

                <div className="overflow-x-auto text-xs pb-4">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b text-slate-500 font-mono">
                        <th className="py-2.5 px-4 col-span-2">STUDENT ADMISSION AND NAMES</th>
                        <th className="py-2.5 px-4 text-center">STATUS SPECIFIER</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {attendanceRoster.map((item) => {
                        const std = students.find(s => s.id === item.student_id);
                        return (
                          <tr key={item.student_id} className="hover:bg-slate-50">
                            <td className="py-3 px-4 font-mono font-bold text-slate-800 w-1/4">{std?.admission_no}</td>
                            <td className="py-3 px-4 font-semibold text-slate-700">
                              {std?.surname}, {std?.first_name} {std?.middle_name || ''}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center justify-center gap-3">
                                {(['Present', 'Absent', 'Late'] as const).map(option => (
                                  <button
                                    key={option}
                                    onClick={() => {
                                      setAttendanceRoster(prev => prev.map(r => r.student_id === item.student_id ? { ...r, status: option } : r));
                                    }}
                                    className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                                      item.status === option 
                                        ? option === 'Present' ? 'bg-emerald-600 text-white' 
                                          : option === 'Absent' ? 'bg-rose-600 text-white' 
                                          : 'bg-amber-500 text-slate-900'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                                  >
                                    {option}
                                  </button>
                                ))}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end pt-4 border-t whitespace-nowrap">
                  <button
                    onClick={handleSaveAttendance}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs uppercase tracking-widest shadow-sm"
                  >
                    Commit Daily Record Sheets
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Detailed Score Entry spreadsheets */}
        {activeTab === 'score-entry' && (
          <div className="space-y-6" id="teacher-scores-view">
            {/* Filter controls */}
            <div className="bg-white border rounded-2xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-5 gap-6 items-end">
              <div className="space-y-1.5 text-xs col-span-1">
                <label className="text-slate-600 font-bold block">Session Schedule</label>
                <input type="text" value={scoreSession} onChange={(e) => setScoreSession(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-medium" />
              </div>

              <div className="space-y-1.5 text-xs col-span-1">
                <label className="text-slate-600 font-bold block">Academic Term</label>
                <select value={scoreTerm} onChange={(e) => setScoreTerm(e.target.value as any)} className="w-full px-3 py-2 rounded-lg border bg-slate-50 font-bold">
                  <option value="First Term">First Term</option>
                  <option value="Second Term">Second Term</option>
                  <option value="Third Term">Third Term</option>
                </select>
              </div>

              <div className="space-y-1.5 text-xs col-span-1">
                <label className="text-slate-600 font-bold block">Select Classroom</label>
                <select value={scoreClass} onChange={(e) => setScoreClass(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-slate-50">
                  <option value="">Choose Class grade...</option>
                  {myClasses.map(c => <option key={c.id} value={c.id}>{c.class_name}</option>)}
                </select>
              </div>

              <div className="space-y-1.5 text-xs col-span-1">
                <label className="text-slate-600 font-bold block">Allocated Subjects</label>
                <select value={scoreSubject} onChange={(e) => setScoreSubject(e.target.value)} className="w-full px-3 py-2 rounded-lg border bg-slate-50">
                  <option value="">Choose Course...</option>
                  {mySubjects.map(s => <option key={s.id} value={s.id}>{s.subject_name}</option>)}
                </select>
              </div>

              <button
                onClick={handleLoadScoreSheets}
                disabled={!scoreClass || !scoreSubject}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors h-fit leading-none col-span-1"
              >
                Load Score Matrices
              </button>
            </div>

            {scoreSuccessMsg && (
              <div className="p-4 bg-emerald-50 border border-emerald-250 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <span>{scoreSuccessMsg}</span>
              </div>
            )}

            {/* Spreadsheet card body */}
            {scoreSheets.length > 0 && (
              <div className="bg-white border rounded-2xl overflow-hidden shadow-xs p-6 space-y-6">
                <div>
                  <h4 className="text-md font-bold text-slate-900 uppercase font-mono tracking-wider">Spreadsheet Assessment Grid: Grading System</h4>
                  <p className="text-slate-400 text-xxs mt-0.5 font-mono">
                    Criteria ceiling: CA1({assessmentConfig.ca1Max} marks) • CA2({assessmentConfig.ca2Max} marks) • ASSIGNMENT({assessmentConfig.assignmentMax} marks) • PROJECT({assessmentConfig.projectMax} marks) • EXAM({assessmentConfig.examMax} marks)
                  </p>
                </div>

                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b text-slate-500 font-mono bg-slate-50">
                        <th className="py-2.5 px-3">STUDENT DETAILS</th>
                        <th className="py-2.5 px-3 text-center">CA 1</th>
                        <th className="py-2.5 px-3 text-center">CA 2</th>
                        <th className="py-2.5 px-3 text-center">ASSIGNMENT</th>
                        <th className="py-2.5 px-3 text-center">PROJECT</th>
                        <th className="py-2.5 px-3 text-center">EXAM</th>
                        <th className="py-2.5 px-3 text-center">AGGREGAT TOTAL</th>
                        <th className="py-2.5 px-3 text-center">AUTO GRADE</th>
                        <th className="py-2.5 px-3 text-center">PROFILE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {scoreSheets.map((item) => {
                        const std = students.find(s => s.id === item.student_id);
                        
                        // Local auto calculation during editing
                        const total = Number(item.ca1) + Number(item.ca2) + Number(item.assignment) + Number(item.project) + Number(item.exam_score);
                        let grade = 'F';
                        if (total >= 70) grade = 'A';
                        else if (total >= 60) grade = 'B';
                        else if (total >= 50) grade = 'C';
                        else if (total >= 45) grade = 'D';
                        else if (total >= 40) grade = 'E';

                        const isDraftUneditable = (item as any).isApproved || (item as any).isSubmitted;

                        return (
                          <tr key={item.student_id} className="hover:bg-slate-50">
                            <td className="py-3 px-3 font-semibold text-slate-800">
                              <span className="block font-bold text-slate-900 text-[11px] font-mono leading-none">{std?.admission_no}</span>
                              <span className="block mt-0.5 text-slate-600">{std?.surname}, {std?.first_name}</span>
                            </td>

                            <td className="py-3 px-3">
                              <input
                                type="number"
                                min="0"
                                max={assessmentConfig.ca1Max}
                                disabled={isDraftUneditable}
                                value={item.ca1}
                                onChange={(e) => handleScoreCellChange(item.student_id, 'ca1', e.target.value)}
                                className="w-14 px-1.5 py-1 text-center bg-slate-50 border rounded-lg font-mono font-bold disabled:bg-slate-100 disabled:text-slate-400"
                              />
                            </td>

                            <td className="py-3 px-3">
                              <input
                                type="number"
                                min="0"
                                max={assessmentConfig.ca2Max}
                                disabled={isDraftUneditable}
                                value={item.ca2}
                                onChange={(e) => handleScoreCellChange(item.student_id, 'ca2', e.target.value)}
                                className="w-14 px-1.5 py-1 text-center bg-slate-50 border rounded-lg font-mono font-bold disabled:bg-slate-100 disabled:text-slate-400"
                              />
                            </td>

                            <td className="py-3 px-3">
                              <input
                                type="number"
                                min="0"
                                max={assessmentConfig.assignmentMax}
                                disabled={isDraftUneditable}
                                value={item.assignment}
                                onChange={(e) => handleScoreCellChange(item.student_id, 'assignment', e.target.value)}
                                className="w-14 px-1.5 py-1 text-center bg-slate-50 border rounded-lg font-mono font-bold disabled:bg-slate-100 disabled:text-slate-400"
                              />
                            </td>

                            <td className="py-3 px-3">
                              <input
                                type="number"
                                min="0"
                                max={assessmentConfig.projectMax}
                                disabled={isDraftUneditable}
                                value={item.project}
                                onChange={(e) => handleScoreCellChange(item.student_id, 'project', e.target.value)}
                                className="w-14 px-1.5 py-1 text-center bg-slate-50 border rounded-lg font-mono font-bold disabled:bg-slate-100 disabled:text-slate-400"
                              />
                            </td>

                            <td className="py-3 px-3">
                              <input
                                type="number"
                                min="0"
                                max={assessmentConfig.examMax}
                                disabled={isDraftUneditable}
                                value={item.exam_score}
                                onChange={(e) => handleScoreCellChange(item.student_id, 'exam_score', e.target.value)}
                                className="w-20 px-1.5 py-1 text-center bg-slate-50 border rounded-lg font-mono font-bold font-extrabold focus:ring-2 focus:ring-emerald-500 disabled:bg-slate-100 disabled:text-slate-400"
                              />
                            </td>

                            <td className="py-3 px-3 text-center font-mono font-extrabold text-indigo-700 bg-indigo-50/20 text-sm">
                              {total}
                            </td>

                            <td className="py-3 px-3 text-center font-bold">
                              <span className="font-bold px-2 py-0.5 rounded-sm bg-slate-100 border font-mono">{grade}</span>
                            </td>

                            <td className="py-3 px-3 text-center">
                              <button
                                onClick={() => setActiveProfileStudent(std || null)}
                                className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
                                title="Inspect Student card"
                              >
                                <Eye className="w-4 h-4 text-emerald-600" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Submissions Action Block */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 -mx-6 -mb-6 p-4 border-t">
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <p className="text-[10px] text-slate-500 leading-none">After hitting lock & submit, scores are frozen and direct admin approval workflows run.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleCommitScores(false)}
                      className="px-5 py-2.5 bg-slate-200 hover:bg-slate-350 text-slate-700 font-bold rounded-lg text-xs uppercase"
                    >
                      Save Draft Spreadsheet
                    </button>
                    <button
                      onClick={() => { if (confirm('Are you ready to submit this finished spreadsheet to administrators for audit approval?')) handleCommitScores(true); }}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs uppercase shadow-xs whitespace-nowrap"
                    >
                      Lock & Submit for Approvals
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MODAL STUDENT PROFILE VIEWER */}
        {activeProfileStudent && (
          <div className="fixed inset-0 z-50 bg-black/50 overflow-y-auto flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative space-y-6 animate-in zoom-in">
              <button onClick={() => setActiveProfileStudent(null)} className="absolute right-6 top-6 p-1.5 bg-slate-100 text-slate-500 rounded-full">
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 border-b pb-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-50 border shrink-0">
                  <img src={activeProfileStudent.passport_url || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150&h=150"} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{activeProfileStudent.surname}, {activeProfileStudent.first_name}</h3>
                  <p className="text-xs text-slate-500">Admission: {activeProfileStudent.admission_no} • Status: {activeProfileStudent.status}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-400 font-bold block uppercase text-[9px]">Contact Email</span>
                  <span className="font-bold block text-slate-800">{activeProfileStudent.parent_email || 'N/A'}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <span className="text-slate-400 font-bold block uppercase text-[9px]">Contact Parents Phone</span>
                  <span className="font-bold block text-slate-800 font-mono">{activeProfileStudent.parent_phone}</span>
                </div>
              </div>
              
              <button onClick={() => setActiveProfileStudent(null)} className="w-full py-2 bg-slate-900 text-white font-bold rounded-lg text-xs uppercase uppercase">
                Close Viewer
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
