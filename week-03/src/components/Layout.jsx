import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <header>
        <strong>Placement Dashboard</strong>
        <nav>
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/applications">Applications</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
    </>
  );
}
