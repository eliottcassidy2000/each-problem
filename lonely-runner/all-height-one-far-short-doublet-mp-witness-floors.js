{
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g},pop=x=>{let n=0;while(x){x&=x-1;n++}return n};let D=14*Array.from({length:13},(_,i)=>i+1).reduce(lcm,1),N=1<<13,q=new Set([0,D]);for(let p=1;p<=13;p++)for(let j=0;j<p;j++)for(let a of [1,13])q.add((14*j+a)*D/(14*p));let b=[...q].sort((a,b)=>a-b),A=Array(N).fill(0);for(let i=0;i<b.length-1;i++){let t=b[i]+b[i+1],m=0;for(let p=1;p<=13;p++){let r=p*t%(2*D);if(Math.min(r,2*D-r)*14>=2*D)m|=1<<(p-1)}A[m]+=b[i+1]-b[i]}for(let i=0;i<13;i++)for(let m=0;m<N;m++)if(!(m>>i&1))A[m]+=A[m|1<<i];let r={};for(let m=0;m<N;m++){let k=13-pop(m);if(k<8)continue;if(!r[k]||A[m]<r[k].v)r[k]={v:A[m],P:Array.from({length:13},(_,i)=>i+1).filter(x=>m>>(x-1)&1)}}for(let x of Object.values(r))x.cap=frac(x.v,D);console.log({D,cells:b.length-1,r});
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,b)=>(a%b+b)%b,pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const gg=(a,b)=>b?gg(b,a%b):a,frac=(a,b)=>{a=BigInt(a);b=BigInt(b);let g=gg(a<0n?-a:a,b);return (a/g)+"/"+(b/g)},gt=(a,b)=>a[0]*b[1]>b[0]*a[1],CAP={9:[1271n,3528n],10:[8899n,17640n],11:[1943n,3528n],12:[238949n,388080n]};
function chart(B,g){
let D=7*[...B.slice(1),g].reduce(lcm,1),h=D/7,H=2*h,DD=2*D,bp=new Set([0,D]);for(let e of [...B,g])if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),P=0,I=[],J=[],oldA=Array(7).fill(0),oldB=Array(7).fill(0),firstA=null,firstB=null,basek=B.length+2;
for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],x=l+r,m=1;for(let e of B)m|=1<<(Math.floor(e*x/H)%7);let missing=127^m,s=pop(missing),A=Array(7).fill(0),C=Array(7).fill(0);
if(!s){P+=(r-l)*DD;}else if(s<=2){let y=mod(g*x,DD),F=(a,b)=>((missing&~((1<<a)|(1<<b)))===0?1:0),walls=[0,DD];for(let j=0;j<7;j++){let a=j*H;let b=mod(a-y,DD);walls.push(a,b);let qj=Math.floor(mod(a+y,DD)/H),pj=Math.floor(b/H);A[j]=F(j,qj)-F((j+6)%7,qj);C[j]=F(pj,j)-F(pj,(j+6)%7)}
walls=[...new Set(walls)].sort((a,b)=>a-b);let L=0;for(let j=0;j<walls.length-1;j++){let a=walls[j],b=walls[j+1],mid=a+b,p=Math.floor(mid/(2*H)),qj=Math.floor(mod(mid+2*y,2*DD)/(2*H));L+=(b-a)*F(p,qj)}P+=(r-l)*L;}
if(i===0){firstA=A;firstB=C;}else for(let j=0;j<7;j++){let a=A[j]-oldA[j],b=C[j]-oldB[j];if(a)I.push([l,j*h,a]);if(b)J.push([l,j*h,b]);}oldA=A;oldB=C;}
for(let j=0;j<7;j++){let a=firstA[j]-oldA[j],b=firstB[j]-oldB[j];if(a)I.push([0,j*h,a]);if(b)J.push([0,j*h,b]);}
let TV=I.reduce((n,e)=>n+Math.abs(e[2]),0)+J.reduce((n,e)=>n+Math.abs(e[2]),0);if(I.reduce((n,e)=>n+e[2],0)||J.reduce((n,e)=>n+e[2],0)||!Number.isSafeInteger(P))throw Error("chart");
return {D,P,I,J,TV,B,g,k:basek};}
function val(b,f){let H=(R,K)=>{let a=0;for(let [x,z,d]of R){let u=mod(K*x-z,b.D);a+=d*u*(u-b.D);}if(!Number.isSafeInteger(a))throw Error("unsafe");return BigInt(a)};let a=H(b.I,f),c=H(b.J,f+b.g),F=BigInt(f),G=BigInt(f+b.g),D=BigInt(b.D);return [BigInt(b.P)*F*G+a*G+c*F,2n*D*D*F*G]}
function direct(E){let D=7*E.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of E)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),n=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=1;for(let e of E)m|=1<<(Math.floor(e*(l+r)/(2*D/7))%7);if(m===127)n+=r-l}return [BigInt(n),BigInt(D)]}
let count={},cuts={},maxPhi={},best={},reads=0,checks=0,seed=31415;
const rand=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
for(let mask=0;mask<1<<14;mask++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)],k=B.length+2;if(k<9||k>12)continue;for(let g=1;g<=4;g++){let b=chart(B,g),[n,d]=CAP[k],D=BigInt(b.D),den=2n*D*D,P=BigInt(b.P),margin=den*n-P*d;if(margin<=0n)throw Error(["plateau",k,B,g,frac(P,den)]);let cut=Number(BigInt(b.TV)*den*d/(16n*margin))+1;cuts[k]=Math.max(cuts[k]||0,cut);count[k]=(count[k]||0)+1;
let v=[P,den];if(!maxPhi[k]||gt(v,maxPhi[k].v))maxPhi[k]={v,B,g};
for(let f=15;f<cut;f++){let v=val(b,f);reads++;if(!best[k]||gt(v,best[k].v))best[k]={v,B,g,f};}
if(rand()%73===0){let f=15+rand()%100,u=direct([...B,f,f+g]),v=val(b,f);if(gt(u,v)||gt(v,u))throw Error(["mismatch",B,g,f,frac(...u),frac(...v)]);checks++}}}
console.log({count,cuts,reads,checks,maxPhi:Object.fromEntries(Object.entries(maxPhi).map(([k,s])=>[k,{...s,v:frac(...s.v)}])),bestScanned:Object.fromEntries(Object.entries(best).map(([k,s])=>[k,{...s,v:frac(...s.v)}]))});
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,b)=>(a%b+b)%b,pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
const gg=(a,b)=>b?gg(b,a%b):a,frac=(a,b)=>{a=BigInt(a);b=BigInt(b);let g=gg(a<0n?-a:a,b);return (a/g)+"/"+(b/g)},gt=(a,b)=>a[0]*b[1]>b[0]*a[1],CAP={8:[82169n,366520n],13:[29231n,43120n]};
function chart(B,g){
let D=7*[...B.slice(1),g].reduce(lcm,1),h=D/7,H=2*h,DD=2*D,bp=new Set([0,D]);for(let e of [...B,g])if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),P=0,I=[],J=[],oldA=Array(7).fill(0),oldB=Array(7).fill(0),firstA=null,firstB=null,basek=B.length+2;
for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],x=l+r,m=1;for(let e of B)m|=1<<(Math.floor(e*x/H)%7);let missing=127^m,s=pop(missing),A=Array(7).fill(0),C=Array(7).fill(0);
if(!s){P+=(r-l)*DD;}else if(s<=2){let y=mod(g*x,DD),F=(a,b)=>((missing&~((1<<a)|(1<<b)))===0?1:0),walls=[0,DD];for(let j=0;j<7;j++){let a=j*H;let b=mod(a-y,DD);walls.push(a,b);let qj=Math.floor(mod(a+y,DD)/H),pj=Math.floor(b/H);A[j]=F(j,qj)-F((j+6)%7,qj);C[j]=F(pj,j)-F(pj,(j+6)%7)}
walls=[...new Set(walls)].sort((a,b)=>a-b);let L=0;for(let j=0;j<walls.length-1;j++){let a=walls[j],b=walls[j+1],mid=a+b,p=Math.floor(mid/(2*H)),qj=Math.floor(mod(mid+2*y,2*DD)/(2*H));L+=(b-a)*F(p,qj)}P+=(r-l)*L;}
if(i===0){firstA=A;firstB=C;}else for(let j=0;j<7;j++){let a=A[j]-oldA[j],b=C[j]-oldB[j];if(a)I.push([l,j*h,a]);if(b)J.push([l,j*h,b]);}oldA=A;oldB=C;}
for(let j=0;j<7;j++){let a=firstA[j]-oldA[j],b=firstB[j]-oldB[j];if(a)I.push([0,j*h,a]);if(b)J.push([0,j*h,b]);}
let TV=I.reduce((n,e)=>n+Math.abs(e[2]),0)+J.reduce((n,e)=>n+Math.abs(e[2]),0);if(I.reduce((n,e)=>n+e[2],0)||J.reduce((n,e)=>n+e[2],0)||!Number.isSafeInteger(P))throw Error("chart");
return {D,P,I,J,TV,B,g,k:basek};}
function val(b,f){let H=(R,K)=>{let a=0;for(let [x,z,d]of R){let u=mod(K*x-z,b.D);a+=d*u*(u-b.D);}if(!Number.isSafeInteger(a))throw Error("unsafe");return BigInt(a)};let a=H(b.I,f),c=H(b.J,f+b.g),F=BigInt(f),G=BigInt(f+b.g),D=BigInt(b.D);return [BigInt(b.P)*F*G+a*G+c*F,2n*D*D*F*G]}
function direct(E){let D=7*E.slice(1).reduce(lcm,1),bp=new Set([0,D]);for(let e of E)if(e)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b),n=0;for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],m=1;for(let e of E)m|=1<<(Math.floor(e*(l+r)/(2*D/7))%7);if(m===127)n+=r-l}return [BigInt(n),BigInt(D)]}
let count={},cuts={},maxPhi={},best={},reads=0,checks=0,seed=31415;
const rand=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
for(let mask=0;mask<1<<14;mask++){let B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)],k=B.length+2;if(k!==8&&k!==13)continue;for(let g=1;g<=4;g++){let b=chart(B,g),[n,d]=CAP[k],D=BigInt(b.D),den=2n*D*D,P=BigInt(b.P),margin=den*n-P*d;if(margin<=0n)throw Error(["plateau",k,B,g,frac(P,den)]);let cut=Number(BigInt(b.TV)*den*d/(16n*margin))+1;cuts[k]=Math.max(cuts[k]||0,cut);count[k]=(count[k]||0)+1;
let v=[P,den];if(!maxPhi[k]||gt(v,maxPhi[k].v))maxPhi[k]={v,B,g};
for(let f=15;f<cut;f++){let v=val(b,f);reads++;if(!best[k]||gt(v,best[k].v))best[k]={v,B,g,f};}
if(rand()%73===0){let f=15+rand()%100,u=direct([...B,f,f+g]),v=val(b,f);if(gt(u,v)||gt(v,u))throw Error(["mismatch",B,g,f,frac(...u),frac(...v)]);checks++}}}
console.log({count,cuts,reads,checks,maxPhi:Object.fromEntries(Object.entries(maxPhi).map(([k,s])=>[k,{...s,v:frac(...s.v)}])),bestScanned:Object.fromEntries(Object.entries(best).map(([k,s])=>[k,{...s,v:frac(...s.v)}]))});
}
