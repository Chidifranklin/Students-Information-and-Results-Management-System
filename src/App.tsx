/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StateProvider, useAppState } from './context/StateContext';
import { PublicWebsite } from './components/PublicWebsite';
import { AdminPanel } from './components/AdminPanel';
import { TeacherPanel } from './components/TeacherPanel';
import { StudentPanel } from './components/StudentPanel';

function AppContent() {
  const { currentUser, logout } = useAppState();

  if (!currentUser) {
    return <PublicWebsite onLoginSuccess={() => {}} />;
  }

  // Route to different dashboard panels depending on logged actor's role
  switch (currentUser.role) {
    case 'SUPER_ADMIN':
    case 'SCHOOL_ADMIN':
      return <AdminPanel onLogout={logout} />;
    case 'TEACHER':
      return <TeacherPanel onLogout={logout} />;
    case 'STUDENT':
      return <StudentPanel onLogout={logout} />;
    default:
      return <PublicWebsite onLoginSuccess={() => {}} />;
  }
}

export default function App() {
  return (
    <StateProvider>
      <AppContent />
    </StateProvider>
  );
}
