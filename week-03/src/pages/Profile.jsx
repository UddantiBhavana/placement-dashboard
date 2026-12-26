const student = { Name: 'Sample Student', Branch: 'Computer Science', 'Graduation year': 2027 };

export default function Profile() {
  return (
    <>
      <h1>Profile</h1>
      <table><tbody>
        {Object.entries(student).map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
      </tbody></table>
    </>
  );
}
