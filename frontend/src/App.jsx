import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import './App.css';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import GrievanceForm from './components/GrievanceForm';
import GrievanceList from './components/GrievanceList';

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

  return <main className="shell">
    <Header />
    {error && <div className="alert error">{error}<button onClick={()=>setError('')}>×</button></div>}
    {notice && <div className="alert success">{notice}</div>}
    <StatsCards stats={stats} />
    <section className="layout">
      {/* Form and table are separate components to keep this page focused on data handling. */}
      <GrievanceForm form={form} setForm={setForm} onSubmit={submit} />
      <GrievanceList items={items} visible={visible} stats={stats} filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} loading={loading} onRefresh={loadData} onStatusChange={changeStatus} onDelete={remove} />
    </section>
    <footer>Student Grievance Management System</footer>
  </main>;
}
