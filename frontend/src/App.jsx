import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { GraduationCap, ClipboardList, Clock3, CheckCircle2, Plus, Search, Trash2, RefreshCw } from 'lucide-react';
import './App.css';

const API = 'http://localhost:5000/api';
const blank = { student_id:'', student_name:'', category:'Academic', subject:'', description:'' };

export default function App() {
  const [form,setForm] = useState(blank);
  const [items,setItems] = useState([]);
  const [stats,setStats] = useState({total:0,pending:0,resolved:0,inProgress:0});
  const [filter,setFilter] = useState('All');
  const [search,setSearch] = useState('');
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [loading,setLoading] = useState(true);

  async function loadData() {
    try {
      const [g,s] = await Promise.all([axios.get(API+'/grievances'),axios.get(API+'/stats')]);
      setItems(g.data); setStats(s.data); setError('');
    } catch { setError('Cannot connect to the backend. Check MySQL and the server.'); }
    finally { setLoading(false); }
  }
  useEffect(()=>{loadData();},[]);

  const visible = useMemo(()=>items.filter(g=>{
    const statusOK = filter==='All' || g.status===filter;
    const term=search.toLowerCase();
    const searchOK=[g.student_id,g.student_name,g.subject,g.category].some(v=>String(v).toLowerCase().includes(term));
    return statusOK && searchOK;
  }),[items,filter,search]);

  async function submit(e) {
    e.preventDefault();
    try {
      await axios.post(API+'/grievances',form);
      setForm(blank); setNotice('Grievance submitted successfully.');
      setTimeout(()=>setNotice(''),3000); loadData();
    } catch(err) { setError(err.response?.data?.message || 'Unable to submit grievance.'); }
  }
  async function changeStatus(id,status) {
    try { await axios.patch(API+`/grievances/${id}/status`,{status}); loadData(); }
    catch { setError('Unable to update status.'); }
  }
  async function remove(id) {
    if(!window.confirm('Delete this grievance?')) return;
    try { await axios.delete(API+'/grievances/'+id); loadData(); }
    catch { setError('Unable to delete grievance.'); }
  }

  const cards=[
    {label:'Total grievances',value:stats.total,Icon:ClipboardList,color:'blue'},
    {label:'Pending',value:stats.pending,Icon:Clock3,color:'amber'},
    {label:'Resolved',value:stats.resolved,Icon:CheckCircle2,color:'green'}
  ];

  return <main className="shell">
    <header className="topbar">
      <div className="brand"><span className="brand-icon"><GraduationCap size={23}/></span>Campus<span className="brand-accent">Care</span></div>
      <span className="portal"><i/> Student Support Portal</span>
    </header>
    <section className="hero">
      <div><p className="eyebrow">STUDENT SERVICES / GRIEVANCE DESK</p><h1>Your voice matters.</h1><p>Raise a concern, track its progress, and help us make campus better for everyone.</p></div>
      <GraduationCap className="hero-icon" size={82}/>
    </section>
    {error && <div className="alert error">{error}<button onClick={()=>setError('')}>×</button></div>}
    {notice && <div className="alert success">{notice}</div>}
    <section className="stats">
      {cards.map(({label,value,Icon,color})=><article className="stat" key={label}><span className={'stat-icon '+color}><Icon size={20}/></span><div><p>{label}</p><strong>{value}</strong></div></article>)}
    </section>
    <section className="layout">
      <article className="panel form-panel">
        <div className="heading"><div><p className="eyebrow">WE'RE LISTENING</p><h2>Submit a grievance</h2></div><span className="tag">NEW REQUEST</span></div>
        <form onSubmit={submit}>
          <div className="two">
            <label>Student ID<input required value={form.student_id} onChange={e=>setForm({...form,student_id:e.target.value})} placeholder="e.g. 23CSE001"/></label>
            <label>Student Name<input required value={form.student_name} onChange={e=>setForm({...form,student_name:e.target.value})} placeholder="Your full name"/></label>
          </div>
          <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Academic</option><option>Infrastructure</option><option>Faculty</option><option>Examination</option><option>Hostel</option><option>Other</option></select></label>
          <label>Subject<input required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Brief title of your concern"/></label>
          <label>Description<textarea required rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Describe your grievance clearly..."/></label>
          <button className="submit" type="submit"><Plus size={18}/> Submit grievance</button>
        </form>
        <p className="hint">Your submission will be recorded with <b>Pending</b> status.</p>
      </article>
      <article className="panel list-panel">
        <div className="heading"><div><p className="eyebrow">REQUEST OVERVIEW</p><h2>Submitted grievances</h2></div><button className="refresh" onClick={loadData} title="Refresh"><RefreshCw size={17}/></button></div>
        <div className="search"><Search size={17}/><input placeholder="Search student or subject..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
        <div className="filters">{['All','Pending','In Progress','Resolved'].map(s=><button key={s} className={filter===s?'active':''} onClick={()=>setFilter(s)}>{s}</button>)}</div>
        <div className="table-scroll"><table><thead><tr><th>STUDENT</th><th>GRIEVANCE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>
          {loading?<tr><td colSpan="4" className="empty">Loading...</td></tr>:visible.length===0?<tr><td colSpan="4" className="empty">No grievances found.</td></tr>:visible.map(g=><tr key={g.id}>
            <td><b>{g.student_name}</b><small>{g.student_id}</small></td><td><b>{g.subject}</b><small>{g.category}</small></td>
            <td><select className={'status '+g.status.toLowerCase().replace(' ','-')} value={g.status} onChange={e=>changeStatus(g.id,e.target.value)}><option>Pending</option><option>In Progress</option><option>Resolved</option></select></td>
            <td><button className="delete" onClick={()=>remove(g.id)} title="Delete"><Trash2 size={16}/></button></td>
          </tr>)}
        </tbody></table></div>
        <p className="table-foot">Showing <b>{visible.length}</b> of <b>{items.length}</b> requests · {stats.inProgress} in progress</p>
      </article>
    </section>
    <footer>CampusCare · Student Grievance Management System <span>Built for better campus experiences.</span></footer>
  </main>;
}
