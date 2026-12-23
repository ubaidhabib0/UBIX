'use client';

import {useState,useEffect} from 'react';

const types={
  articles:['Articles','article',{title:'Title',category:'Category',author:'Author',summary:'Summary'}],
  team:['Team','member',{name:'Full name',title:'Job title',shortRole:'Role badge',responsibilities:'Responsibilities',bio:'Founder biography',alias:'Also known as',photo:'Photo URL or existing /image.webp',email:'Public email',portfolio:'Portfolio URL',linkedin:'LinkedIn URL',github:'GitHub URL'}],
  projects:['Projects','project',{title:'Project name',category:'Category',status:'Status',summary:'Description',stack:'Technical overview',live:'Live URL',github:'Source URL',docs:'Documentation URL'}]
};
async function api(body,token){
  const response=await fetch('/api/studio',{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
  const data=await response.json();
  if(!response.ok)throw Object.assign(Error(data.error),{status:response.status});
  return data;
}
export default function Dashboard({preview}){
  const [data,setData]=useState(preview);
  const [token,setToken]=useState('');
  const [kind,setKind]=useState('articles');
  const [item,setItem]=useState(null);
  const [query,setQuery]=useState('');
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const [dirty,setDirty]=useState(false);
  const [reading,setReading]=useState(false);
  const [label,singular,fields]=types[kind];
  const id=item?.slug||item?.id;
  useEffect(()=>{
    function guard(e){e.preventDefault();e.returnValue=''}
    if(dirty)window.addEventListener('beforeunload',guard);
    return ()=>window.removeEventListener('beforeunload',guard);
  },[dirty]);
  function leave(){return !dirty||window.confirm('Discard your unsaved changes?')}
  function show(next=null){
    setDirty(false);setReading(false);setMessage('');setItem(next);
    window.scrollTo(0,0);
  }
  function change(key,value){setItem({...item,[key]:value});setDirty(true);setMessage('')}
  async function login(event){
    event.preventDefault();
    const form=new FormData(event.currentTarget);
    setBusy(true);setMessage('');
    try{
      const result=await api({action:'login',...Object.fromEntries(form)});
      if(!dirty)setData(result.catalog);setToken(result.token);
    }catch(error){setMessage(error.message)}
    finally{setBusy(false)}
  }
  async function save(event){
    event.preventDefault();
    if(!token||busy)return;
    setBusy(true);setMessage('');
    try{
      const result=await api({action:'save',kind,id,item,revision:data.revision},token);
      setData(result.catalog);show();setQuery('');
      setMessage('Published to UBIX. Open the site to review your changes.');
    }catch(error){
      if(error.status===401){setToken('');setMessage('Session expired. Sign in again to keep editing.')}
      else setMessage(error.message);
    }finally{setBusy(false)}
  }
  function logout(){
    if(!leave())return;
    api({action:'logout'},token).catch(()=>{});
    setData(null);setToken('');setQuery('');show();
  }
  const rows=data?.[kind].filter(row=>[row.name,row.title,row.category,row.author,row.status].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  return <div className="cms">
    <header><div className="wrap"><a className="wordmark" href="/"><span className="brand-mark"/>UBIX</a>
      <a href={kind==='articles'?'/publishing':'/'} target="_blank" rel="noopener noreferrer">View site ↗</a>
      {token && <button disabled={busy} onClick={logout}>Sign out</button>}</div></header>
    {!preview&&!token ? <main className="login">
      <p className="eyebrow">UBIX Studio</p><h1>Editor sign-in</h1>
      <form onSubmit={login}>
        <label>Email<input required name="email" type="email" autoComplete="username"/></label>
        <label>Password<input required name="password" type="password" autoComplete="current-password"/></label>
        <button className="accent" disabled={busy}>{busy?'Signing in…':'Sign in'}</button>
        <p role="alert">{message}</p>
      </form>
    </main> :
    <main className="wrap desk">
      <aside>
        <p className="eyebrow">Content studio</p>
        <nav aria-label="Manage content">{Object.entries(types).map(([key,[title]])=>
          <button key={key} disabled={busy} aria-pressed={key===kind} onClick={()=>{if(leave()){show();setKind(key);setQuery('')}}}>{title}<span>{data[key].length}</span></button>)}</nav>
      </aside>
      <section>
      {preview && <p className="setup">Preview only · Connect the content database to enable sign-in and publishing. Changes here are temporary.</p>}
      {!item ? <>
        <div className="tools"><h1>{label}</h1><button className="accent" onClick={()=>show(kind==='articles'?{author:'UBIX Editorial',content:[['','']]}:kind==='projects'?{status:'In development'}:{})}>+ New {singular}</button></div>
        {message&&<p role="status">{message}</p>}
        <input type="search" aria-label={'Search '+label} placeholder={'Search '+label.toLowerCase()} value={query} onChange={e=>setQuery(e.target.value)}/>
        <div className="records">{rows.map(row=><button className="record" key={row.slug||row.id} onClick={()=>show(row)}>
          {kind==='team' && (row.photo?<img alt="" src={row.photo}/>:<b>{row.name.split(' ').map(n=>n[0]).join('')}</b>)}
          <span>{row.name||row.title}<small>{row.name?row.title:[row.category,row.author||row.status].join(' · ')}</small></span>
          <strong>Edit ↗</strong></button>)}
          {!rows.length&&<p>No matches. Try another search.</p>}
        </div>
      </> : <>
        <button disabled={busy} onClick={()=>{if(leave())show()}}>← {label}</button>
        <div className="tools"><h1>{id?'Edit':'New'} {singular}</h1>
          <button onClick={()=>setReading(!reading)}>{reading?'Back to editor':'Preview'}</button></div>
        {reading ? <article className="proof">
          <p className="eyebrow">{item.category||item.shortRole}</p>
          <h2>{item.name||item.title}</h2><p>{item.name?item.title:item.author||item.status}</p>
          <p>{item.summary||item.responsibilities}</p><p>{item.stack}</p>
          {item.content?.map(([h,p],i)=><section key={i}><h3>{h}</h3><p>{p}</p></section>)}
        </article> :
        <form onSubmit={save}>
          <fieldset disabled={busy}>
          <div className="inputs">{Object.entries(fields).map(([key,title],index)=>{
            if(key==='bio' && id!=='ubaid-ullah')return null;
            const long=['summary','responsibilities','stack','bio'].includes(key);
            const props={value:item[key]||'',required:index<4,maxLength:long?1200:500,onChange:e=>change(key,e.target.value)};
            return <label key={key} className={long?'wide':''}>{title}{index<4?' *':''}
              {long?<textarea rows="4" {...props}/>:<input type={key==='email'?'email':title.endsWith('URL')?'url':'text'} {...props}/>}</label>
          })}</div>
          {item.content?.map((pair,i)=><div className="part" key={i}>
            <label>Section heading<input maxLength={240} value={pair[0]} onChange={e=>change('content',item.content.map((p,j)=>j===i?[e.target.value,p[1]]:p))}/></label>
            <label>Article text *<textarea required rows="7" maxLength={20000} value={pair[1]} onChange={e=>change('content',item.content.map((p,j)=>j===i?[p[0],e.target.value]:p))}/></label>
            {item.content.length>1&&<button type="button" onClick={()=>{if(confirm('Remove this section?'))change('content',item.content.filter((_,j)=>i!==j))}}>Remove section</button>}
          </div>)}
          {item.content&&<button type="button" onClick={()=>change('content',[...item.content,['','']])}>+ Add section</button>}
          <div className="tools"><span>All published fields are public.</span>
            <button className="accent" disabled={!token||busy||!dirty}>{busy?'Saving…':id?'Publish changes':'Publish '+singular}</button></div>
          {message&&<p role="alert">{message}</p>}
          </fieldset>
        </form>}
      </>}
      </section>
    </main>}
  </div>
}
