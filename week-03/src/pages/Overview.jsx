export default function Overview({ applications }) {
  const count = (status) => applications.filter((a) => a.status === status).length;
  return (
    <>
      <h1>Overview</h1>
      <dl>
        <div><dt>Total applications</dt><dd data-testid="total">{applications.length}</dd></div>
        <div><dt>In interview</dt><dd data-testid="interview">{count('Interview')}</dd></div>
        <div><dt>Selected</dt><dd data-testid="selected">{count('Selected')}</dd></div>
        <div><dt>Rejected</dt><dd data-testid="rejected">{count('Rejected')}</dd></div>
      </dl>
    </>
  );
}
