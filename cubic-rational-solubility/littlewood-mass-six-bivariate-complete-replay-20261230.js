// Mass-six bivariate certificate; exact arithmetic throughout; no network dependency.
function census(){
const mons=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]],map=Object.fromEntries(mons.map((m,i)=>[m.join(""),i]));function canon(f){let best=null;for(let sw of [0,1])for(let sx of [-1,1])for(let sy of [-1,1]){let g=Array(10).fill(0);for(let i=0;i<10;i++){let [a,b]=mons[i];g[map[(sw?[b,a]:[a,b]).join("")]]=f[i]*sx**a*sy**b}let k=g.join(",");if(best===null||k<best)best=k}return best}
let forms=new Set;function rec(f,m,i){if(i===10){if(m===0&&[6,7,8,9].some(j=>f[j])&&[3,6,7].some(j=>f[j])&&[5,8,9].some(j=>f[j]))forms.add(canon(f));return}for(let n=-m;n<=m;n++)rec(f.concat(n),m-Math.abs(n),i+1)}for(let c=1;c<=4;c++)rec([c],6-c,1);let bank=[...forms].map(k=>k.split(",").map(Number));if(bank.length!==2145)throw Error("bank")

function search(forms,H){
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), mons=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
 const ps=[5,7,11,13,17,19,23,29,31];
 const fs=[];for(let b=1;b<=H;b++)for(let a=-H;a<=H;a++)if(gcd(a,b)===1)fs.push([a,b,Math.max(Math.abs(a),b)]);
 fs.sort((x,y)=>x[2]-y[2]);
 let fmarks=fs.map(([a,b,h])=>[a,b,h,ps.map(p=>{if(b%p===0)return -1;for(let x=0;x<p;x++)if((x*b-a)%p===0)return x;throw Error("mod")})]);
 let results=[];let candidates=0,rootChecks=0;
 for(let F of forms){let deg=0;for(let j=0;j<10;j++)if(F[j])deg=Math.max(deg,mons[j][1]);let allowed=ps.map(p=>Array.from({length:p},(_,a)=>{let C=Array(4).fill(0);for(let j=0;j<10;j++){let [i,k]=mons[j];C[k]=(C[k]+F[j]*a**i)%p}if(C[deg]%p===0)return true;for(let y=0;y<p;y++){if(C.reduce((s,c,k)=>s+c*y**k,0)%p===0)return true}return false}));
 let best=null,height=H+1;
 for(let [a,b,h,mods]of fmarks){if(h>=height)break;if(mods.some((x,i)=>x>=0&&!allowed[i][x]))continue;
 let C=[0,0,0,0];for(let j=0;j<10;j++){let [i,k]=mons[j];C[k]+=F[j]*(a**i)*(b**(3-i))}
 if(C[0]===0){height=h;best=[a,b,0,1];break}
 let d=3;while(d>0&&C[d]===0)d--;if(!d)continue;
 let G=C.reduce((s,x)=>gcd(s,x),0);C=C.map(x=>x/G);
 candidates++;
 let lim=Math.min(H,height-1),A=[],B=[];for(let u=1;u<=lim;u++)if(C[0]%u===0)A.push(u);for(let v=1;v<=lim;v++)if(C[d]%v===0)B.push(v);
 for(let u of A)for(let v of B)if(gcd(u,v)===1&&Math.max(u,v,h)<height)for(let sg of [-1,1]){rootChecks++;let y=sg*u;let val=C[0]*v**3+C[1]*y*v*v+C[2]*y*y*v+C[3]*y**3;if(val===0){height=Math.max(u,v,h);best=[a,b,y,v]}}
 }
 results.push({F,best,height:best?height:null})
 }
 return {results,candidates,rootChecks};
}

let r30=search(bank,30),R=r30.results.filter(x=>!x.best).map(x=>x.F);if(R.length!==259||r30.rootChecks!==54700)throw Error("height30");
let r300=search(R,300),res=r300.results.filter(x=>!x.best).map(x=>x.F),hits=r300.results.filter(x=>x.best);
if(res.length!==248||hits.length!==11||r300.rootChecks!==17391770||Math.max(...hits.map(x=>x.height))!==63)throw Error("height300");
if(!hits.some(x=>x.F.join()==="1,-2,0,0,0,-1,-1,0,0,-1"&&x.height===63))throw Error("height sharpness");
console.log("bounded search: 1897 soluble, height max 63; 248 remaining",hits);return res;
}
function modelBank(bank){

const C=(a)=>new Map(a.map(([k,v])=>[k,BigInt(v)])),A=(a,b,k=1n)=>{let r=new Map(a);for(let [m,v]of b){let w=(r.get(m)||0n)+k*v;if(w)r.set(m,w);else r.delete(m)}return r},M=(a,b)=>{let r=new Map;for(let [k,v]of a)for(let [l,w]of b){let m=k.split("").map((x,i)=>+x+(+l[i])).join("");let z=(r.get(m)||0n)+v*w;if(z)r.set(m,z);else r.delete(m)}return r},D=(a,j)=>{let r=new Map;for(let [m,v]of a){let x=m.split("").map(Number);if(x[j]){let n=x[j]--;r.set(x.join(""),v*BigInt(n))}}return r},H=a=>{let m=[0,1,2].map(i=>[0,1,2].map(j=>D(D(a,i),j)));return A(A(M(m[0][0],A(M(m[1][1],m[2][2]),M(m[1][2],m[2][1]),-1n)),M(m[0][1],A(M(m[1][0],m[2][2]),M(m[1][2],m[2][0]),-1n)),-1n),M(m[0][2],A(M(m[1][0],m[2][1]),M(m[1][1],m[2][0]),-1n)))};
let mon=["003","102","012","201","111","021","300","210","120","030"];
const exact=(a,b)=>{if(!b||a%b)throw Error("not exact");return a/b},get=(m,k)=>m.get(k)||0n,scale=(a,k)=>A(new Map,a,k);
function invs(f){let F=C(mon.map((m,i)=>[m,f[i]]).filter(x=>x[1])),h=H(F),hp=H(A(F,h)),hm=H(A(F,h,-1n)),c3=H(h),d1=A(A(hp,hm,-1n),scale(c3,2n),-1n),d2=A(A(hp,hm),scale(h,2n),-1n);
let k=[...F][0][0],c4=exact(get(d1,k),24n*get(F,k)),tmp=A(c3,scale(F,48n*c4*c4),-1n),j=[...h][0][0],c6=exact(get(tmp,j),16n*get(h,j));
if(A(d1,scale(F,24n*c4),-1n).size||A(tmp,scale(h,16n*c6),-1n).size||A(d2,A(scale(F,-96n*c6),scale(h,-24n*c4)),-1n).size)throw Error("identity");
return [c4,c6,exact(c4**3n-c6*c6,1728n)].map(String)}

function gcdN(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function infinity(f){let r=[];for(let a=-6;a<=6;a++)for(let b=0;b<=6;b++)if(gcdN(a,b)===1&&(b||a===1)&&f[6]*a**3+f[7]*a*a*b+f[8]*a*b*b+f[9]*b**3===0)r.push([a,b,0]);return r}
function model(c4,c6){for(let a1 of [0n,1n])for(let a2 of [-1n,0n,1n])for(let a3 of [0n,1n]){let b2=a1*a1+4n*a2;if((b2*b2-c4)%24n)continue;let b4=(b2*b2-c4)/24n;if((-(b2**3n)+36n*b2*b4-c6)%216n)continue;let b6=(-(b2**3n)+36n*b2*b4-c6)/216n;if((b4-a1*a3)%2n||(b6-a3*a3)%4n)continue;return [a1,a2,a3,(b4-a1*a3)/2n,(b6-a3*a3)/4n].map(Number)}return null}
function factors(n){n=n<0n?-n:n;let ans=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){let k=0;while(n%p===0n){n/=p;k++}if(k)ans.push([p,k])}if(n>1n)ans.push([n,1]);return ans}
let bankout=[];for(let f of bank){let pts=infinity(f);if(!pts.length)continue;let inv=invs(f).map(BigInt),[c4,c6,delta]=inv;let E=model(c4,c6),scale=1n;for(let [p,e]of factors(delta))while(delta%p**12n===0n&&c4%p**4n===0n&&c6%p**6n===0n){let e2=model(c4/p**4n,c6/p**6n);if(!e2)break;c4/=p**4n;c6/=p**6n;delta/=p**12n;E=e2;scale*=p}bankout.push({f,pts,inv:inv.map(String),E,c4:String(c4),c6:String(c6),delta:String(delta),fac:factors(delta).map(x=>x.map(Number)),scale:String(scale)})}
if(bankout.length!==226||new Set(bankout.map(x=>x.E.join())).size!==128||bankout.some(x=>!x.E))throw Error("model bank");
return bankout;
}
function certifyRanks(bankout){
let models=[...new Map(bankout.map(x=>[JSON.stringify(x.E),x])).values()];

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),scale=(a,n)=>mul(a,F(n));
function atanBounds(k){let s=F(0n);for(let j=0;j<20;j++)s=add(s,F(j%2?-1n:1n,BigInt(2*j+1)*k**BigInt(2*j+1)));return [s,add(s,F(1n,41n*k**41n))]}
let a5=atanBounds(5n),a239=atanBounds(239n),piL=sub(scale(a5[0],16n),scale(a239[1],4n)),piU=sub(scale(a5[1],16n),scale(a239[0],4n));
function isqrt(n){let lo=0n,hi=1n;while(hi*hi<=n)hi*=2n;while(hi-lo>1n){let m=(lo+hi)/2n;if(m*m<=n)lo=m;else hi=m}return lo}
function expNegBounds(x){let term=F(1n),s=term,lo;for(let j=1;j<=30;j++){term=div(neg(mul(term,x)),F(BigInt(j)));s=add(s,term);if(j===29)lo=s}return [lo,s]}
const D=10n**24n,fl=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ce=(n,d)=>-fl(-n,d);
function qBounds(N){let t=isqrt(BigInt(N)*D*D),xL=div(scale(piL,2n),F(t+1n,D)),xU=div(scale(piU,2n),F(t,D));let lo=expNegBounds(xU)[0],hi=expNegBounds(xL)[1];return [fl(lo[0]*D,lo[1]),ce(hi[0]*D,hi[1])]}
function disc([a1,a2,a3,a4,a6]){let b2=a1*a1+4*a2,b4=a1*a3+2*a4,b6=a3*a3+4*a6,b8=a1*a1*a6+4*a2*a6-a1*a3*a4+a2*a3*a3-a4*a4;return -b2*b2*b8-8*b4**3-27*b6*b6+9*b2*b4*b6}
function ap(p,[a1,a2,a3,a4,a6]){let roots=new Int8Array(p),total=1;for(let i=0;i<p;i++)roots[i*i%p]++;for(let x=0;x<p;x++){let q=((x*x*x+a2*x*x+a4*x+a6)%p+p)%p,b=((a1*x+a3)%p+p)%p;if(p===2){for(let y=0;y<p;y++)if((y*y+b*y-q)%p===0)total++;continue}total+=roots[((b*b+4*q)%p+p)%p]}return p+1-total}
function coeff(E,M){let de=disc(E),a=new Int32Array(M+1),spf=new Int32Array(M+1);a[1]=1;for(let p=2;p<=M;p++)if(!spf[p]){for(let i=p;i<=M;i+=p)if(!spf[i])spf[i]=p;a[p]=ap(p,E)}for(let n=2;n<=M;n++)if(spf[n]!==n){let p=spf[n],m=n/p;if(m%p)a[n]=a[p]*a[m];else{let u=m;while(u%p===0)u/=p;let k=n/u;if(u===1)a[n]=a[p]*a[m]-(de%p?p*a[m/p]:0);else a[n]=a[k]*a[u]}}return a}
function bounds(E,N,M=5000){let a=coeff(E,M),[ql,qh]=qBounds(N),pl=D,ph=D,f=0n,l=0n;for(let n=1;n<=M;n++){pl=fl(pl*ql,D);ph=ce(ph*qh,D);let z=BigInt(a[n])*(a[n]>=0?pl:ph);f+=z;l+=fl(z,BigInt(n))}
ph=ce(ph*qh,D);let n=BigInt(M),dm=D-qh,tailF=ce(2n*ph*((n+1n)*D-n*qh)*D,dm*dm),tailL=ce(2n*ph*D,dm);
return [fl((f-tailF)*1000n,D).toString(),fl((l-tailL)*1000n,D).toString(),ql.toString(),qh.toString()]}

const piLd=fl(piL[0]*D,piL[1]),piUd=ce(piU[0]*D,piU[1]);
function expFixed(x,upper){let num=1n,den=1n,s=D;
 for(let j=1;j<=(upper?30:29);j++){num*=(-x);den*=D*BigInt(j);s+=upper?ce(D*num,den):fl(D*num,den)}
 return s}
function fastq(N){let t=isqrt(BigInt(N)*D*D),xl=fl(2n*piLd*D,t+1n),xu=ce(2n*piUd*D,t);return [expFixed(xu,false),expFixed(xl,true)]}
function Ns(x){let l=[1];for(let [p,e]of x.fac){let es=BigInt(x.c4)%BigInt(p)!==0n?[1]:p>3?[2]:Array.from({length:e-1},(_,j)=>j+2);if(!es.length)throw Error("bad exponent");l=l.flatMap(N=>es.map(a=>N*p**a))}return l.sort((a,b)=>a-b)}
function fastBounds(a,N){let M=a.length-1,[ql,qh]=fastq(N),pl=D,ph=D,f=0n,l=0n;if(ql<=0n||qh>=D||ql>qh)throw Error("q interval");
 for(let n=1;n<=M;n++){pl=fl(pl*ql,D);ph=ce(ph*qh,D);let z=BigInt(a[n])*(a[n]>=0?pl:ph);f+=z;l+=fl(z,BigInt(n))}
 ph=ce(ph*qh,D);let n=BigInt(M),dm=D-qh,tailF=ce(2n*ph*((n+1n)*D-n*qh)*D,dm*dm),tailL=ce(2n*ph*D,dm);
 return [f-tailF,l-tailL]}
let ans=[];for(let x of models){if(x.E.join()==="0,0,0,0,-108"){ans.push({E:x.E,isogeny:true});continue}let ns=Ns(x),M=Math.max(100,Math.ceil(8*Math.sqrt(Math.max(...ns)))),a=coeff(x.E,M),minF=null,minL=null,fail=[];
 for(let N of ns){let [f,l]=fastBounds(a,N);if(f<=0n||l<=0n)fail.push(N);if(minF===null||f<minF)minF=f;if(minL===null||l<minL)minL=l}
 ans.push({E:x.E,ns:ns.length,M,minF:String(minF),minL:String(minL),fail})}

if(ans.some(x=>x.fail?.length)||ans.reduce((s,x)=>s+(x.ns??0),0)!==820)throw Error("rank bank");
// Exceptional u=-108 is 3-isogenous to y²=x³+2916, Q-isomorphic to y²=x³+4.
// Rank zero of latter is proved in the reviewed mass-four theorem.
function gn(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
let ps=[5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
let bounded=bankout.map(x=>({...x,bound:ps.filter(p=>BigInt(x.delta)%BigInt(p)).reduce((g,p)=>gn(g,p+1-ap(p,x.E)),0)}));
if(bounded.filter(x=>x.bound===x.pts.length).length!==200||bounded.some(x=>x.bound<x.pts.length))throw Error("torsion gcd");
console.log("rank certificate all 128 models",ans);
return bounded;
}
function certifyTorsion(m){

const abs=x=>x<0n?-x:x;const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const isqrt=n=>{if(n<0n)throw Error("negative");let l=0n,r=1n;while(r*r<=n)r*=2n;while(r-l>1n){let m=(r+l)/2n;if(m*m<=n)l=m;else r=m}return l};
const Q=(a,b=1n)=>{if(!b)throw Error("zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function roots(A,C){let R=1n+(abs(A)>abs(C)?abs(A):abs(C)),f=x=>x*x*x+A*x+C,segments=[];if(A>=0n)segments=[[-R,R,1n]];else{let k=isqrt((-A)/3n),j=3n*k*k===-A?k:k+1n;segments=[[-R,-j,1n],[-k,k,-1n],[j,R,1n]]}let rs=new Set;for(let [l,r,s]of segments){if(l>r)continue;while(l<=r){let m=(l+r)>>1n,g=s*f(m);if(!g){rs.add(m.toString());break}if(g<0n)l=m+1n;else r=m-1n}}return [...rs].map(BigInt)}
function factors(n){n=abs(n);let ans=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){let k=0;while(n%p===0n){n/=p;k++}if(k)ans.push([p,k])}if(n>1n)ans.push([n,1]);return ans}
function addP(A,P,Qp){if(!P)return Qp;if(!Qp)return P;let [x,y]=P,[u,v]=Qp;if(eq(x,u)&&eq(y,neg(v)))return null;let s=eq(x,u)?div(add(mul(Q(3n),mul(x,x)),Q(A)),mul(Q(2n),y)):div(sub(v,y),sub(u,x));let X=sub(sub(mul(s,s),x),u),Y=sub(mul(s,sub(x,X)),y);return [X,Y]}
function orderDiv(A,P,m){let R=null;for(let i=0;i<m;i++)R=addP(A,R,P);return !R}
function torsion(r){
 let A=-27n*BigInt(r.c4),B=-54n*BigInt(r.c6),disc=4n*A**3n+27n*B*B;
 let fs=factors(disc),ys=[1n];for(let [p,k]of fs){let old=ys.slice();for(let j=1;j<=Math.floor(k/2);j++)ys.push(...old.map(x=>x*p**BigInt(j)))}ys.push(0n);
 let ts=[];let cand=0;
 for(let y of ys)for(let x of roots(A,B-y*y)){for(let k of y?[1n,-1n]:[1n]){let P=[Q(x),Q(k*y)];cand++;if(orderDiv(A,P,r.bound))ts.push([x.toString(),(k*y).toString()])}}
 return {F:r.F,A:A.toString(),B:B.toString(),bound:r.bound,inf:r.pts.length,actual:ts.length+1,ts,cand,ys:ys.length};
}

let ans=m.filter(r=>r.bound>r.pts.length).map(torsion);
if(ans.length!==26||ans.some(x=>x.actual!==x.inf)||ans.reduce((s,x)=>s+x.ys,0)!==1833||ans.reduce((s,x)=>s+x.cand,0)!==18)throw Error("torsion exact");
console.log("torsion exceptional 26",ans);
}
function certifyNoInfinity(bank,mb){
let ids=new Set(mb.map(x=>x.f.join())),rem=bank.filter(f=>!ids.has(f.join()));
let mon=[[0,0,3],[1,0,2],[0,1,2],[2,0,1],[1,1,1],[0,2,1],[3,0,0],[2,1,0],[1,2,0],[0,3,0]];
function exists(f,p,e){let q=p**e;for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++)if(x%p||y%p||z%p){let v=f.reduce((s,c,i)=>s+c*x**mon[i][0]*y**mon[i][1]*z**mon[i][2],0);if(v%q===0)return true}return false}
let ten=rem.filter(f=>!exists(f,2,2)||!exists(f,3,2)),twelve=rem.filter(f=>exists(f,2,2)&&exists(f,3,2)).map(f=>f.join()).sort();
if(rem.length!==22||ten.length!==10||JSON.stringify(twelve)!=="[\"1,-1,-1,0,0,0,-1,0,-1,1\",\"1,-1,0,0,-1,0,-1,0,0,-2\",\"1,-1,0,0,0,-1,-1,0,-1,-1\",\"1,-1,0,0,0,-1,-2,0,0,-1\",\"1,-1,0,0,0,-1,1,0,0,-2\",\"1,-1,0,0,0,0,1,-1,0,-2\",\"1,0,0,-1,0,0,-1,0,1,-2\",\"1,0,0,0,-1,1,-2,0,0,-1\",\"1,0,0,1,0,1,-1,-1,0,1\",\"2,-1,0,0,0,0,1,-1,0,1\",\"2,0,0,0,-1,0,-1,-1,0,-1\",\"2,0,0,0,0,1,-1,-1,0,1\"]")throw Error("no-infinity bank");
console.log("local obstructions 10",ten,"twelve closed by previous flexless proof",twelve);
// The latter twelve are independently insoluble by the previous exact 4-Jacobian torsor theorem.
}
let bank=census(),mb=modelBank(bank);certifyNoInfinity(bank,mb);let b=certifyRanks(mb);certifyTorsion(b);
console.log("All 248 remaining insoluble, exact-degree3 bivariate mass6 complete");
