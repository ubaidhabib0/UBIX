import {catalog} from '../catalog';
import Dashboard from './dashboard';
import './studio.css';

export const metadata={title:'Content studio · UBIX',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function Admin(){
  try {
    await catalog(true);
  } catch {
    return <main className="cms"><div className="login"><h1>Editor temporarily unavailable</h1><p>The content database could not be reached. Please retry shortly.</p><a href="/">Back to UBIX</a></div></main>;
  }
  return <Dashboard preview={null}/>;
}
