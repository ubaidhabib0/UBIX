import projects from './projects.json';
import { leadership, publications } from './content';

// Only public project configuration. Access is enforced by Supabase Auth and RLS.
const url = process.env.UBIX_SUPABASE_URL || 'https://eptinsgaxlvermcjhdmq.supabase.co';
const key = process.env.UBIX_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_OfPEwwbmyOUDZguskCf2lw_PjhlRk3j';
export const ready = Boolean(url && key);
const endpoint = '/rest/v1/ubix_catalog?id=eq.1';
export async function request(path, token, method='GET', body) {
  if (!ready) throw Error('Storage unavailable');
  const headers = {apikey:key,'Content-Type':'application/json', Prefer:'return=representation'};
  if (token) headers.Authorization = 'Bearer ' + token;
  return fetch(url + path, {headers,method,body: JSON.stringify(body),cache:'no-store',
    redirect:'error',signal:AbortSignal.timeout(9000)});
}
export async function update(token,revision,data) {
  return request(endpoint+'&revision=eq.'+revision,token,'PATCH',{revision:revision+1,data});
}
export async function editor(token) {
  if (!token) return false;
  const response = await request('/rest/v1/rpc/ubix_editor',token,'POST',{});
  return response.ok && await response.json() === true;
}
export const initial = {articles:publications,team:leadership,projects};
export async function catalog(strict=false) {
  if (ready) {
    try {
      const response=await request(endpoint);
      if (!response.ok) throw Error('Read failed');
      const [row]=await response.json();
      return {revision:row.revision,...(row.data || initial)};
    } catch(error) {
      if (strict) throw error;
      console.error('UBIX catalog unavailable. Serving bundled content.');
    }
  }
  return {revision:0,...initial};
}
