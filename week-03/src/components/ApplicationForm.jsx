import { useState } from 'react';
import { STATUSES } from '../data/applications.js';

const EMPTY = { company: '', role: '', status: 'Applied' };

export default function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const company = form.company.trim();
    const role = form.role.trim();
    if (!company || !role) return setError('Enter both a company and a role.');
    onAdd({ company, role, status: form.status });
    setForm(EMPTY);
    setError('');
  }

  return (
    <form onSubmit={submit}>
      <label>Company<input name="company" value={form.company} onChange={change} /></label>
      <label>Role<input name="role" value={form.role} onChange={change} /></label>
      <label>Status
        <select name="status" value={form.status} onChange={change}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <button>Add application</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
