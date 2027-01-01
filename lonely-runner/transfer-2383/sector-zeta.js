{
function gcd(a,b){return b?gcd(b,a%b):a}
function lcm(a,b){return a/gcd(a,b)*b}
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),N=1<<14,ALL=N-1;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b);
const cell=bp.slice(0,-1).map((a,i)=>[a+bp[i+1],bp[i+1]-a]);
const caps=[null,null,null,null,null,null,null,null,[2243,5880],[1979,4004],[55,91],[66,91],[6,7],null];
let best=Array.from({length:16},()=>({mass:-1,count:0,ties:0,E:[]})),pos=JSON.parse(JSON.stringify(best)),wins=[],counts=0,terms=0;
const pop=Array.from({length:N},(_,i)=>pc(i)); 
for(let a=0;a<=14;a++){
  const sites=Array.from({length:15},(_,i)=>i-a).filter(e=>e!==0);
  const f=new Int32Array(N),J=new Int32Array(64);
  for(let [mid,w] of cell){
    let bins=new Int32Array(7);
    for(let z=0;z<14;z++){let r=((sites[z]*mid)%(2*D)+2*D)%(2*D);bins[Math.floor(r/(2*D/7))]|=1<<z}
    J[0]=0;f[0]+=w;
    for(let j=1;j<64;j++){let l=j&-j;J[j]=J[j^l]|bins[1+31-Math.clz32(l)];f[J[j]]+=(pop[j]&1)?-w:w;terms++}
  }
  for(let j=0;j<14;j++)for(let m=0;m<N;m++)if(m&(1<<j))f[m]+=f[m^(1<<j)];
  let per=Array.from({length:16},()=>({mass:-1,count:0,ties:0,E:[]}));
  for(let m=0;m<N;m++){
    // one unique window per signed set: min is -a if a>0; if a=0 then min=0.
    if(a>0&&!(m&1))continue;
    let k=pop[m]+1,v=f[ALL^m],E=[0,...sites.filter((e,z)=>m&(1<<z))].sort((a,b)=>a-b);
    if(v<0||v>D)throw Error("not probability");
    for(let row of [best[k],per[k],...(a===0?[pos[k]]:[])]){
      row.count++;if(v>row.mass){row.mass=v;row.E=E;row.ties=1}else if(v===row.mass)row.ties++;
    }
    if(caps[k]&&v*caps[k][1]>D*caps[k][0])throw Error("anchor cap fail "+JSON.stringify(E));
    counts++;
  }
  wins.push(per);
}
function rat(n){let g=gcd(n,D);return n/g+"/"+D/g}
function literal(E){let v=0;for(let [mid,w] of cell){let bits=0;for(let e of E){let r=((e*mid)%(2*D)+2*D)%(2*D);bits|=1<<Math.floor(r/(2*D/7))}if((bits&126)===126)v+=w}return v}
for(let rows of [best,pos,...wins])for(let row of rows)if(row.mass>=0&&literal(row.E)!==row.mass)throw Error("literal mismatch");
let unanch=[8,9].map(k=>{let E=Array.from({length:k},(_,i)=>i+1),v=literal(E);if(v*caps[k][1]<=D*caps[k][0])throw Error("counterexample not");return {k,E,p0:rat(v),cap:caps[k]}})
let result={D,cells:cell.length,counts,terms,best:best.map((row,k)=>({...row,k,p0:row.mass<0?null:rat(row.mass)})),pos:pos.map((row,k)=>({...row,k,p0:row.mass<0?null:rat(row.mass)})),unanch};
if(counts!==131072||terms!==423360)throw Error('count');console.log(JSON.stringify(result,null,2));
}
{
function gcd(a,b){return b?gcd(b,a%b):a}
function lcm(a,b){return a/gcd(a,b)*b}
const D=14*Array.from({length:13},(_,i)=>i+1).reduce(lcm,1),N=8192,all=N-1;
let grid=new Set([0,D]);for(let e=1;e<=13;e++){let d=D/(14*e);for(let j=0;j<=14*e;j++)if(j%14===1||j%14===13)grid.add(d*j)}
let bp=[...grid].sort((a,b)=>a-b),f=new Int32Array(N);
for(let i=0;i<bp.length-1;i++){let mid=bp[i]+bp[i+1],m=0;for(let p=1;p<=13;p++){let r=p*mid%(2*D);if(14*Math.min(r,2*D-r)>=2*D)m|=1<<(p-1)}f[m]+=bp[i+1]-bp[i]}
for(let j=0;j<13;j++)for(let m=0;m<N;m++)if(!(m&(1<<j)))f[m]+=f[m|1<<j];
let best=Array.from({length:14},()=>({mass:D+1,mask:0,ties:0}));for(let m=0;m<N;m++){let k=0;for(let z=m;z;z&=z-1)k++;let row=best[k];if(f[m]<row.mass){row.mass=f[m];row.mask=m;row.ties=1}else if(f[m]===row.mass)row.ties++}
function frac(n){let g=gcd(n,D);return n/g+"/"+D/g}
let rows=best.map((r,k)=>({...r,k,p0:frac(r.mass),P:Array.from({length:13},(_,i)=>i+1).filter(p=>r.mask&(1<<(p-1)))}));
console.log(JSON.stringify({D,cells:bp.length-1,rows,P12:frac(f[4095]),P11:frac(f[2047])},null,2));
}
