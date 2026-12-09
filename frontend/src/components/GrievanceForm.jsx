import { Plus, FileText } from 'lucide-react';

export default function GrievanceForm({ form, setForm, onSubmit }) {
  const update = (field, value) => setForm({ ...form, [field]: value });

  return (
    <article className="panel form-panel">
      <div className="heading">
        <div className="heading-mark">
          <span className="heading-icon"><FileText size={17} /></span>
          <div><span className="eyebrow">New request</span><h2>Submit Grievance</h2></div>
        </div>
      </div>
      <form onSubmit={onSubmit}>
        <div className="two">
          <label>Student ID<input required value={form.student_id} onChange={e=>update('student_id',e.target.value)} placeholder="e.g. 23CSE001" /></label>
          <label>Student Name<input required value={form.student_name} onChange={e=>update('student_name',e.target.value)} placeholder="Your full name" /></label>
        </div>
        <label>Category
          <select value={form.category} onChange={e=>update('category',e.target.value)}>
            <option>Academic</option><option>Infrastructure</option><option>Faculty</option><option>Examination</option><option>Hostel</option><option>Other</option>
          </select>
        </label>
        <label>Subject<input required value={form.subject} onChange={e=>update('subject',e.target.value)} placeholder="Brief title of your concern" /></label>
        <label>Description<textarea required rows="4" value={form.description} onChange={e=>update('description',e.target.value)} placeholder="Describe your grievance clearly..." /></label>
        <button className="submit" type="submit"><Plus size={18} /> Submit grievance</button>
      </form>
      <p className="hint">Your submission will be recorded with <b>Pending</b> status.</p>
    </article>
  );
}
