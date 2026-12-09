import { GraduationCap, ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark"><GraduationCap size={24} strokeWidth={1.8} /></span>
        <div>
          <h1>Student Grievance Management</h1>
          <p>End Semester Lab Project · Student Services</p>
        </div>
      </div>
      <span className="portal"><span className="portal-dot" /> Secure student portal</span>
    </header>
  );
}
