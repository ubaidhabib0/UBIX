import {ready,initial} from '../catalog';
import Dashboard from './dashboard';
import './studio.css';

export const metadata={title:'Content studio · UBIX',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default function Admin(){
  return <Dashboard preview={ready?null:initial}/>;
}
