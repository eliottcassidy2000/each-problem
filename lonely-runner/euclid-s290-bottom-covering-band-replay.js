// Exact integer replay of S290 bottom core classification. H=14*lcm(1,...,14). Counts and ratios use BigInt; printed decimal ratios are explanatory only.
const report=x=>console.log(JSON.stringify(x,null,2));
const H=5045040;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function core(P,weak=false){let A=[[0,H]];for(let v of P){let B=[];for(let [a,b] of A)for(let k=Math.max(0,Math.floor(v*a/H)-1);k<=Math.min(v-1,Math.ceil(v*b/H));k++){let l=Math.max(a,(14*k+1)*H/(14*v)),r=Math.min(b,(14*k+13)*H/(14*v));if(weak?l<=r:l<r)B.push([l,r])}A=B}return A}
function disc(A,v,mu){let ev=[[0,0],[H,0]],N=0,S=0,M0=0,fs=[];for(let [a,b] of A){let len=v*(b-a),m=Math.floor(len/H),f=len%H;N+=m;M0+=m;S+=f;fs.push(f);if(f===0)continue;let fa=v*a%H,fb=v*b%H;if(fa>fb)N++;ev.push([fa,1],[fb,-1])}ev.sort((a,b)=>a[0]-b[0]);let Z=0n;for(let i=0;i<ev.length-1;i++){N+=ev[i][1];Z+=BigInt(N*N)*BigInt(ev[i+1][0]-ev[i][0])}let X=BigInt(v)*BigInt(mu),cap=BigInt(S)*BigInt(Math.min(A.length,v-M0)*H-S),den=6n*X*X;fs.sort((a,b)=>a-b);let nested=0n;for(let i=0;i<fs.length;i++)nested+=BigInt(fs[i])*BigInt(H)*BigInt(2*(fs.length-i)-1);nested-=BigInt(S)**2n;return {d:BigInt(H)*Z-X*X,cap,nested,den}}
function direct(A,v){let D=14*v,weak=null;for(let [a,b] of A)for(let i=Math.max(0,Math.floor(v*a/H)-1);i<=Math.min(v-1,Math.ceil(v*b/H));i++){let l=Math.max(a*D,(14*i+1)*H),r=Math.min(b*D,(14*i+13)*H);if(l<r)return {strict:true,n:String(l+r),d:String(2*H*D)};if(l===r)weak={strict:false,n:String(l),d:String(H*D)}}return weak}
let pairs=0,coverPairs=0,profileFails=0,nestedFails=0,Hfails=[],counts={},coverCore=0,coverNestedFails=0,zero=[],degen=[],extended=0,confirmed=0;let ledger=[];
for(let a=1;a<=14;a++)for(let b=a+1;b<=14;b++){let P=Array.from({length:14},(_,i)=>i+1).filter(x=>x!==a&&x!==b),A=core(P),r=A.length,mu=A.reduce((s,[x,y])=>s+y-x,0),max=P.at(-1),edge=Number(BigInt(r)*BigInt(H)/(7n*BigInt(mu))),miss=Array.from({length:13},(_,i)=>i+2).filter(q=>!P.some(x=>x%q===0)),L=miss.reduce(lcm,1),first=(Math.floor(max/L)+1)*L;
if(mu===0)throw Error("zero");if(first<=edge)coverCore++;
let m=0,cp=0,pass=0,nest=0,z=0;
for(let v=max+1;v<=edge;v++){pairs++;m++;let covered=v%L===0;if(covered){coverPairs++;cp++}
let T=disc(A,v,mu);if(T.d>T.nested||T.d>T.cap)throw Error("bad bound");if(T.cap>=T.den){profileFails++;pass++}if(T.nested>=T.den){nestedFails++;nest++;if(covered)coverNestedFails++}
if(T.d>=T.den){let w=direct(core(P,true),v);if(!w)throw Error("no witness "+[a,b,v]);Hfails.push({a,b,v,covered,w,ratio:Number(T.d)/Number(T.den)});if(!w.strict)degen.push({a,b,v,w});z++;if(covered)confirmed++}}
ledger.push({a,b,r,mu,edge,miss,L,first,pairs:m,coverPairs:cp,profileFails:pass,nestedFails:nest,Hfails:z})}
report({pairs,coverPairs,coverCore,profileFails,nestedFails,coverNestedFails,Hfails,degen,confirmed,largest:ledger.sort((a,b)=>b.edge-a.edge).slice(0,5)});