import { RefreshCw, Search, Trash2, ListFilter } from 'lucide-react';

export default function GrievanceList({items,visible,stats,filter,setFilter,search,setSearch,loading,onRefresh,onStatusChange,onDelete}) {
  return (
    <article className="panel list-panel">
      <div className="heading">
        <div className="heading-mark">
          <span className="heading-icon"><ListFilter size={17} /></span>
          <div><span className="eyebrow">Records overview</span><h2>Grievance List</h2></div>
        </div>
        <button className="refresh" onClick={onRefresh} title="Refresh" aria-label="Refresh grievances"><RefreshCw size={17} /></button>
      </div>
      <div className="search"><Search size={17} /><input aria-label="Search grievances" placeholder="Search student or subject..." value={search} onChange={e=>setSearch(e.target.value)} /></div>
      <div className="filters" aria-label="Filter by status">
        {['All','Pending','In Progress','Resolved'].map(s=><button type="button" key={s} className={filter===s?'active':''} aria-pressed={filter===s} onClick={()=>setFilter(s)}>{s}</button>)}
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>STUDENT</th><th>GRIEVANCE</th><th>STATUS</th><th>ACTION</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="4" className="empty">Loading grievances...</td></tr>
              : visible.length===0 ? <tr><td colSpan="4" className="empty">No grievances found.</td></tr>
              : visible.map(g=>(
                <tr key={g.id}>
                  <td><b>{g.student_name}</b><small>{g.student_id}</small></td>
                  <td><b>{g.subject}</b><small>{g.category}</small></td>
                  <td><select aria-label={`Status for ${g.student_name}`} className={'status '+g.status.toLowerCase().replace(' ','-')} value={g.status} onChange={e=>onStatusChange(g.id,e.target.value)}><option>Pending</option><option>In Progress</option><option>Resolved</option></select></td>
                  <td><button className="delete" type="button" onClick={()=>onDelete(g.id)} title="Delete" aria-label={`Delete grievance from ${g.student_name}`}><Trash2 size={16} /></button></td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <p className="table-foot">Showing <b>{visible.length}</b> of <b>{items.length}</b> requests · <b>{stats.inProgress ?? 0}</b> in progress</p>
    </article>
  );
}
