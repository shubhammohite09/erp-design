import{useState,useId}from'react';
import{Link,useParams}from'react-router-dom';
import{api,inr,dmy}from'./lib.js';
import{Card,Err,short,useLoad,BrandedLoader}from'./ui.jsx';
import{lastMonths,mon}from'./charts.jsx';
const Ic=({n})=><em className="vx-ic" style={{'--i':`url(/vilsun-design-kit/icons/${n}.svg)`}}/>;
const smooth=p=>p.reduce((d,[x,y],i)=>{if(!i)return`M${x},${y}`;const[a,b]=p[i-1],m=(a+x)/2;return`${d} C${m},${b} ${m},${y} ${x},${y}`},'');
const byMonth=(rows,n)=>{const o=Object.fromEntries((rows||[]).map(x=>[x.m,+x.v]));return lastMonths(n).map(m=>({m,v:o[m]||0}))};
function Area({p,h,c}){const id=useId(),d=smooth(p);return<><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity=".22"/><stop offset="1" stopColor={c} stopOpacity="0"/></linearGradient></defs><path d={`${d} L${p.at(-1)[0]},${h} L${p[0][0]},${h}Z`} fill={`url(#${id})`}/><path d={d} fill="none" stroke={c} strokeWidth="2"/></>}
function Spark({data,c}){const max=Math.max(1,...data.map(x=>x.v));return<svg className="vx-spark" viewBox="0 0 120 50" aria-hidden="true"><Area c={c} h={50} p={data.map((x,i)=>[i*120/(data.length-1),44-x.v/max*38])}/></svg>}
function Line({data}){const[h,setH]=useState(),max=Math.max(1,...data.map(x=>x.v))*1.15,p=data.map((x,i)=>[60+i*580/(data.length-1),180-x.v/max*165]),i=h<data.length?h:data.length-1,[x,y]=p[i];
 return<svg viewBox="0 0 660 210" role="img" aria-label="Monthly sales">{[0,1,2,3].map(k=><g key={k}><line x1="55" x2="650" y1={180-k*55} y2={180-k*55}/><text x="4" y={184-k*55}>{short(max*k/3)}</text></g>)}
  <Area c="#ee2b3b" h={180} p={p}/>{p.map(([a,b],k)=><g key={k}><circle cx={a} cy={b} r={k===i?6:4} onMouseEnter={()=>setH(k)} onClick={()=>setH(k)}/><text x={a} y="202" textAnchor="middle">{mon(data[k].m)}</text></g>)}
  <text className="vx-val" x={Math.min(x,610)} y={Math.max(y-12,12)} textAnchor="middle">{inr(data[i].v)}</text></svg>}
function Bars({a,b}){const max=Math.max(1,...a.map(x=>x.v),...b.map(x=>x.v));
 return<svg viewBox="0 0 480 170" role="img" aria-label="Monthly sales comparison">{[0,1,2,3].map(k=><g key={k}><line x1="55" x2="475" y1={145-k*44} y2={145-k*44}/><text x="2" y={149-k*44}>{short(max*k/3)}</text></g>)}
  {a.map((x,i)=><g key={x.m}>{[[x.v,'#ee2b3b',0],[b[i].v,'#1f6feb',19]].map(([v,c,o])=><rect key={c} x={75+i*68+o} y={145-v/max*132} width="15" height={v/max*132} rx="2" style={{fill:c}}><title>{inr(v)}</title></rect>)}<text x={92+i*68} y="164" textAnchor="middle">{mon(x.m)}</text></g>)}</svg>}
const Box=({t,to,children,cls=''})=><section className={'vx-card '+cls}><header><h2>{t}</h2>{to&&<Link to={to}>View All →</Link>}</header>{children}</section>;
export function Dashboard({u}){const[d,,e]=useLoad(()=>api('/dashboard'),[]),[billed]=useLoad(()=>api('/details/billed'),[]),[log]=useLoad(()=>u.role==='admin'?api('/audit?limit=4'):Promise.resolve(null),[]),[n,setN]=useState(6);
 if(e)return<Err e={e}/>;if(!d)return<BrandedLoader message="Loading dashboard data..."/>;
 const sales=byMonth(d.monthly_billed,6),recv=byMonth(d.monthly_received,6),buy=byMonth(d.monthly_purchase,6),hr=new Date().getHours();
 const tot={};(billed?.rows||[]).forEach(r=>tot[r.customer]=(tot[r.customer]||0)+ +r.total);const top=Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,3);
 const trend=s=>{const[p,c]=s.slice(-2).map(x=>x.v);return p?`${c>=p?'↑':'↓'} ${Math.abs(Math.round((c-p)/p*100))}% vs last month`:'This month vs last: no data'};
 const stats=[['Total Sales',d.billed,'billed','#ee2b3b','trending-up',sales,trend(sales)],['Purchases (month)',d.purchase_month.amount,'purchases','#1f6feb','shopping-cart',d.monthly_purchase&&buy,`${d.purchase_month.bills} bills`],['Payment Received',d.received,'received','#18a866','indian-rupee',recv,trend(recv)],['Outstanding',d.outstanding,'outstanding','#f57c00','clock',null,'Still to collect']];
 const count=(a,t)=>a.find(x=>x.type===t)?.v||0;
 return<div className="vx"><img className="vx-building" src="/vilsun-design-kit/images/header-building.png" alt=""/>
  <div className="vx-hello"><img src="/vilsun-design-kit/images/logo-circle.png" alt=""/><div><h1>Good {hr<12?'Morning':hr<17?'Afternoon':'Evening'}, {u.name?.split(' ')[0]}! 👋</h1><p>Here’s what’s happening with your business today.</p></div></div>
  <div className="vx-stats">{stats.map(([t,v,k,c,ic,s,note])=><Link to={'/details/'+k} className="vx-card vx-stat" style={{'--c':c}} key={t} title={inr(v)}><i><Ic n={ic}/></i><div><span>{t}</span><b>{inr(v)}</b><small>{note}</small></div>{s&&<Spark data={s} c={c}/>}</Link>)}</div>
  <div className="vx-chips">{[['Present today',`${count(d.present_today,'office')+count(d.present_today,'factory')} of ${count(d.staff_count,'office')+count(d.staff_count,'factory')}`,'/details/attendance'],['New enquiries',d.new_enquiries,'/details/enquiries'],['Open quotations',d.open_quotes,'/details/quotes'],['Purchase approvals',d.pending_approvals,u.role==='admin'?'/approvals':'/purchase']].map(([t,v,to])=><Link key={t} to={to}>{t} <b>{v}</b></Link>)}</div>
  <div className="vx-row vx-a">
   <Box t="Sales Overview" cls="vx-wide"><div className="vx-tabs">{[[3,'3M'],[6,'6M'],[12,'1Y']].map(([k,l])=><button key={k} className={n===k?'on':''} onClick={()=>setN(k)}>{l}</button>)}</div><Line data={byMonth(d.monthly_billed,n)}/></Box>
   <Box t="Quick Actions"><div className="vx-actions">{[['Create Invoice','/new/invoice','file-text'],['Add Customer','/parties','user-plus'],['Purchase Entry','/purchase/new/bill','shopping-cart'],['Record Payment','/invoices','indian-rupee']].map(([t,to,ic])=><Link key={t} to={to}><i><Ic n={ic}/></i>{t}</Link>)}</div></Box>
   <Box t={log?'Recent Activities':'Recent Payments'} to={log?'/activity':'/invoices'}>{(log?log.map(x=>[x.id,x.message,x.user_name,x.created_at]):d.recent.slice(0,4).map((p,i)=>[i,inr(p.amount)+' received',p.company||p.party_name,p.paid_on])).map(([k,m,w,at])=><div className="vx-li" key={k}><div><b>{m}</b><small>{w} · {dmy(at)}</small></div></div>)}</Box>
  </div>
  <div className="vx-row vx-b">
   <Box t="Top Customers" to="/parties">{top.map(([c,v],i)=><div className="vx-li" key={c}><i>{i+1}</i><div><b>{c}</b><span><u style={{width:v/top[0][1]*100+'%'}}/></span></div><b>{inr(v)}</b></div>)}{!top.length&&<p className="muted">No invoices yet.</p>}</Box>
   <Box t="Business Performance"><div className="vx-legend"><span>Sales</span><span>{d.monthly_purchase?'Purchase':'Payments received'}</span></div><Bars a={sales} b={d.monthly_purchase?buy:recv}/></Box>
   <Box t="Financial Summary">{[['Received this month',d.month_received,'/details/received'],['Receivables',d.outstanding,'/details/outstanding'],['Payables',d.payables,'/details/payables'],['Wages this month',d.wages_month,'/details/wages']].map(([t,v,to])=><Link className="vx-li" to={to} key={t}><span>{t}</span><b>{inr(v)}</b></Link>)}</Box>
  </div>
  <Box t="Pending payments (earliest due first)" to="/invoices"><div className="tw"><table><thead><tr><th>Invoice</th><th>Customer</th><th>Due</th><th className="r">Balance</th></tr></thead><tbody>{d.pending.slice(0,6).map(p=><tr key={p.id}><td><Link to={'/doc/'+p.id}>{p.number}</Link></td><td>{p.company||p.party_name}</td><td>{dmy(p.due_date)} {p.due_date&&String(p.due_date).slice(0,10)<new Date().toISOString().slice(0,10)&&<span className="tag bad">Overdue</span>}</td><td className="r"><b>{inr(p.balance)}</b></td></tr>)}{!d.pending.length&&<tr><td colSpan="4" className="muted">All invoices are fully paid.</td></tr>}</tbody></table></div></Box>
 </div>}
export function Details(){const{kind}=useParams(),[d,,e]=useLoad(()=>api('/details/'+kind),[kind]);if(e)return<><Link to="/dashboard" className="back">← Back to dashboard</Link><Err e={e}/></>;if(!d)return<p>Loading…</p>;
 const cell=(r,[,k,t])=>t==='money'?inr(r[k]):t==='date'?dmy(r[k]):t==='doc'?<Link to={'/doc/'+(r.doc_id||r.id)}>{r[k]}</Link>:r[k];
 return <><Link to="/dashboard" className="back">← Back to dashboard</Link><div className="ph"><h1>{d.title}</h1></div><div className="totstrip"><span>{d.total.label}</span><b>{d.total.money?inr(d.total.value):d.total.value}</b><small>{d.rows.length} row{d.rows.length===1?'':'s'}</small></div><Card><div className="tw"><table><thead><tr>{d.cols.map(c=><th key={c[1]} className={c[2]==='money'||c[2]==='kg'?'r':''}>{c[0]}</th>)}</tr></thead><tbody>{d.rows.map((r,i)=><tr key={i}>{d.cols.map(c=><td key={c[1]} className={c[2]==='money'||c[2]==='kg'?'r':''}>{cell(r,c)}</td>)}</tr>)}{!d.rows.length&&<tr><td colSpan={d.cols.length} className="muted">Nothing to show yet.</td></tr>}</tbody></table></div></Card></>}
