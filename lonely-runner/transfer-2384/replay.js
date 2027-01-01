{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
let stats=Array.from({length:14},()=>({bases:0,zeroA:0,meanPos:0,meanNeg:0,meanZero:0,noPositive512:0,maxFirst:0,meanMin:null,meanMax:null,signPos:0,signNeg:0}));let failures=[],allRows=[],cuts=[];
for(let B=0;B<1<<14;B++){let k=pc(B)+2;if(k<8||k>13)continue;let st=stats[k],E=[0,...positive.filter(e=>B&(1<<(e-1)))];st.bases++;
 let {out,m0,m1}=runs(B);if(!m1){st.zeroA++;continue}
 let mu=0n;for(let [j,a,b] of out)mu+=sm[j].get(b)-sm[j].get(a);
 if(mu>0n)st.meanPos++;else if(mu<0n)st.meanNeg++;else st.meanZero++;
 if(st.meanMin===null||mu<BigInt(st.meanMin.n)){st.meanMin={n:mu.toString(),r:strB(mu,Q),E}}if(st.meanMax===null||mu>BigInt(st.meanMax.n)){st.meanMax={n:mu.toString(),r:strB(mu,Q),E}}
 let wMin=E[1],neg=F(out,wMin);if(neg!==-m1*wMin)throw Error("duplicate sign identity "+JSON.stringify({E,neg,m1,wMin}));st.signNeg++;
 let first=0,value=0;for(let w=1;w<=512;w++){let z=F(out,w);if(z>0){first=w;value=z;break}}
 if(!first){st.noPositive512++;failures.push({B,E,mu:mu.toString()})}else{st.signPos++;if(first>st.maxFirst){st.maxFirst=first;st.witness={E,first,F:strB(BigInt(value),BigInt(7*D))}}}
 allRows.push({B,k,mu:mu.toString(),first,value,m1,m0})
}
let res={D,Q:Q.toString(),stats:stats.slice(8),failures:failures.slice(0,100),failureCount:failures.length};console.log(JSON.stringify(res));
{
const gcd=(a,b)=>b?gcd(b,a%b):a;let rows=allRows,D=2522520,Q=98n*BigInt(D)**2n;
const Eof=B=>[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>B&(1<<(e-1)))];
let count=0,nonzero=0,meanCases=[];
for(let row of rows){let E=Eof(row.B),mu=0n;for(let q=2;q<=14;q++){if(q%7===0||!E.slice(1).some(e=>e%q===0))continue;let g=BigInt(D/q);for(let a=1;a<q;a++)if(gcd(a,q)===1){
 let mask=0;for(let e of E){let sector=Math.floor(7*(a*e%q)/q);mask|=1<<sector}
 let missing=126&~mask;if(!(missing&64))continue;let n=0,j=0;for(let l=1;l<=6;l++)if(missing&(1<<l)){n++;if(l!==6)j=l}
 let sign=n===1?-1:n===2?1:0;if(!sign)continue;if(n===1)j=6;
 let r0=q*j%7,r1=q*(j+1)%7;mu+=BigInt(sign*(r1*r1-7*r1-r0*r0+7*r0))*g*g;count++;
 }}
 if(mu!==BigInt(row.mu))throw Error("wrap compiler mismatch "+JSON.stringify({E,mu:mu.toString(),ref:row.mu}));if(mu)nonzero++;
}
console.log(JSON.stringify({rows:rows.length,contributionCount:count,nonzero}));
}
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
let p0=new Float64Array(1<<14),p1=new Float64Array(1<<14),all=(1<<14)-1;
for(let {a,b,m}of cells){let w=b-a,U=[0];for(let J=1;J<64;J++){let l=J&-J,U0=U[J^l]|m[1+31-Math.clz32(l)];U.push(U0);let j=pc(J),sg=(j&1)?-1:1;p0[U0]+=sg*w;p1[U0]-=sg*j*w}p0[0]+=w}
for(let j=0;j<14;j++)for(let x=0;x<=all;x++)if(x&(1<<j)){p0[x]+=p0[x^(1<<j)];p1[x]+=p1[x^(1<<j)]}
let count=0,checkedBases=0,firstCounts={};for(let B=0;B<=all;B++){let k=pc(B)+2;if(k<8||k>13)continue;let {out,m0,m1}=runs(B);if(m0!==p0[all^B]||m1!==p1[all^B])throw Error("different atom counts");let found=false;for(let w=1;w<k;w++){let y=B|1<<(w-1),num=w*(7*p0[all^y]-7*m0-m1),v=F(out,w);if(num!==v)throw Error("different port value");count++;if(v>0){firstCounts[w]=(firstCounts[w]||0)+1;found=true;break}}if(!found)throw Error("positive residue absent");checkedBases++}
let samples=[];for(let bs=7;bs<=12;bs++){
 let B=(1<<(bs-1))-1,E=[0,...positive.filter(e=>B&(1<<(e-1)))],{out,m0,m1}=runs(B),P=7*E.slice(1).reduce(lcm,1);
 let sum=0n,energy=0n,signs=[0,0,0],min=0,max=0,minw=0,maxw=0;
 for(let w=0;w<P;w++){let f=F(out,w);sum+=BigInt(f);energy+=BigInt(f)**2n;signs[Math.sign(f)+1]++;if(f<min){min=f;minw=w}if(f>max){max=f;maxw=w}}
 let mu=0n;for(let [j,a,b]of out)mu+=sm[j].get(b)-sm[j].get(a);
 if(sum*Q!==mu*BigInt(P)*BigInt(7*D))throw Error("mean mismatch");
 let err=strB(energy*BigInt(P)-sum*sum,BigInt(P)**2n*BigInt(7*D)**2n);
 samples.push({E,P,signs,mean:strB(sum,BigInt(P)*BigInt(7*D)),var:err,min:strB(BigInt(min),BigInt(7*D)),minw,max:strB(BigInt(max),BigInt(7*D)),maxw});
}
if(checkedBases!==12805||count!==30000)throw Error("count mismatch");console.log(JSON.stringify({checkedBases,count,firstCounts,samples}));
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,b)=>(a%b+b)%b;
const qopts=[2,3,4,5,6,7,8,9,10,12,14,15,21,28];
let seed=1729;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function poly(r,d){return BigInt(r)*BigInt(r-d)}
// centered S_j conditional mean, numerator over 98 q^2.
function cond({q,a,j},h,z){let s=q/h,d=7*h;
 let b=mod(7*a*z-h*s*(j+1),d),c=mod(7*a*z-h*s*j,d);
 return poly(b,d)-poly(c,d)
}
let checks=0,raw=0,compressed=0;
for(let caseI=0;caseI<240;caseI++){
 let r=1+caseI%5,items=[];for(let i=0;i<r;i++){let q=qopts[rand(qopts.length)],a=1+rand(q-1);while(gcd(a,q)!==1)a=1+rand(q-1);items.push({q,a,j:1+rand(6)})}
 let P=items.reduce((L,x)=>lcm(L,x.q),1);
 let H=1;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)H=lcm(H,gcd(items[i].q,items[j].q));
 let sum=0n,cs=0n;for(let w=0;w<P;w++){sum+=items.reduce((a,x)=>a*cond(x,x.q,w),1n);raw++}
 for(let z=0;z<H;z++){cs+=items.reduce((a,x)=>a*cond(x,gcd(x.q,H),z),1n);compressed++}
 if(sum*BigInt(H)!==cs*BigInt(P))throw Error("CRT factorization mismatch "+JSON.stringify({items,P,H}));checks++;
}
console.log(JSON.stringify({checks,raw,compressed}));
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Q=98n*BigInt(D)**2n;
const grid=new Set([0,D]);for(let e=1;e<=14;e++){let h=D/(7*e);for(let t=h;t<D;t+=h)grid.add(t)}
const bp=[...grid].sort((a,b)=>a-b),cells=bp.slice(0,-1).map((a,i)=>{let b=bp[i+1],m=Array(7).fill(0);for(let e=1;e<=14;e++)m[Math.floor((e*(a+b)%(2*D))/(2*D/7))]|=1<<(e-1);return {a,b,m}});
const positive=[...Array(14)].map((_,i)=>i+1),sm=Array.from({length:7},()=>new Map());
for(let j=1;j<=6;j++)for(let t of bp){let q=D/gcd(t,D),g=BigInt(D/q),r0=q*j%7,r1=q*(j+1)%7;sm[j].set(t,g*g*BigInt(r1*r1-7*r1-r0*r0+7*r0))}
const p=(j,t,w)=>{let x=t*w%D;return 7*Math.max(0,Math.min(x-j*(D/7),D/7))-x};
function runs(B){let out=[],last=0,start=0,m0=0,m1=0;for(let {a,b,m} of cells){let miss=0,j0=0;for(let j=1;j<=6;j++)if(!(m[j]&B)){miss++;j0=j}
 let j=miss===1?j0:0;if(miss===0)m0+=b-a;if(j)m1+=b-a;
 if(last!==j){if(last)out.push([last,start,a]);last=j;start=a}
 }if(last)out.push([last,start,D]);return {out,m0,m1}}
function F(out,w){let v=0;for(let [j,a,b]of out)v+=p(j,b,w)-p(j,a,w);return v}
function strB(n,d){let a=n<0n?-n:n,b=d;while(b){let r=a%b;a=b;b=r}return (n/a)+"/"+(d/a)}
function gcdB(a,b){return b?gcdB(b,a%b):a}function lcmB(a,b){return a/gcdB(a,b)*b}
function ratio(n,d){let g=gcdB(n<0n?-n:n,d);return [n/g,d/g]}
function eq(a,b){return a[0]*b[1]===a[1]*b[0]}
function report(a){return a[0]+"/"+a[1]}
function direct(speeds){let bp=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
 for(let [n,d] of speeds){if(!n)continue;for(let j=0;d*j<=7*n;j++){let A=d*j,B=7*n,g=gcd(A,B);A/=g;B/=g;bp.set(A+"/"+B,[A,B])}}
 let xs=[...bp.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let den=xs.reduce((L,[a,b])=>lcmB(L,BigInt(b)),1n),mass=0n;
 for(let i=0;i<xs.length-1;i++){let [a,b]=xs[i],[c,d]=xs[i+1],N=a*d+c*b,M=2*b*d,mask=0;for(let [u,v] of speeds){let nn=u*N,dd=v*M,sec=Math.floor(7*(nn%dd)/dd);mask|=1<<sec}if((mask&126)===126)mass+=den/BigInt(d)*BigInt(c)-den/BigInt(b)*BigInt(a)}
 return ratio(mass,den)
}
function pR(j,r,t,v){let y=t*v%D,m=D/7,a=(j*r%7)*m,b=a+r*m;
 let length=Math.max(0,Math.min(y,Math.min(D,b))-a)+(b>D?Math.min(y,b-D):0);return 7*length-r*y
}
function FR(out,r,v){let sum=0;for(let [j,a,b]of out)sum+=pR(j,r,b,v)-pR(j,r,a,v);return sum}
let count=0,examples=[];for(let n of [6,7,10]){
 let E=Array.from({length:n+1},(_,i)=>i),B=(1<<n)-1,{out,m0,m1}=runs(B);let phi=ratio(BigInt(7*m0+m1),BigInt(7*D));
 for(let h=1;h<=14;h++)for(let v=h*15+1;v<=h*15+4;v++)if(gcd(h,v)===1){
 let F=FR(out,h%7,v),expected=ratio(phi[0]*BigInt(7*D*h*v)+BigInt(F)*phi[1],phi[1]*BigInt(7*D*h*v));
 let actual=direct([...E.map(e=>[h*e,1]),[v,1]]);if(!eq(actual,expected))throw Error("dilation mismatch "+JSON.stringify({E,h,v,F,actual:report(actual),expected:report(expected)}));count++;
 if(h===7&&v===106)examples.push({E,h,v,phi:report(phi),actual:report(actual),naive:report(direct([...E.map(e=>[e,1]),[v,h]]))})
 }}
console.log(JSON.stringify({count,examples}));
}
