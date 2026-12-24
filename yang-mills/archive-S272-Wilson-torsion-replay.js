let nChecks=0,words=0;
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function tuples(q,n){let N=q**n,arr=[];for(let i=0;i<N;i++){let a=[],x=i;for(let j=0;j<n;j++){a.push(x%q);x=Math.floor(x/q)}arr.push(a)}return arr}
function cyc(q,memo=new Map()){if(memo.has(q))return memo.get(q);let p=Array(q+1).fill(0);p[0]=-1;p[q]=1;for(let d=1;d<q;d++)if(q%d===0){let a=cyc(d,memo),res=Array(p.length-a.length+1).fill(0);for(let k=p.length-a.length;k>=0;k--){let z=p[k+a.length-1];res[k]=z;for(let j=0;j<a.length;j++)p[k+j]-=z*a[j]}if(p.some(Boolean))throw Error("Phi");p=res}memo.set(q,p);return p}
for(let q of [2,3,4,5,6,8,9])for(let model of [{name:"disk",E:1,cols:[[1]],b:0,t:[]},{name:"torus",E:2,cols:[[0,0]],b:2,t:[]},{name:"RP2",E:1,cols:[[2]],b:0,t:[2]},{name:"Klein",E:2,cols:[[0,2]],b:1,t:[2]},{name:"mixed",E:3,cols:[[2,0,0],[0,3,0]],b:1,t:[2,3]}]){
 let {E,cols,b,t}=model,F=cols.length,V=tuples(q,E),Z=tuples(q,F),mod=x=>(x%q+q)%q,weight=y=>y===0?q+1:1;
 let curvature=a=>cols.map(c=>mod(c.reduce((s,x,i)=>s+x*a[i],0))),counts=new Map();for(let a of V){let key=curvature(a).join(",");counts.set(key,(counts.get(key)||0)+1)}
 let expected=q**b*t.reduce((s,d)=>s*gcd(q,d),1);if([...counts.values()].some(c=>c!==expected))throw Error("fibers");
 let Phi=cyc(q);for(let lam of V){
  let coeff=Array(q).fill(0);for(let a of V){let e=mod(lam.reduce((s,v,j)=>s+v*a[j],0)),w=curvature(a).reduce((s,y)=>s*weight(y),1);coeff[e]+=w;words++}
  let num=0;for(let z of Z){if(lam.every((v,i)=>mod(v+z.reduce((s,c,j)=>s+c*cols[j][i],0))===0))num+=z.reduce((s,x)=>s*(x===0?2:1),1)}
  coeff[0]-=q**E*num;for(let k=q-Phi.length;k>=0;k--){let z=coeff[k+Phi.length-1];for(let j=0;j<Phi.length;j++)coeff[k+j]-=z*Phi[j]}if(coeff.some(Boolean))throw Error("Fourier");nChecks++;
 }
 console.log({q,name:model.name,curvatures:counts.size,fiber:expected});
}
function dmin(code){let min=Infinity;for(let i=0;i<code.length;i++)for(let j=i+1;j<code.length;j++){let d=code[i].filter((v,k)=>v!==code[j][k]).length;min=Math.min(min,d)}return min}
const bin=[[1,0,1,1,0],[0,1,1,0,1]],ter=[[1,0,1,1,0],[0,1,1,2,0]];
let codes=[{q:4,s:[4,2],g:[bin[0],bin[1].map(x=>2*x)]},{q:6,s:[6,6],g:bin.map((r,i)=>r.map((x,j)=>(3*x+4*ter[i][j])%6))},{q:9,s:[9,9],g:ter.map(r=>r.slice(0,4))},{q:6,s:[6,2],g:[bin[0].map((x,j)=>(3*x+4*ter[0][j])%6),bin[1].map(x=>3*x)]}];
for(let c of codes){let W=[];for(let x=0;x<c.s[0];x++)for(let y=0;y<c.s[1];y++)W.push(c.g[0].map((v,i)=>(x*v+y*c.g[1][i])%c.q));c.distance=dmin(W);if(c.distance!==3)throw Error("code")}
console.log({nChecks,words,codes});if(nChecks!==2225||words!==887087)throw Error("receipt");