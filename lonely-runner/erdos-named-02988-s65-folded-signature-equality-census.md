# Opus S65: folded signature compiler, exact equality bank, and the unit-grid shortcut

Source: [actual S65 receipt](https://github.com/eliottcassidy2000/math/commit/4b25e5f8189c213149bf223c941e605f451cbd76), which includes the THM-615 Lemma 3 argument and the Fibonacci/van der Corput script. The reported Fibonacci value is a grid estimate, not a global extremality claim. An exact sum-of-speeds check gives M=13/76 for its named 13-speed Fibonacci tuple (time 21/76); no assertion that this tuple maximizes among arbitrary speeds. The finite-period analogy motivates retaining the full signed residue word instead of sampling.

## Theorem

Every 11-element U subset of {1,...,20}, with any two distinct positive odd speeds a,b, satisfies M(2U union {a,b})>=1/12, with NO bound on a,b. For the AP U={1,...,11} equality holds for every odd pair. For the remaining 167,959 cores, exactly 129 unordered odd pairs attain 1/12, on 12 distinct cores. All of these have a literal witness at a unit numerator over 24, and all other loose pairs are strictly above 1/12. The core {1,...,9,11,20} supplies 99 of the 129 equality pairs. This refutes strict-looseness of the completed board whenever the undilated core is loose. The theorem does not require covering moduli or bound the odd heights.

## Universal unit-grid shortcut

More generally take integer U with no speed divisible by q. At times j/(2q), j a unit mod 2q, every speed 2u clears threshold 1/q since u j mod q is nonzero. An odd outsider w cannot have w j=0 mod 2q. If w is not a unit mod 2q it cannot hit either dangerous residue +1,-1, and if it is a unit exactly two j are killed. Thus f odd outsiders leave a surviving unit time whenever 2f<phi(2q). For q=12, phi(24)=8, two or even three odd outsiders always leave such a time, for ANY base avoiding multiples of 12. This is a fully joint unit-grid certificate, not a conjectural finite period. Every one of the 12 loose equality cores above avoids multiples of 12. The AP upper bound is the standard pigeonhole of 12 circular points (here all 11 differences occur), so the AP row is exact.

## Exact signed interval test

Let y=2t mod1. On the closed 1/12-safe set of U retain all positive-width components in [0,1/2], by reflection. Both lifts t=y/2 and t=(y+1)/2 have the same even-core clearance; odd outsider phases at the two lifts are complementary distances. On the interior of every positive-width component the core is strictly above h=1/12, except possibly finitely many points. If M(2U union {a,b})<=h, at every such interior point one of the odd reaches is <=h and the other >=1/2-h, because neither lift can be strictly good; the same conditions hold at the endpoints by continuity. This equivalently says that a y and b y lie within distance 2h=1/6 of integers of opposite parity. Each closed interval must therefore fit one tooth for each odd speed, with opposite parity labels (the teeth have gaps). For a fixed w, record the binary signature of those integer labels over ALL positive-width components, or reject w as soon as any tooth fails containment. Longest positive interval of width W forces w<=1/(3W). Test one-dimensional odd banks up to that cutoff, then match only opposite binary signatures. No two-dimensional height enumeration is needed. Conversely a complementary signature on every positive piece forces M<=h: singleton-only safe points already have core clearance exactly h. Notice the different strictness needed for an equality census versus a mere lower bound. Singleton sites can and do certify equality.

## Exact census

All 167,960 eleven-subsets of [1,20] were processed by incremental interval intersection; no empty safe sets, exactly one without a positive interval (the AP). For the other cores the maximal cutoff on w was 304. Exactly 2,090,201 single odd rows checked, 368 signatures retained across 306 cores; opposite matching produces 129 pairs on 12 cores. Every pair has a unit witness j/24 by literal residue checks, hence exactly M=h. No large pair can attain equality outside this bank. In particular all cores containing 12 are STRICTLY loose after any two odd additions.

Replay:

```js
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
 max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function step(I,v){
 let T=[];
 for(const [a,b] of I)
  for(let k=Math.max(0,Math.floor(v*a[0]/a[1])-1);
      k<=Math.floor(v*b[0]/b[1])+1;k++){
   const A=max(a,[12*k+1,12*v]),B=min(b,[12*k+11,12*v]);
   if(cmp(A,B)<=0)T.push([A,B]);
  }
 return T;
}
function width(I){
 let W=[0,1];
 for(const [a,b] of I){
  let w=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];
  if(cmp(w,W)>0)W=w;
 }
 return W;
}
function sig(I,w){
 let s="";
 for(const [a,b] of I){
  let k=Math.floor((2*w*a[0]+a[1])/(2*a[1]));
  if(6*Math.abs(w*a[0]-k*a[1])>a[1] ||
     6*Math.abs(w*b[0]-k*b[1])>b[1])return null;
  s+=k%2;
 }
 return s;
}
let C={cores:0,deg:[],empty:[],tests:0,retained:0,withSign:0,pairs:[],cap:0};
function scan(B,I0){
 C.cores++;
 const I=I0.filter(([a,b])=>cmp(a,b)<0),W=width(I);
 if(!W[0]){C.deg.push(B);if(!I0.length)C.empty.push(B);return}
 const cap=Math.floor(W[1]/(3*W[0]));
 C.cap=Math.max(C.cap,cap);
 const bank=new Map();
 for(let w=1;w<=cap;w+=2){
  C.tests++;
  const s=sig(I,w);
  if(s!==null){
   C.retained++;
   const t=s.replace(/[01]/g,x=>x==="1"?"0":"1");
   for(const u of bank.get(t)||[])C.pairs.push([B,u,w]);
   if(!bank.has(s))bank.set(s,[]);
   bank.get(s).push(w);
  }
 }
 if(bank.size)C.withSign++;
}
function rec(B,I,i){
 if(B.length===11){scan(B,I);return}
 for(let j=i;j<=20-10+B.length;j++)rec([...B,j],step(I,j),j+1);
}
rec([],[[[0,1],[1,2]]],1);
for(const [U,a,b] of C.pairs){
 const V=U.map(v=>2*v).concat(a,b);
 if(![1,5,7,11].some(j=>V.every(v=>Math.min(v*j%24,24-v*j%24)>=2)))
   throw Error("missing unit witness");
}
console.log(C.cores,C.deg,C.empty,C.tests,C.retained,C.withSign,C.cap,C.pairs.length);
console.log(Object.fromEntries([...new Set(C.pairs.map(p=>p[0].join()))].map(s=>[s,C.pairs.filter(p=>p[0].join()===s).length])));
```

Integer cross-products stay below 2^53 in this finite bank. Independent literal pair-sum maximum enumeration of all 129 pairs also returned exactly 1/12 in all cases.

Three cross-register links: [signed cyclic position](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402), [joint erasure coding](https://github.com/eliottcassidy2000/math/commit/acfa391095987bff4120ff15d8390638cfa36a97), [adaptive interior cuts](https://github.com/eliottcassidy2000/math/commit/53cd2161f04c98ef898af7d46ea9931b52c6e4b1). The peer's literal parity-incidence bank provides the analogous reason to preserve the named global signature rather than marginal counts.

No claim of the unrestricted even-core conjecture, and no new Lean replay. Remaining cores with a multiple of 12 and heights beyond 20 still need a general argument.
