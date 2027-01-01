// Node.js standalone exact / interval-certified replay for transfer 2389.
// All integer grid weights are exact; outer masses use BigInt.
const mem=new Map(),store=(k,v)=>mem.set(k,v),load=k=>mem.get(k),text=x=>console.log(JSON.stringify(x));
{
const E=[0,2,4,6,8,9,10,11,12,14,16,18],k=E.length,N=1<<k;
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b, D=7*Array.from({length:18},(_,i)=>i+1).reduce(lcm,1), Z=2*D, S=Z/7,mod=(a,b)=>(a%b+b)%b;
let grid=new Set([0,D]);for(let e=1;e<=18;e++)for(let t=D/(7*e);t<D;t+=D/(7*e))grid.add(t);
let bp=[...grid].sort((a,b)=>a-b), phi=Array(N).fill(0n),local=new Float64Array(N),component=new Float64Array(N),weighted=new Float64Array(N),trans=new Uint8Array(N),first=new Uint8Array(N),prev=new Uint8Array(N),pop=new Uint8Array(N),bmask=new Uint8Array(N),fmask=new Uint8Array(N),valid=[];
for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);
for(let s=2;s<N;s+=2)if(pop[s]>=2&&pop[s]<=k-2)valid.push(s);
for(let c=0;c<bp.length-1;c++){local.fill(0);trans.fill(0);let firstCell=true;let u=bp[c],v=bp[c+1],y=u+v,base=E.map(e=>1<<Math.floor(mod(e*y,Z)/S));let ev=[{x:0,e:0},{x:Z,e:0}];
 for(let e of E.slice(1))for(let j=0;j<7;j++)ev.push({x:mod(j*S-e*y,Z),e});ev.sort((a,b)=>a.x-b.x);
 for(let s=1;s<N;s++){let bit=s&-s,idx=31-Math.clz32(bit);bmask[s]=bmask[s^bit]|base[idx]}
 for(let z=0;z<ev.length-1;z++){if(ev[z].x===ev[z+1].x)continue;let x=ev[z].x+ev[z+1].x,ff=E.map(e=>1<<Math.floor(mod(2*e*y+x,2*Z)/(2*S))),weight=(v-u)*(ev[z+1].x-ev[z].x);
 for(let s=2;s<N;s+=2){let bit=s&-s,idx=31-Math.clz32(bit);fmask[s]=fmask[s^bit]|ff[idx]}
 for(let s of valid){let hit=Number((bmask[(N-1)^s]|fmask[s])===127);if(hit)local[s]+=weight;if(firstCell){first[s]=hit;prev[s]=hit}else{let change=Number(prev[s]!==hit);trans[s]+=change;if(change){if(!ev[z].e)throw Error('nonphysical');weighted[s]+=D/(7*ev[z].e)}prev[s]=hit}}firstCell=false;
 }for(let s of valid){if(!Number.isSafeInteger(local[s]))throw Error('local precision');phi[s]+=BigInt(local[s]);if(prev[s]!==first[s])throw Error('wrap');component[s]+=(v-u)*trans[s]}}
let den=2n*BigInt(D)**2n;let rows=valid.map(s=>[s,phi[s],pop[s]]).sort((a,b)=>a[1]>b[1]?-1:a[1]<b[1]?1:0);let by=[];for(let r=2;r<=k-2;r++){let row=rows.find(a=>a[2]===r);let gg=(a,b)=>b?gg(b,a%b):a,g=gg(row[1],den);by.push({r,mask:row[0],frac:[String(row[1]/g),String(den/g)],value:Number(row[1])/Number(den),shift:E.filter((e,i)=>row[0]>>i&1)})}
store('s7frozenWeighted',{E,D,den:String(den),rows:rows.map(a=>[a[0],String(a[1]),a[2]]),by,grid:bp.length,components:Array.from(component),weighted:Array.from(weighted)});let [qn,qd]=[14873n,24696n],maxD=0n,who=0; for(let [s,n,r] of rows){let diff=qn*den-qd*n;let cut=1n;while(8n*BigInt(D/7)*cut*cut*diff<=BigInt(weighted[s])*qd*den)cut++;if(cut>maxD){maxD=cut;who=s}}text({maxD:String(maxD),who,shift:E.filter((e,i)=>who>>i&1),component:component[who]/(2*D),weighted:weighted[who]/(D/7)});
}
{
const E=[0,2,4,6,8,9,10,11,12,14,16,18],k=12,N=1<<k;
const gcd=(a,b)=>b?gcd(b,a%b):a-b+b, mod=(a,b)=>(a%b+b)%b;
const Qscale=1000000000000, pop=new Uint8Array(N),valid=[],bm=new Uint8Array(N),fm=new Uint8Array(N);
for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);
for(let s=2;s<N;s+=2)if(pop[s]>=2&&pop[s]<=10)valid.push(s);
function bank(d){
 let A=E.map(e=>d*e),B=E.map(e=>d*e+1),dots=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
 for(let e of A.concat(B.slice(1)))if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e),a=j/g,b=7*e/g;dots.set(a+"/"+b,[a,b])}
 let bp=[...dots.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),lo=new Float64Array(N),hi=new Float64Array(N);
 for(let z=0;z<bp.length-1;z++){let [a,b]=bp[z],[c,f]=bp[z+1],p=a*f+c*b,q=2*b*f;
 let nn=BigInt(c*b-a*f)*BigInt(Qscale),dd=BigInt(b*f),w=Number(nn/dd),ww=w+Number(nn%dd!==0n);
 let bb=A.map(e=>1<<Math.floor(7*mod(e*p,q)/q)),ff=B.map(e=>1<<Math.floor(7*mod(e*p,q)/q));
 for(let s=1;s<N;s++){let bit=s&-s,i=31-Math.clz32(bit);bm[s]=bm[s^bit]|bb[i];fm[s]=fm[s^bit]|ff[i]}
 for(let s of valid)if((bm[N-1-s]|fm[s])===127){lo[s]+=w;hi[s]+=ww}
 }
 let best=valid.reduce((a,b)=>hi[a]>=hi[b]?a:b),minlo=Math.max(...valid.map(s=>lo[s]));let rows=valid.filter(s=>hi[s]>=minlo).map(s=>({s,lo:lo[s],hi:hi[s],shift:E.filter((e,i)=>s>>i&1)}));
 return {d,cells:bp.length-1,best,lo:minlo,hi:hi[best],rows}
}
let out=[];for(let d=2;d<=15;d++){let r=bank(d);out.push(r);if(r.hi>Qscale*.60224)text(r)}store("s7finiteRaw",out);text(out);
}
{
const E=[0,2,4,6,8,9,10,11,12,14,16,18],N=4096,SCALE=1000000000000n,gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,b)=>(a%b+b)%b, R=load("s7frozenWeighted"), D=BigInt(R.D), den=BigInt(R.den), target=[573537906366n,1000000000000n];let out=[];
function candidates(d){let t=BigInt(d);return R.rows.filter(([s,n])=>{let diff=target[0]*den-target[1]*BigInt(n);return 8n*(D/7n)*t*t*diff<=BigInt(R.weighted[s])*target[1]*den&&2n*D*t*diff<=BigInt(R.components[s])*target[1]*den}).map(x=>x[0])}
for(let d=16;;d++){let cand=candidates(d);if(!cand.length){out.push({d,candidates:0});break}
let A=E.map(e=>d*e),B=E.map(e=>d*e+1),dots=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
for(let e of A.concat(B.slice(1)))if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e),a=j/g,b=7*e/g;dots.set(a+"/"+b,[a,b])}
let bp=[...dots.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),hi=new Float64Array(cand.length),U=new Uint16Array(7),V=new Uint16Array(7);
for(let i=0;i<bp.length-1;i++){let [a,b]=bp[i],[c,f]=bp[i+1],p=a*f+c*b,q=2*b*f,nn=BigInt(c*b-a*f)*SCALE,dd=BigInt(b*f),w=Number((nn+dd-1n)/dd);U.fill(0);V.fill(0);
for(let j=0;j<12;j++){U[Math.floor(7*mod(A[j]*p,q)/q)]|=1<<j;V[Math.floor(7*mod(B[j]*p,q)/q)]|=1<<j}
for(let j=0;j<cand.length;j++){let s=cand[j],ok=true;for(let c=0;c<7;c++)if(((U[c]&~s)|(V[c]&s))===0){ok=false;break}if(ok)hi[j]+=w}
}
let max=Math.max(...hi);if(BigInt(max)>=target[0])throw Error("candidate exceeds known max d="+d+" max="+max);out.push({d,candidates:cand.length,cells:bp.length-1,max})}
text(out);store("s7tailRows",out);
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const gcdB=(a,b)=>b?gcdB(b,a%b):a,norm=(n,d)=>{let g=gcdB(n<0n?-n:n,d);return [n/g,d/g]},str=x=>x[0]+"/"+x[1],cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const mod=(a,b)=>(a%b+b)%b;
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Z=2*D,sector=Z/7,Fden=BigInt(2*D*D);
let grid=new Set([0,D]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
let bp=[...grid].sort((a,b)=>a-b);
function seam(B,A){
 let phi=0,terms=new Map(),segments=0;
 function push(a,j,t,c){let key=a+","+j+","+t;terms.set(key,(terms.get(key)||0)+c)}
 for(let ci=0;ci<bp.length-1;ci++){let u=bp[ci],v=bp[ci+1],x=u+v,base=0;for(let b of B)base|=1<<Math.floor(mod(b*x,Z)/sector);
 let ev=[];for(let a of A)for(let j=0;j<7;j++)ev.push({a,j,y:mod(j*sector-a*x,Z)});
 ev.sort((x,y)=>x.y-y.y);ev.push({a:0,j:0,y:Z});
 if(ev[0].y!==0)throw Error("anchor");
 for(let z=0;z<ev.length-1;z++){let L=ev[z],R=ev[z+1];if(R.y===L.y)continue;let y=L.y+R.y,mask=base;
 for(let a of A)mask|=1<<Math.floor(mod(2*a*x+y,2*Z)/(2*sector));
 if(mask!==127)continue;
 phi+=(v-u)*(R.y-L.y);segments++;
 push(R.a,R.j,v,1);push(R.a,R.j,u,-1);push(L.a,L.j,v,-1);push(L.a,L.j,u,1);
 }}
 let rows=[...terms].filter(([_,c])=>c).map(([key,c])=>[...key.split(",").map(Number),c]),L1=rows.reduce((s,x)=>s+Math.abs(x[3]),0);
 for(let a of A)if(rows.filter(x=>x[0]===a).reduce((s,x)=>s+x[3],0)!==0)throw Error("not balanced");
 if(phi<0||BigInt(phi)>Fden)throw Error("measure");
 function actual(M){
 let coeff=new Map(A.map(a=>[a,0n]));
 for(let [a,j,t,c] of rows){let r=mod((M+a)*t-j*(D/7),D);coeff.set(a,coeff.get(a)+BigInt(c)*BigInt(r)*BigInt(r-D))}
 let N=BigInt(phi),den=1n;
 for(let [a,c]of coeff){if(!c)continue;
 let m=BigInt(M+a);N=N*m+c*den;den*=m;let g=gcdB(N<0n?-N:N,den);N/=g;den/=g}
 return norm(N,Fden*den)
 }
 return {phi:norm(BigInt(phi),Fden),L1,segments,terms:rows.length,actual};
}
function direct(E){let dots=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e),a=j/g,b=7*e/g;dots.set(a+"/"+b,[a,b])}let pts=[...dots.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let den=pts.reduce((L,[a,b])=>L/gcdB(L,BigInt(b))*BigInt(b),1n),mass=0n;for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],X=a*d+c*b,Y=2*b*d,mask=0;for(let e of E)mask|=1<<Math.floor(7*mod(e*X,Y)/Y);if(mask===127)mass+=den/BigInt(d)*BigInt(c)-den/BigInt(b)*BigInt(a)}return norm(mass,den)}


const E=[0,2,4,6,8,9,10,11,12,14,16,18].map(e=>5*e+Number(e===9||e===11));let v=direct(E);if(str(v)!=="1163479/2028600")throw Error("winner");text({E,v:str(v)});
}
const R=load("s7frozenWeighted"),F=load("s7finiteRaw"),T=load("s7tailRows");
if(R.rows.length!==2035||R.by[0].frac.join("/")!=="14085881/24893568"||R.rows[0][0]!==160||R.rows[0][1]===R.rows[1][1])throw Error("frozen maximum");
if(F.length!==14||F.some(x=>x.rows.length!==1||x.rows[0].s!==160))throw Error("finite maxima");
const winner=F.find(x=>x.d===5);
if(F.some(x=>x.d!==5&&x.hi>=winner.lo)||T.at(-1).d!==44||T.at(-1).candidates!==0)throw Error("global maximum");
text({finiteComparisons:14*2035+T.reduce((a,b)=>a+b.candidates,0),directWallCells:F.reduce((a,b)=>a+b.cells,0)+T.reduce((a,b)=>a+(b.cells||0),0),winningMask:160,d:5});