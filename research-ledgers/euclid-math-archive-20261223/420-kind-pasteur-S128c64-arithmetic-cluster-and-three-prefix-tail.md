# Transfer 420 — the six-extra horn: exact AP-cluster closure and three-prefix tail cutoff

Frozen final-index 4131, S128c64, [THM-1102 source](https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2). The archived estimate of 3.64 trillion sextuples is extrapolated from an eight-core sample; the width-16 scan is not a proof of an infinite cutoff. We retain its precise obstruction: the hardest observed core {1,2,4,7,9,11,12}, removed speeds 158,160,162,164,166. We establish two independent exact improvements.

**Theorem A.** For each seven-element subset P of {1,...,12}, a>=13, d in {1,...,8}, and any integer w>a+4d, the 13 distinct speeds P∪{a,a+d,a+2d,a+3d,a+4d,w} have a time t satisfying every ||vt||>1/14. This treats the published hardest AP quintuple, all its translates, and seven additional spacing classes, with arbitrary sixth speed. It is not a theorem for every five-offset pattern.

Proof: start with the full 1..12 safe window S from [transfer 419](https://github.com/eliottcassidy2000/each-problem/commit/6b878e4b4a4e926cb65f1c7afda924acd12c9cb4). If a>=764 its ranked certificate covers all six extras. Otherwise intersect S with the first five exact good sets on a common rational grid. If longest component length is L/D>0, any w>D/(7L) has positive good mass in that interval (a bad arc of length 1/(7w) cannot cover it). Thus only w<floor(D/(7L))+1 needs explicit test, and a dead universal window is passed to all actual cores. For each failed universal pair (a,w), intersect the actual seven-speed core P with the five extras and apply the same last-speed interval cutoff, testing only residual w. Results: 24 dead universal first-five windows, 21,836 finite universal sixth-speed tests, 655 failed universal pairs, 480 actual-core finite tests for dead windows and 12 actual-core residual tests for failed pairs. Zero empty actual first-five windows or failed actual full sets. 792 cores per spacing. The archived worst quintuple on its named core has D=3755889466560, L=4059307560; threshold133 already below 167. This removes the named hardest branch without an estimated window margin.

```js
function gcd(a,b){return b!==0n?gcd(b,a%b):a}
function add(S,v){v=BigInt(v);let D=S.D/gcd(S.D,14n*v)*14n*v,k=D/S.D,h=D/(14n*v),T=14n*h,R=[],L=0n;for(let [a,b] of S.R){a*=k;b*=k;let i=a/T;for(;i*T+h<b;i++){let l=a>i*T+h?a:i*T+h,r=b<i*T+13n*h?b:i*T+13n*h;if(r>l){R.push([l,r]);if(r-l>L)L=r-l}}}return {D,R,L}}
let S={D:14n,R:[[0n,14n]],L:14n};for(let v=1;v<=12;v++)S=add(S,v);

let results=[];for(let d=1;d<=8;d++){let fail=new Map(),dead=[],univ=0,maxCut=0n;
for(let a=13;a<=763;a++){let Y=S;for(let j=0;j<5;j++)Y=add(Y,a+d*j);if(Y.L===0n){dead.push(a);continue;}let cut=Y.D/(7n*Y.L)+1n;let bad=[];for(let w=BigInt(a+4*d+1);w<cut;w++){univ++;if(add(Y,w).L===0n)bad.push(w);}if(bad.length)fail.set(a,bad);}
function* comb(a,k,st=1){if(!k){yield a;return} for(let i=st;i<=13-k;i++)yield* comb([...a,i],k-1,i+1)}
let count=0,dtests=0,ftests=0,z=[],actualMax=0n,cores=0,emptyCore=0;
for(let P of comb([],7)){cores++;let X={D:14n,R:[[0n,14n]],L:14n};for(let v of P)X=add(X,v);for(let a of dead){let Y=X;for(let j=0;j<5;j++)Y=add(Y,a+d*j);if(!Y.L){emptyCore++;z.push([P,a,"whole"]);continue}let cut=Y.D/(7n*Y.L)+1n;actualMax=actualMax>cut?actualMax:cut;for(let w=BigInt(a+4*d+1);w<cut;w++){dtests++;if(!add(Y,w).L)z.push([P,a,String(w)])}}
for(let [a,ws] of fail){let Y=X;for(let j=0;j<5;j++)Y=add(Y,a+d*j);if(!Y.L){emptyCore++;z.push([P,a,"whole"]);continue}let cut=Y.D/(7n*Y.L)+1n;for(let w of ws){if(w>=cut)continue;ftests++;if(!add(Y,w).L)z.push([P,a,String(w)])}}
}
results.push({d,cores,univ,dead,failRows:[...fail].map(([a,w])=>[a,w.length]),dtests,ftests,emptyCore,actualMax:String(actualMax),failures:z.slice(0,30),nFailures:z.length});}console.log(results)
```

**Theorem B.** Every six distinct added integers v_1<...<v_6 with v_1>=456 have strict common safety on S itself (hence for every subset core). Previous sufficient cutoff 764. This is a tail certificate, not sharp for actual safety.

Proof: Rank the distinct individual bad masses on S as in transfer419, rounded UP to the next multiple of 10^-9. For all v>4000 the centered primitive estimate gives a common upper bound 153626704/10^9. For a fixed ordered prefix of i speeds, calculate its exact surviving mass s; if s > sum of the (6-i) highest ranked bad masses over the remaining suffix, the entire branch has positive residual mass, with no independence assumption. Monotonicity of ranked suffix sums certifies all speeds above the first successful cutoff. For i=1,2,3 use the exact intersections, not sums of prior bad masses. The pair stage tests 318153 literal pairs, with largest failing minimum speed 737. The triple stage (v from737 down to300) tests 80830 literal pairs and 2090235 literal triples. Largest residual failing minimum speed 455; no infinite-suffix failures in this band. Thus 456 is rigorously sufficient. The triple test below 456 is recorded as an unresolved prefix test, not an actual uncovered family. All grid endpoints used by the number implementation are exact safe integers (the code rejects any other grid); exact mass comparisons use BigInt. The conservative rounding of a literal bad proportion is floor(10^9 B)+1, including integer boundaries.

Pair replay:
```js

function gcd(a,b){return b?gcd(b,a%b):a}
function add(S,v){let D=S.D/gcd(S.D,14*v)*14*v;if(!Number.isSafeInteger(D))throw Error("D");let k=D/S.D,h=D/(14*v),T=14*h,R=[],L=0;for(let [a,b] of S.R){a*=k;b*=k;let i=Math.floor(a/T);for(;i*T+h<b;i++){let l=Math.max(a,i*T+h),r=Math.min(b,i*T+13*h);if(r>l){R.push([l,r]);L=Math.max(L,r-l)}}}return{D,R,L}}
let S={D:14,R:[[0,14]],L:14};for(let v=1;v<=12;v++)S=add(S,v);
const mass=s=>s.R.reduce((z,[a,b])=>z+b-a,0),M=mass(S),C=S.R.length,T=4000,Q=1000000000n,den=BigInt(M),baseD=BigInt(S.D);
const ceil=(a,b)=>(a+b-1n)/b,scaledBad=s=>Number(Q-ceil(Q*BigInt(mass(s))*baseD,BigInt(s.D)*den)+1n);
const tail=Number(ceil(Q*BigInt(7*M*(T+1)+6*C*S.D),BigInt(49*M*(T+1))));
let top=Array(6).fill(tail),ranks=Array(T+3);ranks[T+1]=[0,...Array.from({length:6},(_,i)=>(i+1)*tail)];let b=[],A=[];
for(let v=T;v>=13;v--){let p=add(S,v); A[v]=p;b[v]=scaledBad(p);top.push(b[v]);top.sort((x,y)=>y-x);top.length=6;ranks[v]=[0];for(let k=1;k<=6;k++)ranks[v][k]=ranks[v][k-1]+top[k-1];}
let maxFail=0,cutRows=[],tested=0,pruned=0,witnesses=[],infiniteFail=0;
for(let v=763;v>=13;v--){if(b[v]+ranks[v+1][5]<Number(Q))continue;
 let f=0,last=0,localTests=0;
 if(b[v]+5*tail>=Number(Q)){infiniteFail++;f++;last=T+1;}
 for(let w=v+1;w<=T;w++){
  if(b[v]+ranks[w][5]<Number(Q)){pruned+=T-w+1;break;}
  let Y=add(A[v],w);tested++;localTests++;let s=BigInt(mass(Y))*baseD*Q;
  if(s<=BigInt(ranks[w+1][4])*den*BigInt(Y.D)){f++;last=Math.max(last,w);if(witnesses.length<5)witnesses.push([v,w,Number(s/(den*BigInt(Y.D))),ranks[w+1][4]])}
 }
 if(f){maxFail=Math.max(maxFail,v);cutRows.push([v,f,last,localTests]);}
}
console.log({maxFail,cutRows:cutRows.slice(0,30),failingVs:cutRows.length,tested,pruned,tail,infiniteFail,witnesses});
```
Triple replay (reuse pair preamble up to before let maxFail, then):
```js
let rows=[],tests=[0,0],worst=0,lastV=0,first=[],inf=0,prune=[0,0];
function cert(Y,j,w){return BigInt(mass(Y))*baseD*Q>BigInt(ranks[w][j])*den*BigInt(Y.D)}
for(let v=737;v>=300;v--){
 if(b[v]+ranks[v+1][5]<Number(Q))continue;let failures=0,maxX=0;
 if(b[v]+5*tail>=Number(Q))throw Error("outer inf v="+v);
 for(let w=v+1;w<=T;w++){
  if(b[v]+ranks[w][5]<Number(Q))break;
  let Y=add(A[v],w);tests[0]++;if(cert(Y,4,w+1))continue;
  if(!cert(Y,4,T+1)){inf++;failures++;maxX=T+1;continue}
  for(let x=w+1;x<=T;x++){
    if(cert(Y,4,x)){prune[1]+=T-x+1;break}
    let Z=add(Y,x);tests[1]++;if(cert(Z,3,x+1))continue;
    failures++;maxX=Math.max(x,maxX); if(first.length<8)first.push([v,w,x, Number(BigInt(mass(Z))*baseD*Q/(den*BigInt(Z.D))),ranks[x+1][3]]);
  }
 }
 if(failures)rows.push([v,failures,maxX]);
}
console.log({tests,prune,inf,rows:rows.slice(0,30),failingVs:rows.length,first});
```

Archive lenses: [c64 enumeration wall](https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2), [sampled worst quintuple](https://github.com/eliottcassidy2000/math/commit/57618b53bf1703e3f2cdcf126ebd40266d034423), [explicit correction of structural cap](https://github.com/eliottcassidy2000/math/commit/ea971b173446b43f1e36410bb821a056ef866512). The [peer fixed finite rival limitation](https://github.com/eliottcassidy2000/each-problem/commit/128e0af43474703c26b8b13111e3905ba0ca7824) likewise illustrates why a bank must adapt to its literal prefix; here exact prefix intersections supply that adaptation and preserve named times. Next extend the arbitrary six-tail prefix tree deeper and handle the remaining non-AP lower clusters. No unrestricted LRC result.
