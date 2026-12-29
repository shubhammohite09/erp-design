import{COMPANY as C,dmy,amountWords}from'./lib.js';import{QBANK,SIGNATORY}from'./defaults.js';
const inr0=n=>Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2});
function E({d,onEdit,path,v,multi=false}){const P=multi?'div':'span';return <P className="preview-inline-edit" contentEditable suppressContentEditableWarning onBlur={e=>onEdit?.(path,e.currentTarget.textContent)}>{v??''}</P>}
export default function Doc({d,onEdit=()=>{}}){return d.type==='quotation'?<Quote d={d} onEdit={onEdit}/>:<Invoice d={d} onEdit={onEdit}/> }

const QPage=({children})=><div className="sheet qs">
  <div className="qs-art"><img src="/lh-top.png" alt="" className="qs-topimg"/><div className="qs-top"><p className="l1">GSTIN: {C.gstin} &nbsp;&nbsp; IEC NO: {C.iec} ,</p><p className="l2">mail id : {C.email} &nbsp;&nbsp; Website: <a href={'https://'+C.web}>{C.web}</a> &nbsp;&nbsp; call us at: {C.phone}</p></div><img src="/lh-brand.png" alt="Vilsun Automation India LLP" className="qs-brand"/></div>
  <div className="qs-gold"/><div className="qs-body">{children}</div>
  <footer className="qs-foot"><span className="qs-pin"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" fill="#d71920"/></svg></span>
   <div className="qs-addr"><p><b>Office:</b> {C.office}</p><p><b>Factory:</b> {C.factory}</p></div><img src="/lh-foot.png" alt="" className="qs-footimg"/></footer></div>;

/* Quotation – same pages as the Datson PDF: cover letter, technical specification, bill of quantities, bank details, terms */
function Quote({d,onEdit}){const items=d.items||[],m=d.meta||{},rup=n=>inr0(n)+'/-';let k=0;
 return<>
  <QPage><div className="qs-letter"><div className="qs-rt"><p>Date: <E d={d} onEdit={onEdit} path="doc_date" v={dmy(d.doc_date)}/></p><p>REF.NO: <E d={d} onEdit={onEdit} path="number" v={d.number}/></p></div>
   <p>To: <E d={d} onEdit={onEdit} path="company" v={d.company||d.party_name}/><br/>Subject: <E d={d} onEdit={onEdit} path="subject" v={d.subject}/></p><p style={{marginTop:'8mm'}}>Dear Sir,</p><p><E d={d} onEdit={onEdit} path="meta.intro" v={m.intro} multi/></p><p><E d={d} onEdit={onEdit} path="meta.body" v={m.body} multi/></p><p style={{marginTop:'14mm'}}><E d={d} onEdit={onEdit} path="meta.close" v={m.close}/></p><p>Regards,</p><p><b>{C.name}</b></p></div></QPage>
  <QPage><div className="qs-h">TECHNICAL SPECIFICATION:</div><table className="spec"><tbody>{(m.spec||[]).map((r,i)=><tr key={i}><td><E d={d} onEdit={onEdit} path={`meta.spec.${i}.0`} v={r[0]}/></td><td><E d={d} onEdit={onEdit} path={`meta.spec.${i}.1`} v={r[1]}/></td></tr>)}</tbody></table>
   <div className="qs-h plain" style={{marginTop:'10mm'}}>MECHANICAL:</div><table className="mech"><tbody>{(m.mech||[]).map((r,i)=><tr key={i}><td><E d={d} onEdit={onEdit} path={`meta.mech.${i}.0`} v={r[0]}/></td><td><E d={d} onEdit={onEdit} path={`meta.mech.${i}.1`} v={r[1]}/></td></tr>)}</tbody></table></QPage>
  <QPage><div className="qs-h red">BILL OF QUANTITES:</div><table className="boq"><thead><tr><th style={{width:'11mm'}}>SR NO</th><th>DESCRIPTION</th><th style={{width:'15mm'}}>QTY</th><th style={{width:'17mm'}}>UOM</th><th style={{width:'24mm'}}>RATE</th><th style={{width:'30mm'}}>AMOUNT</th></tr></thead>
   <tbody>{items.map((i,n)=><tr key={n}><td>{n+1})</td><td><E d={d} onEdit={onEdit} path={`items.${n}.description`} v={i.description}/></td><td className="n"><E d={d} onEdit={onEdit} path={`items.${n}.qty`} v={i.qty}/></td><td><E d={d} onEdit={onEdit} path={`items.${n}.uom`} v={i.uom}/></td><td className="n"><E d={d} onEdit={onEdit} path={`items.${n}.price`} v={rup(i.price)}/></td><td className="n g">{rup(i.qty*i.price)}</td></tr>)}
   <tr className="tot"><td/><td/><td/><td/><td className="n">TOTAL</td><td className="n">{rup(d.subtotal)}</td></tr></tbody></table><div className="gstnote"><E d={d} onEdit={onEdit} path="meta.gstnote" v={m.gstnote}/></div></QPage>
  <QPage><div className="qs-h">BANK DETAILS:</div><table className="bank"><tbody>{QBANK.map(([a,b])=><tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></QPage>
  <QPage><div className="qs-h">TERMS AND CONDITION:</div><div className="qs-terms">{(d.terms||'').split('\n').filter(Boolean).map((t,i)=>{if(/^[a-c]\)/i.test(t))return<p key={i} className="sub">{t}</p>;k++;const x=t.match(/^([^=]{1,40}?)\s*=\s*(.*)$/);return<p key={i}><b>{k})</b> {x?<><b>{x[1]}</b> {x[2]&&'= '+x[2]}</>:t}</p>})}<p style={{marginTop:'8mm'}}><b>GSTIN: {C.gstin}</b></p></div></QPage></>}

const money=n=>Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const nice=d=>{if(!d)return'';const[y,m,day]=String(d).slice(0,10).split('-');return`${day}-${['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][m-1]}-${y.slice(2)}`};
const Cell=({k,v,d,onEdit,path})=><div><b>{k}</b><span><E d={d} onEdit={onEdit} path={path} v={v}/></span></div>;
const Party=({h,p,d,onEdit,prefix})=><><b>{h}</b><b><E d={d} onEdit={onEdit} path={prefix+'.name'} v={p.name}/></b><b className="pre"><E d={d} onEdit={onEdit} path={prefix+'.address'} v={p.address} multi/></b>{p.gstin&&<b>GSTIN:<E d={d} onEdit={onEdit} path={prefix+'.gstin'} v={p.gstin}/></b>}{p.gstin?.startsWith('27')&&<b>State Name : MAHARASHTRA, Code : 27</b>}</>;
/* Tax invoice – same boxed layout as Vilsun's printed invoice */
function Invoice({d,onEdit}){const m=d.meta||{},items=d.items||[],buyer={name:d.company||d.party_name,address:d.address,gstin:d.gstin},ship=m.consignee?.name&&!m.same?m.consignee:buyer;
 const sums=[['Taxable',d.subtotal-d.discount+ +d.shipping],...(d.intra?[['SGST',d.sgst],['CGST',d.cgst]]:[['IGST',d.igst]]),['TOTAL',d.total]];
 return<div className="sheet ti"><div className="ti-box">
  <div className="ti-title">Tax Invoice</div>
  <div className="ti-row top"><div className="ti-co"><img src="/logo.jpeg" alt="Vilsun Automation India"/><div><h2>{C.name}</h2>{C.invoiceAddress.map(x=><p key={x}>{x}</p>)}<p>GSTIN : {C.gstin}</p></div></div>
   <div className="ti-grid"><Cell d={d} onEdit={onEdit} path="number" k="Invoice No." v={d.number}/><Cell d={d} onEdit={onEdit} path="doc_date" k="Dated" v={nice(d.doc_date)}/><Cell v=""/><Cell d={d} onEdit={onEdit} path="meta.mode" k="Mode/Terms of Payment" v={m.mode}/><Cell d={d} onEdit={onEdit} path="meta.refno" k="Reference No. & Date." v={m.refno}/><Cell d={d} onEdit={onEdit} path="meta.eway" k="E-Way Bill No" v={m.eway}/></div></div>
  <div className="ti-row"><div className="ti-party"><Party h="Consignee (Ship to)" p={ship} d={d} onEdit={onEdit} prefix={m.same?"buyer":"meta.consignee"}/></div>
   <div className="ti-grid"><Cell d={d} onEdit={onEdit} path="meta.orderNo" k="Buyer's Order No." v={m.orderNo}/><Cell d={d} onEdit={onEdit} path="meta.orderDate" k="DATE." v={nice(m.orderDate)}/><Cell d={d} onEdit={onEdit} path="meta.dispDoc" k="Dispatch Doc No." v={m.dispDoc}/><Cell d={d} onEdit={onEdit} path="meta.delDate" k="Delivery Note Date" v={nice(m.delDate)}/><Cell d={d} onEdit={onEdit} path="meta.through" k="Dispatched through" v={m.through}/><Cell d={d} onEdit={onEdit} path="meta.dest" k="Destination" v={m.dest}/></div></div>
  <div className="ti-row"><div className="ti-party buyer"><Party h="Buyer (Bill to )" p={buyer} d={d} onEdit={onEdit} prefix="buyer"/></div><div className="ti-terms"><span>Mode/Terms of Payment</span><p><E d={d} onEdit={onEdit} path="terms" v={d.terms} multi/></p></div></div>
  <table className="ti-items"><thead><tr><th>Description of Goods</th><th style={{width:'21mm'}}>HSN/SAC</th><th style={{width:'17mm'}}>Quantity</th><th style={{width:'22mm'}}>Rate</th><th style={{width:'13mm'}}>per</th><th style={{width:'30mm'}}>Amount</th></tr></thead>
   <tbody>{items.map((i,n)=>{const q=i.qty!==null&&i.qty!==undefined&&i.qty!=='';return<tr key={n}><td>{n+1}.<E d={d} onEdit={onEdit} path={`items.${n}.description`} v={i.description}/></td><td><E d={d} onEdit={onEdit} path={`items.${n}.hsn`} v={i.hsn}/></td><td>{q&&<E d={d} onEdit={onEdit} path={`items.${n}.qty`} v={money(i.qty)}/>}</td><td>{q&&<E d={d} onEdit={onEdit} path={`items.${n}.price`} v={money(i.price)}/>}</td><td>{q&&<E d={d} onEdit={onEdit} path={`items.${n}.per`} v={i.per||i.uom||'NOS'}/>}</td><td>{money((q?i.qty:1)*i.price)}</td></tr>})}
    {+d.discount>0&&<tr><td>Less: Discount{m.discount_pct?` (${+m.discount_pct}%)`:''}</td><td/><td/><td/><td/><td>-{money(d.discount)}</td></tr>}{+d.shipping>0&&<tr><td>Shipping / other charges</td><td/><td/><td/><td/><td>{money(d.shipping)}</td></tr>}
    <tr className="fill"><td/><td/><td/><td/><td/><td/></tr></tbody></table>
  <div className="ti-row"><div className="ti-bank"><b>Company's Bank Details</b>{C.bank.map(([k,v])=><b key={k}>{k}: {v}</b>)}</div>
   <table className="ti-sum"><tbody>{sums.map(([k,v])=><tr key={k}><td>{k}</td><td>{money(v)}</td></tr>)}</tbody></table></div>
  <div className="ti-row"><div className="ti-words"><span>Amount Chargeable (in words)</span><b>{amountWords(d.total)}</b></div><div className="ti-eoe">E. &amp; O.E</div></div>
  <div className="ti-row last"><div className="ti-decl"><u>Declaration</u><p><E d={d} onEdit={onEdit} path="meta.decl" v={m.decl} multi/></p></div><div className="ti-sign"><b>for {C.name}</b><b>{SIGNATORY}</b><b>Authorised Signatory</b></div></div>
 </div></div>}
