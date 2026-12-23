import {ready,request,editor,catalog,update} from '../../catalog';
const reply=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
const error=(message,status)=>reply({error:message},status);
const denied=()=>error('Sign in with the authorized UBIX account.',401);
function clean(value,limit=160) {
  if(typeof value!=='string'||value.trim().length>limit) throw Error('Check the field lengths.');
  return value.trim();
}
function validate(kind,raw) {
  const fields={
    articles:['title','summary','category','author'],
    team:['name','shortRole','title','responsibilities','bio','alias','email','photo','github','linkedin','portfolio'],
    projects:['title','category','summary','status','stack','live','github','docs']
  }[kind];
  const item={};
  for(const field of fields) {
    const value=clean(raw[field]??'', ['summary','responsibilities','stack','bio'].includes(field)?1200:500);
    if(['photo','linkedin','portfolio','github','live','docs'].includes(field)&&value){
      if(!(field==='photo' && /^\/[\w.-]+\.(webp|jpg|jpeg|png)$/i.test(value))){
        if(!/^https:\/\//i.test(value)||!URL.canParse(value)) throw Error('Use a full HTTPS address for '+field+'.');
      }
    }
    if(field==='email' && value && !/^[^\s?&#@]+@[^\s?&#@]+\.[^\s?&#@]+$/.test(value)) throw Error('Check the contact email.');
    item[field]=value;
  }
  if(fields.slice(0,4).some(k=>!item[k])) throw Error('Complete all required fields.');
  if(kind==='articles'){
    if(!Array.isArray(raw.content)||!raw.content.length||raw.content.length>80) throw Error('Add 1 to 80 article sections.');
    item.content=raw.content.map(([heading,text])=>{
      const body=clean(text,20000);
      if(!body) throw Error('Each section needs text.');
      return [clean(heading,240),body];
    });
  }
  return item;
}
export async function POST(req) {
  if(!ready) return error('Storage has not been configured.',503);
  if(!req.headers.get('content-type')?.startsWith('application/json')) return error('JSON required.',415);
  try {
    const text=await req.text();
    if(text.length>200000)return error('This entry is too long.',413);
    const {action,email,password,kind,item,id,revision}=JSON.parse(text);
    if(action==='login'){
      if(typeof email!=='string'||typeof password!=='string')return denied();
      const auth=await request('/auth/v1/token?grant_type=password',null,'POST',{email,password});
      if(!auth.ok)return auth.status===429?error('Too many attempts. Try again later.',429):denied();
      const {access_token}=await auth.json();
      if(!await editor(access_token))return denied();
      return reply({token:access_token,catalog:await catalog(true)});
    }
    const token=req.headers.get('authorization')?.match(/^Bearer (\S+)$/)?.[1];
    if(!token)return denied();
    if(action==='logout'){
      await request('/auth/v1/logout?scope=local',token,'POST');
      return reply({ok:true});
    }
    if(!await editor(token))return denied();
    if(action!=='save'||!['articles','team','projects'].includes(kind))return error('Unknown action.',400);
    const {revision:current,...data}=await catalog(true);
    const conflict=()=>error('Another edit was saved. Reload and sign in again before retrying.',409);
    if(current!==revision)return conflict();
    let entry;
    try {entry=validate(kind,item)}catch(e){return error(e.message,400)}
    const field=kind==='articles'?'slug':'id';
    const list=[...data[kind]];
    if(id){
      const i=list.findIndex(v=>v[field]===id);
      if(i<0)return conflict();
      list[i]={...entry,[field]:id};
    }else{
      const slug=(entry.title||entry.name).toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,55);
      list.unshift({...entry,[field]:kind+'-'+slug+'-'+crypto.randomUUID().slice(0,8)});
    }
    data[kind]=list;
    const saved=await update(token,current,data);
    if(!saved.ok)return error('Save failed. Check permissions and content size.',saved.status===401?401:502);
    if(!(await saved.json()).length)return conflict();
    return reply({catalog:{revision:current+1,...data}});
  }catch{return error('Could not reach the content service. Check your connection and sign in again.',503)}
}
