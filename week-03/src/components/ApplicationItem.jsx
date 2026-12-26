import { STATUSES } from '../data/applications.js';

export default function ApplicationItem({ application, onStatus }) {
  const { id, company, role, status } = application;
  return (
    <li data-status={status}>
      <div><h3>{company}</h3><span>{role}</span></div>
      <select aria-label={`Status for ${company}, ${role}`} value={status}
        onChange={(e) => onStatus(id, e.target.value)}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
    </li>
  );
}
