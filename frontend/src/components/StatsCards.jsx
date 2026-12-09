import { ClipboardList, Clock3, CheckCircle2 } from 'lucide-react';

const cards = [
  { label:'Total grievances', key:'total', Icon:ClipboardList, color:'blue' },
  { label:'Pending', key:'pending', Icon:Clock3, color:'amber' },
  { label:'Resolved', key:'resolved', Icon:CheckCircle2, color:'green' }
];

export default function StatsCards({ stats }) {
  return (
    <section className="stats">
      {cards.map(({label,key,Icon,color}) => (
        <article className="stat" key={key}>
          <span className={'stat-icon '+color}><Icon size={21} /></span>
          <div><p>{label}</p><strong>{stats[key] ?? 0}</strong></div>
        </article>
      ))}
    </section>
  );
}
