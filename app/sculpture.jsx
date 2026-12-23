'use client';
import { useEffect, useRef } from 'react';

// A closed trefoil drawn from depth-sorted cross sections.
export function Sculpture() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    if (!ctx) return;
    const {sin,cos,PI,hypot} = Math;
    const curve = t => [
      sin(t) + 2*sin(2*t), cos(t) - 2*cos(2*t), -sin(3*t)
    ];
    const rings = [];
    for (let i=0; i<340; i++) {
      const t = i*2*PI/340;
      const [x,y,z] = curve(t);
      const [a,b,c] = curve(t+.001);
      const dx=a-x, dy=b-y, dz=c-z;
      const d=hypot(dx,dy), l=hypot(d,dz);
      const radius=.65+.15*cos(3*t+.6);
      const path=new Path2D();
      for(let j=0;j<=64;j++){
        const u=2*PI*j/64;
        const p=radius*cos(u), q=radius*sin(u)*dz/l;
        path.lineTo(x+(-dy*p+dx*q)/d,y+(dx*p+dy*q)/d);
      }
      path.closePath();
      rings.push({path,z,t});
    }
    ctx.setTransform(164,0,0,164,600,548);
    ctx.rotate(.36);
    ctx.clearRect(-6,-6,12,12);
    for(const {path,z,t} of rings.sort((a,b)=>a.z-b.z)){
      ctx.fillStyle='rgba(3,30,29,.17)';
      ctx.fill(path);
      ctx.strokeStyle='hsla('+(158+24*sin(t))+',95%,'+(64+16*z)+'%,'+(.64+.25*z)+')';
      ctx.lineWidth=.009;
      ctx.stroke(path);
    }
  },[]);
  return <canvas className="sculpture" ref={ref} width="1200" height="1200" aria-hidden="true" />;
}
