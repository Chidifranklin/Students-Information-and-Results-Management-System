import React, { useState, useRef } from 'react';
import { useAppState } from '../context/StateContext';
import { 
  User, 
  BookOpen, 
  Calendar, 
  Award, 
  Printer, 
  Download, 
  CheckCircle, 
  AlertCircle, 
  Mail, 
  Phone, 
  MapPin, 
  FileText,
  Clock,
  Heart,
  ChevronDown
} from 'lucide-react';
import { Score, Attendance, Student, Class, TermResultSummary } from '../types';

interface StudentPanelProps {
  onLogout: () => void;
}

export const StudentPanel: React.FC<StudentPanelProps> = ({ onLogout }) => {
  const {
    currentUser,
    activeSchool,
    students,
    classes,
    subjects,
    scores,
    results,
    attendance
  } = useAppState();

  // Selected Student resolution
  const currentStudent = students.find(
    s => `${s.first_name.toLowerCase()}.${s.surname.toLowerCase()}` === currentUser?.username ||
         s.admission_no.toLowerCase() === currentUser?.username.toLowerCase()
  ) || students[0]; // fallback to first student for demo purposes

  const studentClass = classes.find(c => c.id === currentStudent?.class_id);

  // States
  const [activeTab, setActiveTab] = useState<'dashboard' | 'attendance' | 'results'>('dashboard');
  const [selectedTerm, setSelectedTerm] = useState<'First Term' | 'Second Term' | 'Third Term'>('Second Term');
  const [selectedSession, setSelectedSession] = useState('2025/2026');
  const [showReportCardPrint, setShowReportCardPrint] = useState(false);

  const reportCardRef = useRef<HTMLDivElement>(null);

  // Parse Student Scores for selection helper
  const myScores = scores.filter(
    s => s.student_id === currentStudent?.id && 
         s.term === selectedTerm && 
         s.session === selectedSession && 
         s.isApproved
  );

  // Parse Term results summary if generated
  const mySummary = results.find(
    r => r.student_id === currentStudent?.id && 
         r.term === selectedTerm && 
         r.session === selectedSession
  );

  // Parse Student Attendance logs
  const myAttendance = attendance.filter(
    a => a.student_id === currentStudent?.id && 
         a.term === selectedTerm && 
         a.session === selectedSession
  );

  const totalDays = myAttendance.length;
  const presentDays = myAttendance.filter(a => a.status === 'Present' || a.status === 'Late').length;
  const absentDays = myAttendance.filter(a => a.status === 'Absent').length;
  const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;

  // Print trigger
  const handlePrintReportCard = () => {
    window.print();
  };

  // Download results spreadsheet helper
  const handleDownloadCSVResults = () => {
    if (!currentStudent || myScores.length === 0) {
      alert("No results scores to download.");
      return;
    }
    
    // Header details
    const headers = [
      'SUBJECT COURSE',
      'CA1',
      'CA2',
      'ASSIGNMENT',
      'PROJECT',
      'EXAM SCORE',
      'TOTAL SCORE',
      'GRADE',
      'POSITION',
      'REMARK'
    ];
    
    const rows = myScores.map(sc => {
      const subj = subjects.find(s => s.id === sc.subject_id);
      return [
        `"${(subj?.subject_name || 'N/A').replace(/"/g, '""')}"`,
        sc.ca1,
        sc.ca2,
        sc.assignment,
        sc.project,
        sc.exam_score,
        sc.total_score,
        `"${sc.grade}"`,
        sc.position || 'N/A',
        `"${(sc.remark || '').replace(/"/g, '""')}"`
      ];
    });

    const metaInfo = [
      ['HORIZON INTERNATIONAL ACADEMY - ACADEMIC TRANSCRIPT REPORT', ''],
      ['Student Name', `"${currentStudent.first_name} ${currentStudent.surname}"`],
      ['Admission No', `"${currentStudent.admission_no}"`],
      ['Classroom', `"${studentClass?.class_name || 'N/A'}"`],
      ['Session', `"${selectedSession}"`],
      ['Term', `"${selectedTerm}"`],
      ['', ''],
      ['TERM PERFORMANCE SUMMARY', ''],
      ['Aggregate Score', mySummary ? mySummary.total_score : 'N/A'],
      ['Average Percentage', mySummary ? `${mySummary.average_score}%` : 'N/A'],
      ['Class Position', mySummary ? `Position ${mySummary.position} of ${mySummary.total_students}` : 'N/A'],
      ['Term Grade', mySummary ? mySummary.grade : 'N/A'],
      ['', ''],
      ['DETAILED SUBJECT SCORES', '']
    ];

    const csvRows = [
      ...metaInfo.map(line => line.join(",")),
      headers.join(","),
      ...rows.map(line => line.join(","))
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvRows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    const filename = `Result_Report_${currentStudent.first_name}_${currentStudent.surname}_${selectedTerm.replace(/\s+/g, '_')}_${selectedSession.replace(/\//g, '_')}.csv`;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-800 font-sans leading-relaxed" id="student-workspace">
      {/* Sidebar navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 print:hidden" id="student-sidebar">
        <div className="p-6 space-y-6">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-500 font-bold text-white flex items-center justify-center shadow-md">
              S
            </div>
            <div>
              <span className="block text-white font-bold leading-none tracking-tight">SIRMS Student</span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">ACADEMIC ROOM</span>
            </div>
          </div>

          <nav className="space-y-1.5" id="student-menu">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <User className="w-4 h-4" />
              <span>My Profile Card</span>
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'attendance' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <Calendar className="w-4 h-4" />
              <span>Attendance Rate</span>
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2.5 ${activeTab === 'results' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              <Award className="w-4 h-4" />
              <span>Report & Grades</span>
            </button>
          </nav>
        </div>

        {/* Profile controls */}
        <div className="p-6 border-t border-slate-800 space-y-4">
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-slate-200 line-clamp-1">
              {currentStudent?.surname}, {currentStudent?.first_name}
            </span>
            <span className="block text-[10px] text-slate-500">
              Admission: {currentStudent?.admission_no}
            </span>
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
      <main className="flex-grow overflow-y-auto p-8 print:p-0 print:bg-white print:text-black" id="student-main-scroll">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200 print:hidden" id="student-header-line">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {activeTab === 'dashboard' && 'Student Profile Portfolio'}
              {activeTab === 'attendance' && 'Academic Lecture Attendance'}
              {activeTab === 'results' && 'Academic Progress Sheets & Reports'}
            </h2>
            <p className="text-xs text-slate-500 font-medium font-sans">
              Welcome back to {activeSchool.name} Portal Hub.
            </p>
          </div>
          <div className="text-right font-mono text-[11px] text-slate-500 font-bold">
            <span>Admission No: {currentStudent?.admission_no}</span>
          </div>
        </header>

        {/* Tab 1: Profile card dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 print:hidden" id="student-dashboard-tab">
            {/* Top row widget */}
            <div className="bg-gradient-to-r from-indigo-950 to-slate-900 text-white p-8 rounded-3xl shadow-md relative overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white/10 border-2 border-indigo-400 p-1 shrink-0 shadow-lg">
                  <img 
                    src={currentStudent?.passport_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150&h=150'} 
                    alt="My Avatar" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-extrabold tracking-widest uppercase bg-indigo-500/25 border border-indigo-400/30 text-indigo-300">
                    {studentClass?.class_name || 'Classroom placement'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {currentStudent?.surname}, {currentStudent?.first_name} {currentStudent?.middle_name || ''}
                  </h3>
                  <p className="text-xs text-slate-300">
                    Academic Year Session: {currentStudent?.current_session} • Admission Date: {currentStudent?.admission_date}
                  </p>
                </div>
              </div>
            </div>

            {/* Split layout: Demographics & Parent contact info */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Demographics */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono">Personal Bio Directory Data</h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs">
                  <div className="p-3 bg-slate-50 border rounded-xl space-y-1">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">GENDER IDENTITY</span>
                    <span className="font-bold block text-slate-800 text-sm">{currentStudent?.gender}</span>
                  </div>
                  <div className="p-3 bg-slate-50 border rounded-xl space-y-1">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">DATE OF BIRTH</span>
                    <span className="font-bold block text-slate-800 text-sm font-mono">{currentStudent?.dob}</span>
                  </div>
                  <div className="p-3 bg-slate-50 border rounded-xl space-y-1">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">STATE OF ORIGIN</span>
                    <span className="font-bold block text-slate-800 text-sm">{currentStudent?.state_of_origin}</span>
                  </div>
                  <div className="p-3 bg-slate-50 border rounded-xl space-y-1">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">NATIONALITY</span>
                    <span className="font-bold block text-slate-800 text-sm">{currentStudent?.nationality}</span>
                  </div>
                  <div className="p-3 bg-slate-50 border rounded-xl space-y-1">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">RELIGION BELIEF</span>
                    <span className="font-bold block text-slate-800 text-sm">{currentStudent?.religion}</span>
                  </div>
                  <div className="p-3 bg-slate-50 border rounded-xl space-y-1">
                    <span className="text-slate-400 font-bold uppercase text-[9px]">BLOOD GROUP TAG</span>
                    <span className="font-bold block text-slate-800 text-sm font-mono uppercase">{currentStudent?.blood_group}</span>
                  </div>
                </div>
              </div>

              {/* Parents Contacts info */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono">Registry Guardian linkages</h4>
                <div className="space-y-4 text-xs">
                  <div className="flex items-start space-x-3.5 p-3.5 border border-slate-100 rounded-2xl bg-slate-50">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">PARENT/GUARDIAN NAME</span>
                      <span className="font-bold text-slate-900 text-sm block mt-0.5">{currentStudent?.parent_name}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 p-3.5 border border-slate-100 rounded-2xl bg-slate-50">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">PRIMARY PHONE DESK</span>
                      <span className="font-bold text-slate-900 text-sm block mt-0.5 font-mono">{currentStudent?.parent_phone}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 p-3.5 border border-slate-100 rounded-2xl bg-slate-50">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">CONTACT EMAIL DESK</span>
                      <span className="font-bold text-slate-900 text-sm block mt-0.5 font-sans">{currentStudent?.parent_email}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 p-3.5 border border-slate-100 rounded-2xl bg-slate-50">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">RESIDENTIAL HOME ROAD</span>
                      <span className="font-semibold text-slate-700 text-xs block mt-0.5 leading-relaxed">{currentStudent?.home_address}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Attendance rate */}
        {activeTab === 'attendance' && (
          <div className="space-y-6 print:hidden" id="student-attendance-tab">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Present days */}
              <div className="bg-white border rounded-2xl p-6 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest font-mono">Present Days</span>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{presentDays} Days</p>
                </div>
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl font-bold">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>

              {/* Absent days */}
              <div className="bg-white border rounded-2xl p-6 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest font-mono">Absent Days</span>
                  <p className="text-3xl font-extrabold text-slate-900 mt-1">{absentDays} Days</p>
                </div>
                <div className="p-3 bg-rose-50 text-rose-600 rounded-xl font-bold">
                  <AlertCircle className="w-6 h-6" />
                </div>
              </div>

              {/* Attendance rate percent */}
              <div className="bg-white border rounded-2xl p-6 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[10px] tracking-widest font-mono">Attendance Ratio</span>
                  <p className="text-3xl font-extrabold text-indigo-600 mt-1">{attendanceRate}%</p>
                </div>
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl font-bold">
                  {attendanceRate >= 80 ? 'EXCELLENT' : 'CRITICAL'}
                </div>
              </div>
            </div>

            {/* List attendance logs */}
            <div className="bg-white border rounded-2xl p-6 shadow-xs space-y-4">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest font-mono">Lately Logged Class Lectures Attendance</h4>
              {myAttendance.length > 0 ? (
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b text-slate-400 font-mono">
                        <th className="py-2 px-2">LOG DATE</th>
                        <th className="py-2 px-2">ACADEMIC TERM</th>
                        <th className="py-2 px-2">SESSION SCHEDULE</th>
                        <th className="py-2 px-2 text-center">ATTENDANCE STANDING</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {myAttendance.map(a => (
                        <tr key={a.id} className="hover:bg-slate-50">
                          <td className="py-2 px-2 font-mono font-bold">{a.date}</td>
                          <td className="py-2 px-2 font-medium">{a.term}</td>
                          <td className="py-2 px-2 font-mono">{a.session}</td>
                          <td className="py-2 px-2 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-xxs font-extrabold ${a.status === 'Present' ? 'bg-emerald-50 text-emerald-700' : a.status === 'Absent' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'}`}>
                              {a.status.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-mono text-center py-6">No lecture logs found matching current term filter schedules.</p>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Graded results and Printable Report Card */}
        {activeTab === 'results' && (
          <div className="space-y-6" id="student-results-view">
            {/* Control line */}
            <div className="bg-white border rounded-2xl p-6 shadow-xs flex flex-wrap items-end justify-between gap-6 print:hidden">
              <div className="flex flex-wrap items-center gap-6 text-xs">
                <div className="space-y-1.5">
                  <label className="text-slate-650 font-bold block">Yearly Session</label>
                  <select value={selectedSession} onChange={(e) => setSelectedSession(e.target.value)} className="px-3 py-2 rounded-lg border bg-slate-50 font-medium select-none">
                    <option value="2025/2026">2025/2026</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-650 font-bold block">Academic Term</label>
                  <select value={selectedTerm} onChange={(e) => setSelectedTerm(e.target.value as any)} className="px-3 py-2 rounded-lg border bg-slate-50 font-bold">
                    <option value="First Term">First Term</option>
                    <option value="Second Term">Second Term</option>
                    <option value="Third Term">Third Term</option>
                  </select>
                </div>
              </div>

              {/* View/Print actions */}
              {myScores.length > 0 ? (
                <div className="flex gap-3 whitespace-nowrap">
                  <button
                    onClick={handleDownloadCSVResults}
                    className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-lg text-xs tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm hover:bg-emerald-700 cursor-pointer transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Spreadsheet</span>
                  </button>
                  <button
                    onClick={() => setShowReportCardPrint(true)}
                    className="px-4 py-2 bg-slate-900 text-white font-bold rounded-lg text-xs tracking-wider uppercase inline-flex items-center gap-1.5 shadow-sm hover:bg-slate-800"
                  >
                    <Printer className="w-4 h-4" />
                    <span>View Official Report Card</span>
                  </button>
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-mono font-medium leading-loose">Scores are locked or pending administrator validation for this term.</p>
              )}
            </div>

            {/* Scores summary table card */}
            {myScores.length > 0 ? (
              <div className="bg-white border rounded-2xl p-6 shadow-xs space-y-6 print:hidden">
                {/* Visual average chart mock using simple SVG */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest font-mono">Subject totals visual graph</h4>
                  <div className="h-40 flex items-end gap-3 border-b pb-1 pt-6 px-4">
                    {myScores.map(sc => {
                      const subj = subjects.find(s => s.id === sc.subject_id);
                      const heightPercent = `${sc.total_score}%`;
                      return (
                        <div key={sc.id} className="flex-grow flex flex-col items-center group relative h-full justify-end">
                          {/* Tooltip */}
                          <span className="absolute -top-4 bg-slate-900 text-white text-[9px] font-mono px-1 py-0.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                            {sc.total_score}%
                          </span>
                          <div 
                            style={{ height: heightPercent }} 
                            className="bg-indigo-500 hover:bg-indigo-600 rounded-t-sm w-full transition-all duration-300 shadow-2xs" 
                          />
                          <span className="text-[10px] text-slate-500 font-mono mt-1 font-bold line-clamp-1 text-center w-full block">
                            {subj?.subject_name.substring(0,6)}..
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Grid */}
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left font-sans">
                    <thead>
                      <tr className="border-b text-slate-500 font-mono bg-slate-50">
                        <th className="py-2.5 px-3">SUBJECT COURSES</th>
                        <th className="py-2.5 px-3 text-center">CA1</th>
                        <th className="py-2.5 px-3 text-center">CA2</th>
                        <th className="py-2.5 px-3 text-center">ASSIGNMENT</th>
                        <th className="py-2.5 px-3 text-center">PROJECT</th>
                        <th className="py-2.5 px-3 text-center">EXAM</th>
                        <th className="py-2.5 px-3 text-center">TOTAL SC</th>
                        <th className="py-2.5 px-3 text-center">GRADE</th>
                        <th className="py-2.5 px-3 text-center">STAND POSITION</th>
                        <th className="py-2.5 px-3 text-center">REMARK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {myScores.map(sc => {
                        const subj = subjects.find(s => s.id === sc.subject_id);
                        return (
                          <tr key={sc.id} className="hover:bg-slate-50">
                            <td className="py-3 px-3 font-bold text-slate-800">{subj?.subject_name || 'N/A'}</td>
                            <td className="py-3 px-3 text-center font-mono">{sc.ca1}</td>
                            <td className="py-3 px-3 text-center font-mono">{sc.ca2}</td>
                            <td className="py-3 px-3 text-center font-mono">{sc.assignment}</td>
                            <td className="py-3 px-3 text-center font-mono">{sc.project}</td>
                            <td className="py-3 px-3 text-center font-mono">{sc.exam_score}</td>
                            <td className="py-3 px-3 text-center font-mono font-extrabold text-indigo-700 bg-indigo-50/20">{sc.total_score}</td>
                            <td className="py-3 px-3 text-center font-bold">
                              <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-sm border font-mono">{sc.grade}</span>
                            </td>
                            <td className="py-3 px-3 text-center font-mono font-bold">
                              Rank {sc.position || 'N/A'}
                            </td>
                            <td className="py-3 px-3 text-center font-medium italic text-slate-650">{sc.remark}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Summarized average panel */}
                {mySummary && (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 rounded-2xl p-4 text-xs font-sans border border-slate-250">
                    <div>
                      <span className="text-slate-400 font-bold block uppercase text-[9px] font-mono">AGGREGATE SCORE</span>
                      <span className="font-bold text-slate-900 text-sm mt-0.5 block font-mono">{mySummary.total_score} marks</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block uppercase text-[9px] font-mono">AVERAGE RATIO</span>
                      <span className="font-bold text-indigo-600 text-sm mt-0.5 block font-mono">{mySummary.average_score}%</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block uppercase text-[9px] font-mono">CLASS RANK STAND</span>
                      <span className="font-bold text-slate-900 text-sm mt-0.5 block font-mono">Position {mySummary.position} of {mySummary.total_students}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block uppercase text-[9px] font-mono">TERM GRADE</span>
                      <span className="font-bold text-slate-900 text-sm mt-0.5 block font-mono">{mySummary.grade} - APPRECIABLE</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-10 text-center text-slate-400 font-mono bg-white border border-dashed rounded-2xl text-xs print:hidden">
                There are no approved score Standing cards available yet for the {selectedTerm} of session {selectedSession}. Select alternate schedules.
              </div>
            )}
          </div>
        )}

        {/* MODAL PRINT DIALOG FOR THE OFFICIAL REPORT CARD */}
        {showReportCardPrint && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 overflow-y-auto p-4 sm:p-10 flex flex-col justify-start items-center print:static print:p-0 print:bg-white" id="report-modal">
            {/* Header controls bar */}
            <div className="max-w-4xl w-full bg-slate-800 text-white p-4 rounded-t-3xl flex justify-between items-center print:hidden">
              <span className="text-xs font-bold font-mono text-slate-300">PREVIEW OFFICIAL STUDENT REPORT CARD</span>
              <div className="flex gap-2">
                <button
                  onClick={handleDownloadCSVResults}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs uppercase cursor-pointer inline-flex items-center gap-1.5 transition-colors"
                  title="Download results as interactive Excel CSV spreadsheet"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Excel CSV</span>
                </button>
                <button
                  onClick={handlePrintReportCard}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs uppercase cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Download / Print PDF</span>
                </button>
                <button
                  onClick={() => setShowReportCardPrint(false)}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-lg text-xs uppercase"
                >
                  Close Screen
                </button>
              </div>
            </div>

            {/* Printable Frame wrapper */}
            <div 
              ref={reportCardRef} 
              className="max-w-4xl w-full bg-white text-black p-10 sm:p-12 border rounded-b-3xl space-y-8 shadow-2xl print:shadow-none print:border-none print:p-0 print:rounded-none" 
              id="report-card-pdf-sheet"
            >
              {/* Report Corporate Header */}
              <div className="flex items-center justify-between border-b-2 border-indigo-900 pb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-50 border rounded-xl overflow-hidden font-bold flex items-center justify-center text-indigo-700">
                    {activeSchool.logoUrl ? (
                      <img src={activeSchool.logoUrl} alt="Logo" referrerPolicy="no-referrer" className="w-[100%] h-[100%] object-cover" />
                    ) : (
                      <BookOpen className="w-8 h-8" />
                    )}
                  </div>
                  <div>
                    <h1 className="text-2xl font-extrabold text-indigo-950 uppercase tracking-tight">{activeSchool.name}</h1>
                    <p className="text-xs text-indigo-700 font-mono font-bold leading-tight">{activeSchool.motto}</p>
                    <p className="text-[10px] text-slate-500 font-sans mt-0.5">{activeSchool.address}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <span className="block px-3 py-1 bg-indigo-950 text-white text-[10px] font-extrabold tracking-widest rounded-md uppercase">
                    OFFICIAL ACADEMIC TRANSCRIPT
                  </span>
                  <p className="text-[11px] text-slate-600 font-bold">{selectedTerm.toUpperCase()} • SESSION {selectedSession}</p>
                </div>
              </div>

              {/* Bio Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-[11px] border-b pb-6">
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">STUDENT SURNAME</span>
                  <span className="font-extrabold text-slate-900 text-[12px] block mt-0.5">{currentStudent?.surname.toUpperCase()}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">FIRST & MIDDLE NAME</span>
                  <span className="font-extrabold text-slate-900 text-[12px] block mt-0.5">{currentStudent?.first_name.toUpperCase()} {currentStudent?.middle_name?.toUpperCase() || ''}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">REGISTRATION NO</span>
                  <span className="font-mono font-extrabold text-indigo-900 text-[12px] block mt-0.5">{currentStudent?.admission_no}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">CLASS / GRADE</span>
                  <span className="font-extrabold text-slate-900 text-[12px] block mt-0.5">{studentClass?.class_name.toUpperCase()}</span>
                </div>

                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">GENDER</span>
                  <span className="font-bold text-slate-800 block mt-0.5">{currentStudent?.gender || 'Male'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">PARENT NAME</span>
                  <span className="font-bold text-slate-800 block mt-0.5">{currentStudent?.parent_name}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">ATTENDANCE RATING</span>
                  <span className="font-mono font-bold text-slate-800 block mt-0.5">{attendanceRate}% ({presentDays}/{totalDays} log days)</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase tracking-wider block">ACADEMIC STATUS</span>
                  <span className="font-bold text-slate-800 block mt-0.5">{currentStudent?.status.toUpperCase()}</span>
                </div>
              </div>

              {/* Subject scores table */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-indigo-950 uppercase tracking-widest font-mono border-b pb-1">Academic performance standing</h3>
                <table className="w-full text-left text-[11px] border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-300 text-slate-500 bg-slate-50 font-mono">
                      <th className="py-2 px-3">SUBJECT COURSES</th>
                      <th className="py-2 px-3 text-center">CA1</th>
                      <th className="py-2 px-3 text-center">CA2</th>
                      <th className="py-2 px-3 text-center">ASSIGNMENT</th>
                      <th className="py-2 px-3 text-center">PROJECT</th>
                      <th className="py-2 px-3 text-center">EXAM SCORE</th>
                      <th className="py-2 px-3 text-center bg-indigo-50 text-indigo-900 font-bold">TOTAL SC</th>
                      <th className="py-2 px-3 text-center">GRADE</th>
                      <th className="py-2 px-3 text-center">POSITION</th>
                      <th className="py-2 px-3 text-center">INSTRUCTOR REMARK</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {myScores.map(sc => {
                      const subj = subjects.find(s => s.id === sc.subject_id);
                      return (
                        <tr key={sc.id} className="hover:bg-slate-50">
                          <td className="py-2 px-3 font-bold text-slate-850">{subj?.subject_name}</td>
                          <td className="py-2 px-3 text-center font-mono">{sc.ca1}</td>
                          <td className="py-2 px-3 text-center font-mono">{sc.ca2}</td>
                          <td className="py-2 px-3 text-center font-mono">{sc.assignment}</td>
                          <td className="py-2 px-3 text-center font-mono">{sc.project}</td>
                          <td className="py-2 px-3 text-center font-mono font-bold">{sc.exam_score}</td>
                          <td className="py-2 px-3 text-center font-mono font-extrabold text-indigo-950 bg-indigo-50/40 text-xs">{sc.total_score}</td>
                          <td className="py-2 px-3 text-center font-bold">
                            <span className="font-mono font-extrabold px-1.5 py-0.5 bg-slate-100 border text-slate-850 text-[10px] rounded-sm">{sc.grade}</span>
                          </td>
                          <td className="py-2 px-3 text-center font-mono font-bold text-indigo-900">Rank {sc.position || '1'}</td>
                          <td className="py-2 px-3 text-center font-medium italic text-slate-600">{sc.remark}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Bottom statistics and remarks comments panels */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] pt-4">
                {/* General weights summaries */}
                <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-3">
                  <h4 className="font-bold text-indigo-950 uppercase tracking-widest font-mono">Academic aggregates standing</h4>
                  {mySummary ? (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 font-mono">
                      <div>
                        <span className="text-slate-400 font-bold block text-[9px] uppercase">AGGREGATE STAND</span>
                        <span className="font-bold text-slate-800 text-sm">{mySummary.total_score} marks</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-bold block text-[9px] uppercase">AVERAGE RATING</span>
                        <span className="font-extrabold text-indigo-650 text-sm">{mySummary.average_score}%</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-bold block text-[9px] uppercase">CLASS POSITION STAND</span>
                        <span className="font-bold text-slate-800">Position {mySummary.position} of {mySummary.total_students}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-bold block text-[9px] uppercase">NEXT TERM RESUME</span>
                        <span className="font-bold text-slate-800 font-sans">{mySummary.resumption_date || '2026-09-14'}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-slate-450 italic">Aggregates has not been processed class-wide yet. Admin approvals required.</p>
                  )}
                </div>

                {/* Corporate comments */}
                <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50 space-y-3 text-[11px]">
                  <h4 className="font-bold text-indigo-950 uppercase tracking-widest font-mono">Advisory Remarks Summary</h4>
                  <div className="space-y-2.5 leading-snug">
                    <div>
                      <span className="text-slate-400 font-bold block text-[9px] uppercase">CLASS TEACHER COMMENT</span>
                      <span className="italic block mt-0.5 text-slate-700">"{mySummary?.teacher_comment || 'Satisfactory academic progress shown. Ready for higher secondary levels.'}"</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block text-[9px] uppercase">PRINCIPAL COMMENT</span>
                      <span className="italic block mt-0.5 text-slate-750">"{mySummary?.principal_comment || 'A deserving performance. Excellent potential shown.'}"</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Signatures and security Stamp */}
              <div className="flex justify-between items-end pt-12 border-t text-[11px] gap-8">
                <div className="text-center w-1/3">
                  <div className="h-10 border-b border-dashed border-slate-355 flex items-center justify-center italic text-slate-400 text-xxs font-mono">
                    HIA SEAL VALIDATED ONLINE
                  </div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold mt-2">Registrar Stamp / Date</span>
                </div>

                <div className="text-center w-1/3">
                  <div className="h-10 flex items-center justify-center font-mono text-[10px] text-slate-400 border-b border-dashed">
                    Digital Signature Verified
                  </div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold mt-2">Class Teacher Signature</span>
                </div>

                <div className="text-center w-1/3">
                  <div className="h-10 flex items-center justify-center font-serif text-[12px] text-slate-700 border-b border-dashed italic">
                    Michael Adebayo
                  </div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold mt-2">Principal Signature</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
