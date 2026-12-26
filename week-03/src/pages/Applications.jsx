import ApplicationForm from '../components/ApplicationForm.jsx';
import ApplicationItem from '../components/ApplicationItem.jsx';
import { STATUSES } from '../data/applications.js';

export default function Applications({ applications, filter, onFilter, onAdd, onStatus }) {
  const visible = filter === 'All' ? applications : applications.filter((a) => a.status === filter);
  return (
    <>
      <h1>Applications</h1>
      <ApplicationForm onAdd={onAdd} />
      <label className="filter">Show status
        <select value={filter} onChange={(e) => onFilter(e.target.value)}>
          {['All', ...STATUSES].map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      {visible.length === 0 && <p>No applications match. Choose “All” or add one above.</p>}
      <ul>
        {visible.map((a) => <ApplicationItem key={a.id} application={a} onStatus={onStatus} />)}
      </ul>
    </>
  );
}
