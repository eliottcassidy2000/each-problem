"use strict";
// Run with node. The coverage scan is deliberately exhaustive; no network needed.
const M=12, max=2*3**M, seen=new Uint8Array(max+1);
const depth=Array.from({length:M+1},()=>new Int32Array(36));
const tr=Array.from({length:4},(_,sym)=>Array.from({length:36},(_,j)=>{
  let order=j>=18?1:0,k=j%18,A=Math.floor(k/6),B=Math.floor(k/2)%3,C=k%2,a=sym>>1,b=sym&1;
  if(order)[a,b]=[b,a];let q=order*18;
  return [q+(a?2:1)*6+B*2+C,(B!==0||a)?q+A*6+(b?2:1)*2+C:-1,(C!==0||b)?q+A*6+B*2+1:-1];
}));
const terminal=[0,1,2,3,6,7,8,9,20,21,26,27];
const vis=Array(M+1).fill(0),mx=Array(M+1).fill(0);
depth[0][0]=1;depth[0][18]=1;
function visit(d,last){
  let a=depth[d];vis[d]++;
  if(d===0||last!==3){let h=0;for(let j of terminal)h+=a[j];if(!(h&1)||h>max)throw Error("bad H");seen[h]=1;mx[d]=Math.max(mx[d],h)}
  if(d===M)return;
  let b=depth[d+1];
  for(let s=d===0?1:0;s<4;s++){
    if(d===M-1&&s===3)continue;
    b.fill(0);let tt=tr[s];
    for(let j=0;j<36;j++){let v=a[j];if(v){let [x,y,z]=tt[j];b[x]+=v;if(y>=0)b[y]+=v;if(z>=0)b[z]+=v}}
    visit(d+1,s);
  }
}
visit(0,-1);
let miss=3;for(;miss<=max;miss+=2)if(miss!==7&&miss!==21&&!seen[miss])break;
let count=seen.reduce((a,b)=>a+b,0);
if(vis.reduce((a,b)=>a+b,0)!==13631488||count!==200235||miss!==230521||mx[M]!==744405)throw Error("unexpected coverage");
console.log({vis,mx,count,miss});
// Small periodic pump search.
let p0=new Float64Array(36),q0=new Float64Array(36);
p0[0]=p0[18]=1;for(let j of terminal)q0[j]=1;
function f(a,s){let b=new Float64Array(36);for(let j=0;j<36;j++)if(a[j])for(let k of tr[s][j])if(k>=0)b[k]+=a[j];return b}
function g(b,s){let a=new Float64Array(36);for(let j=0;j<36;j++)for(let k of tr[s][j])if(k>=0)a[j]+=b[k];return a}
function dot(a,b){let s=0;for(let j=0;j<36;j++)s+=a[j]*b[j];return s}
let P=[],Q=[],blocks=[];
function gen(a,w,d,forward){(forward?P:Q).push([w,a]);if(d===5)return;for(let s=0;s<4;s++)gen((forward?f:g)(a,s),forward?w+s:s+w,d+1,forward)}
gen(p0,"",0,true);gen(q0,"",0,false);
for(let i=0;i<4;i++)for(let j=0;j<4;j++)blocks.push(""+i+j);
let hits=0,partial=0,goal=new Set([9,37,149,597,2389]);
for(let [w,a] of P){
  let qs=Q.map(([v,b])=>[v,b,dot(a,b)]).filter(q=>goal.has(q[2])&&w.length+q[0].length<=9);
  if(!qs.length)continue;
  for(let B of blocks){
    let a1=a;for(let c of B)a1=f(a1,+c);
    let qq=qs.filter(([v,b,h])=>dot(a1,b)===4*h+1);
    partial+=qq.length;if(!qq.length)continue;
    let a2=a1;for(let c of B)a2=f(a2,+c);qq=qq.filter(([v,b,h])=>dot(a2,b)===16*h+5);
    if(!qq.length)continue;
    let a3=a2;for(let c of B)a3=f(a3,+c);qq=qq.filter(([v,b,h])=>dot(a3,b)===64*h+21);hits+=qq.length;
  }
}
if(partial!==748||hits!==0)throw Error("unexpected pump replay");
console.log({partial,hits});
