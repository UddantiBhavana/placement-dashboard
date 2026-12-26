import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Overview from './pages/Overview.jsx';
import Applications from './pages/Applications.jsx';
import Profile from './pages/Profile.jsx';
import NotFound from './pages/NotFound.jsx';
import { initialApplications } from './data/applications.js';

const KEY = 'placement-applications';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : initialApplications;
  } catch {
    return initialApplications;
  }
}

export default function App() {
  const [applications, setApplications] = useState(load);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(applications)); } catch { /* storage unavailable */ }
  }, [applications]);

  const addApplication = (data) =>
    setApplications((list) => [...list, { ...data, id: crypto.randomUUID() }]);

  const updateStatus = (id, status) =>
    setApplications((list) => list.map((a) => (a.id === id ? { ...a, status } : a)));

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview applications={applications} />} />
        <Route path="applications" element={
          <Applications applications={applications} filter={filter} onFilter={setFilter}
            onAdd={addApplication} onStatus={updateStatus} />} />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
