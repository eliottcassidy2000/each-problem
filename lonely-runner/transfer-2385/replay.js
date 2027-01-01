{
const gcd=(a,b)=>b?gcd(b,a%b):a,lc=(a,b)=>a/gcd(a,b)*b,gB=(a,b)=>b?gB(b,a%b):a;
const norm=(n,d)=>{let g=gB(n<0n?-n:n,d);return[n/g,d/g]},str=r=>r[0]+"/"+r[1],minus=(a,b)=>norm(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),add=(a,b)=>norm(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
function distribution(E){let D=7*E.filter(x=>x>0).reduce(lc,1);if(!Number.isSafeInteger(D))throw Error("den unsafe");
 let grid=new Set([0,D]);for(let v of E)if(v){let step=D/(7*v);for(let i=step;i<D;i+=step)grid.add(i)}
 let bp=[...grid].sort((a,b)=>a-b),f=Array(128).fill(0n);
 for(let i=0;i<bp.length-1;i++){let n=bp[i]+bp[i+1],d=2*D,mask=0;for(let e of E){let sec=Math.floor(7*(e*n%d)/d);mask|=1<<sec}f[mask]+=BigInt(bp[i+1]-bp[i])}
 return {f,D:BigInt(D)};
}
const p0=M=>(M&126)===126?1:0,ly=M=>{let miss=0;for(let q=1;q<=6;q++)if(!(M&(1<<q)))miss++;return miss===0||miss===6?10:miss===3?1:0};
function read(d,fn){return norm(d.f.reduce((s,n,M)=>s+n*BigInt(fn(M)),0n),d.D)}
function combine(a,b,fn){let sum=0n;for(let i=0;i<128;i++)if(a.f[i])for(let j=0;j<128;j++)if(b.f[j])sum+=a.f[i]*b.f[j]*BigInt(fn(i|j));return norm(sum,a.D*b.D)}
let base=[0,1,2,3,4,5,6],A=[85,204],B=[78,260],bd=distribution(base);
let res={};for(let [key,E]of [["A",A],["B",B]]){
 // pair-normalization only for the independent phase mean (common integer scaling exact).
 let g=gcd(...E),pair=distribution(E.map(v=>v/g)),actual=distribution(base.concat(E));
 res[key]={p0:read(actual,p0).map(String),ly:read(actual,ly).map(String),phi:combine(bd,pair,p0).map(String),lyphi:combine(bd,pair,ly).map(String),pair:E.map(x=>x/g)};
}
let delta=minus(res.A.p0.map(BigInt),res.B.p0.map(BigInt)),deltaInf=minus(res.A.phi.map(BigInt),res.B.phi.map(BigInt));
let lyDelta=minus(res.A.ly.map(BigInt),res.B.ly.map(BigInt)),lyInf=minus(res.A.lyphi.map(BigInt),res.B.lyphi.map(BigInt));
const paircoll=[];let pairCount=0;for(let r=1;r<=6;r++){let seen=new Map;for(let b=15;b<=260;b++)if(b%7===r)for(let a=15;a<b;a++)if(a%7===r){pairCount++;let n=a+b,d=a*b,g=gcd(n,d),key=n/g+"/"+d/g;if(seen.has(key))paircoll.push({r,first:seen.get(key),second:[a,b],key});else seen.set(key,[a,b])}}
if(paircoll.length!==1||pairCount!==3605)throw Error("pair collision census");console.log(JSON.stringify({res,delta:str(delta),deltaInf:str(deltaInf),lyDelta:str(lyDelta),lyInf:str(lyInf),pairCount,paircoll}));
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lc=(a,b)=>a/gcd(a,b)*b,gB=(a,b)=>b?gB(b,a%b):a;
const norm=(n,d)=>{let g=gB(n<0n?-n:n,d);return[n/g,d/g]},str=r=>r[0]+"/"+r[1],minus=(a,b)=>norm(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),add=(a,b)=>norm(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
function distribution(E){let D=7*E.filter(x=>x>0).reduce(lc,1);if(!Number.isSafeInteger(D))throw Error("den unsafe");
 let grid=new Set([0,D]);for(let v of E)if(v){let step=D/(7*v);for(let i=step;i<D;i+=step)grid.add(i)}
 let bp=[...grid].sort((a,b)=>a-b),f=Array(128).fill(0n);
 for(let i=0;i<bp.length-1;i++){let n=bp[i]+bp[i+1],d=2*D,mask=0;for(let e of E){let sec=Math.floor(7*(e*n%d)/d);mask|=1<<sec}f[mask]+=BigInt(bp[i+1]-bp[i])}
 return {f,D:BigInt(D)};
}
const p0=M=>(M&126)===126?1:0,ly=M=>{let miss=0;for(let q=1;q<=6;q++)if(!(M&(1<<q)))miss++;return miss===0||miss===6?10:miss===3?1:0};
function read(d,fn){return norm(d.f.reduce((s,n,M)=>s+n*BigInt(fn(M)),0n),d.D)}
function combine(a,b,fn){let sum=0n;for(let i=0;i<128;i++)if(a.f[i])for(let j=0;j<128;j++)if(b.f[j])sum+=a.f[i]*b.f[j]*BigInt(fn(i|j));return norm(sum,a.D*b.D)}
let base=[0,1,2,3,4,5,6],A=[85,204],B=[78,260],bd=distribution(base);
let res={};for(let [key,E]of [["A",A],["B",B]]){
 // pair-normalization only for the independent phase mean (common integer scaling exact).
 let g=gcd(...E),pair=distribution(E.map(v=>v/g)),actual=distribution(base.concat(E));
 res[key]={p0:read(actual,p0).map(String),ly:read(actual,ly).map(String),phi:combine(bd,pair,p0).map(String),lyphi:combine(bd,pair,ly).map(String),pair:E.map(x=>x/g)};
}
let delta=minus(res.A.p0.map(BigInt),res.B.p0.map(BigInt)),deltaInf=minus(res.A.phi.map(BigInt),res.B.phi.map(BigInt));
let lyDelta=minus(res.A.ly.map(BigInt),res.B.ly.map(BigInt)),lyInf=minus(res.A.lyphi.map(BigInt),res.B.lyphi.map(BigInt));
let ans=[];for(let d of [420,421]){let x=distribution(base.concat(A.map(v=>d*v))),y=distribution(base.concat(B.map(v=>d*v)));let actual=minus(read(x,p0),read(y,p0)),actLy=minus(read(x,ly),read(y,ly));let expected=d%420===0?deltaInf:add(deltaInf,norm(minus(delta,deltaInf)[0],minus(delta,deltaInf)[1]*BigInt(d)));let exLy=d%420===0?lyInf:add(lyInf,norm(minus(lyDelta,lyInf)[0],minus(lyDelta,lyInf)[1]*BigInt(d)));if(str(actual)!==str(expected)||str(actLy)!==str(exLy))throw Error("identity mismatch");ans.push({d,actual:str(actual),actLy:str(actLy)})}let dstar=minus(deltaInf,delta),lystar=minus(lyInf,lyDelta);console.log(JSON.stringify({ans,threshold:str(norm(dstar[0]*deltaInf[1],dstar[1]*deltaInf[0])),lythreshold:str(norm(lystar[0]*lyInf[1],lystar[1]*lyInf[0]))}));
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const D=14*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),ALL=(1<<14)-1,N=1<<14;
let grid=new Set([0,D,D/14,13*D/14]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
let bp=[...grid].sort((a,b)=>a-b),f=new Float64Array(N),w=new Float64Array(N);
for(let j=0;j<bp.length-1;j++){let a=bp[j],b=bp[j+1],mid=a+b,bin=Array(7).fill(0),c=(a>=D/14&&b<=13*D/14);
 for(let e=1;e<=14;e++)bin[Math.floor(7*(e*mid%(2*D))/(2*D))]|=1<<(e-1);
 let U=[0];f[0]+=b-a;if(c)w[0]+=b-a;
 for(let J=1;J<64;J++){let l=J&-J,u=U[J^l]|bin[1+31-Math.clz32(l)];U.push(u);let j=0;for(let m=J;m;m&=m-1)j++;f[u]+=(j&1?-1:1)*(b-a);if(c)w[u]+=(j&1?-1:1)*(b-a)}
}
for(let j=0;j<14;j++)for(let S=0;S<N;S++)if(S&(1<<j)){f[S]+=f[S^(1<<j)];w[S]+=w[S^(1<<j)]}
function literal(S){let full=0,restricted=0;for(let i=0;i<bp.length-1;i++){let a=bp[i],b=bp[i+1],hit=1;for(let e=1;e<=14;e++)if(S&(1<<(e-1)))hit|=1<<Math.floor(7*(e*(a+b)%(2*D))/(2*D));if(hit===127){full+=b-a;if(a>=D/14&&b<=13*D/14)restricted+=b-a}}return [full,restricted]}
let literalChecks=0;
let stats=Array.from({length:15},()=>({classes:0,fullDifferent:0,restrictedDifferent:0,fullMax:0,restrictedMax:0,E:null,positiveFull:0,negativeFull:0,positiveRestricted:0,negativeRestricted:0}));
function frac(n){let g=gcd(Math.abs(n),D);return n/g+"/"+D/g}
for(let t=0;t<3**6;t++){let mask=0,k=2,code=t;
 for(let r=1;r<=6;r++){let a=code%3+1;code=Math.floor(code/3);if(a&1){mask|=1<<(r-1);k++}if(a&2){mask|=1<<(r+6);k++}}
 let A=ALL^(mask|1<<6),B=ALL^(mask|1<<13);for(let z of [A,B]){let [p,r]=literal(ALL^z);if(p!==f[z]||r!==w[z])throw Error("literal mismatch");literalChecks++}let diff=f[A]-f[B],diffW=w[A]-w[B],s=stats[k];s.classes++;if(diff)s.fullDifferent++;if(diffW)s.restrictedDifferent++;if(diff>0)s.positiveFull++;if(diff<0)s.negativeFull++;if(diffW>0)s.positiveRestricted++;if(diffW<0)s.negativeRestricted++;if(Math.abs(diff)>s.fullMax){s.fullMax=Math.abs(diff);s.E=Array.from({length:14},(_,i)=>i+1).filter(e=>mask&(1<<(e-1)));}
 if(Math.abs(diffW)>s.restrictedMax)s.restrictedMax=Math.abs(diffW);
}
let results=stats.map((s,k)=>({...s,k,fullMax:frac(s.fullMax),restrictedMax:frac(s.restrictedMax)})).slice(8);
if(literalChecks!==1458||results.some(s=>s.classes!==s.fullDifferent||s.classes!==s.restrictedDifferent))throw Error("bounded collision check");console.log(JSON.stringify({D,cells:bp.length-1,literalChecks,results}));
}
