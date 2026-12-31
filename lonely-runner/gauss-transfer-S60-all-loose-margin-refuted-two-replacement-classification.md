# S60: refutation of the all-loose margin, with complete two-replacement classification
Source [mac-mini S60 / HYP-4162](https://github.com/eliottcassidy2000/math/commit/4435dc62f5a9d346f0c2b5a338e1d843a4992e97) conjectured that all-loose twelve-speed banks (every eleven-deletion has M>1/12) satisfy M>=2/23. This is false even in a two-replacement neighborhood of AP12, and false along two infinite rays. The weaker gap at 2/25 remains compatible with every example below.

## Exact counterexample
V={1,2,3,5,7,8,9,10,11,12,17,19}. Its maximum is exactly 2/25 at 6/25 in the half-circle. All twelve deletion maxima in sorted deletion order:
1/7,4/27,3/26,1/9,3/20,1/8,3/22,1/10,3/26,1/6,2/17,2/19.
Thus every deletion has M>=1/10>1/12. This is the earlier two-lift witness from [S54](https://github.com/eliottcassidy2000/each-problem/commit/78347a750f7ceeb99823ec9e660741cfa5f6861a), now interpreted as a direct refutation of the stronger archived margin, rather than a new discovery of the vector.

## Complete exact two-replacement theorem
Among twelve DISTINCT positive speeds sharing at least ten of 1,...,12, the banks with M<2/23 are exactly:
* AP11 plus any distinct extra speed (all such banks are not all-loose).
* B1={1,2,3,4,5,6,7,8,9,11,20} plus y>20 with y mod23 in {0,10,13}.
* B2={1,2,3,4,5,6,7,8,9,10,22} plus y>22 with y mod23 in {0,11,12}.
* 25 other finite vectors (the table below except AP12).
The infinite ray wording excludes y<=20 or y<=22 respectively; those possible smaller extras are covered by the finite table. Every one of the last three categories is all-loose, and the unique minimum of their actual M is 2/25 at V above.

Proof, finite compilation: for each of 66 deletion cores C of AP12, retain the CLOSED good cells at height h=2/23 on [0,1/2], including singletons. Every core has a positive-length cell. From the S59 periodic discrepancy argument with p=4/23, sorted missing speeds x<=y must have x<=floor(2p(1-p)/((1-2p)W)) where W is longest cell length, if the full set has no CLOSED safe witness. After clipping by x, if positive cell length L remains then y<=floor(p/L). These are necessary since open bad teeth covering a closed cell also cover its interior. Enumerate x,y distinct, not in C. The exact closed clip leaves 26 distinct full banks with no point (including AP12), 11 prefixes with empty closed set (all are AP11), and just two prefixes with singleton-only set:
- omit (10,12), add20 => B1, t=7/23;
- omit (11,12), add22 => B2, t=2/23.
The singleton is killed iff the new speed's residue satisfies |a*y|_23<2, giving the stated congruences. These branches cannot be discarded as already covered merely because their intervals have no interior. Counts: 1442 first clips, 5408 second, caps 101 and 144. Candidate maximum computation uses every t=a/(v_i+v_j), i<=j, up to 1/2, because at a non-antipodal local maximum two active linear pieces have opposite slopes; at antipodal maximum i=j suffices. Same-direction ties cannot give a maximum for the positive integer speeds. On restricted intervals include the two new endpoints too.

Finite bank table: vector; M; smallest eleven-deletion M.
```
1,2,3,4,5,6,7,8,9,10,11,12 ; 1/13 ; 1/12
1,2,3,4,5,6,7,8,9,10,12,22 ; 1/12 ; 2/23
1,2,3,4,5,6,7,8,9,10,12,33 ; 3/35 ; 3/34
1,3,4,5,6,7,8,9,10,11,15,21 ; 1/12 ; 1/10
1,2,3,5,7,8,9,10,11,12,17,19 ; 2/25 ; 1/10
1,2,3,5,6,7,8,9,10,11,17,19 ; 1/12 ; 1/10
1,2,3,5,6,7,8,9,10,11,30,42 ; 1/12 ; 1/11
1,2,3,4,5,7,8,9,11,12,13,40 ; 4/47 ; 1/10
1,2,3,4,5,6,7,8,10,11,18,101 ; 3/35 ; 1/11
1,2,3,4,5,6,7,8,9,11,13,20 ; 1/12 ; 2/23
1,2,3,4,5,6,7,8,9,11,13,30 ; 1/12 ; 1/11
1,2,3,4,5,6,7,8,9,11,13,40 ; 4/47 ; 4/43
1,2,3,4,5,6,7,8,9,11,23,30 ; 1/12 ; 1/11
1,2,3,4,5,6,7,8,9,11,23,40 ; 4/47 ; 4/43
1,2,3,4,5,6,7,8,9,11,30,33 ; 1/12 ; 1/11
1,2,3,4,5,6,7,8,9,11,30,46 ; 1/12 ; 1/11
1,2,3,4,5,6,7,8,9,11,30,56 ; 5/59 ; 1/11
1,2,3,4,5,6,7,8,9,11,30,79 ; 7/82 ; 1/11
1,2,3,4,5,6,7,8,9,11,33,40 ; 4/47 ; 4/43
1,2,3,4,5,6,7,8,9,11,40,56 ; 4/47 ; 4/43
1,2,3,4,5,6,7,8,9,10,23,33 ; 3/35 ; 3/34
1,2,3,4,5,6,7,8,9,10,33,34 ; 3/35 ; 3/34
1,2,3,4,5,6,7,8,9,10,33,46 ; 4/47 ; 3/34
1,2,3,4,5,6,7,8,9,10,33,57 ; 5/58 ; 3/34
1,2,3,4,5,6,7,8,9,10,33,80 ; 7/81 ; 3/34
1,2,3,4,5,6,7,8,9,10,44,57 ; 5/58 ; 4/45
```

## Exact large-ray maximum, not just asymptotics
For B1, on the interval |t-7/23|<=1/920 the active marks are 20 (left increasing slope p=20) and 3 (right decreasing slope q=3). Other marks are at least 3/23 at t0 and perturb by at most 20/920; the two active marks perturb by no more than this, so the local cusp is exact. On the complement in the half-circle its maximum is 77/920 (finite pair-pinch replay with endpoints). For B2, radius 1/1012, active marks 1 and 22 give slopes p=1, q=22; outside maximum is 87/1012. Both outer maxima are strictly lower than 2/23.

Let k be the unique signed residue a*y mod23 in {-1,0,1}, with a=7 or2. On the right the first intersection with the added runner's increasing good distance occurs at displacement (2-k)/(23(y+q)); on the left the intersection is (2+k)/(23(y+p)). Since y>=132, the nearer winning cusp intersection lies strictly within the cited radius and its value exceeds the outside maximum. On the initial segment before that intersection the added runner is below the peak value (the initial opposite-direction descent, if any, has height |k|/23); after the intersection the core linear cusp is below that peak. Thus the maximum is the larger of the two intersection values. Comparing p,q and the three k values proves the RIGHT intersection wins for B1 and LEFT for B2, giving
 B1: M=(2y+3k)/(23(y+3)), y>=132;
 B2: M=(2y-k)/(23(y+1)), y>=132.
These values are <2/23 and >1/12 on each eligible residue, so every deletion is loose by monotonicity. The 30 eligible smaller y values are checked exactly below, each has M>2/25 and all deletions >1/12. Formula replay through y=600 checks 122 further instances, while the cusp proof supplies unbounded height. Hence the all-loose locus has an infinite accumulation sequence at 2/23 FROM BELOW and also attains the old razor edge 2/25. The all-loose margin cannot serve as the S60 peeling premise; the correct weaker gap is the remaining target.

Connections: [S59 AP6 classification](https://github.com/eliottcassidy2000/each-problem/commit/b0aceff5b7126d59a2e0b2e064c510d941ede8e2) supplies the cell bound, Cauchy's exact pair-pinch result supplies the physical maximum register. Here the zero-length cells, not just positive interval mass, carry the two unbounded families. This is the same distinction as the named support vs scalar-volume work and the archive's finite value gaps.

## Exact standalone replay (Node)
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);let g=gcd(n<0n?-n:n,d);return [n/g,d/g]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const sub=(a,b)=>F(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);
function clip(U,v){let V=[];for(let [a,b] of U){
 let start=Number(a[0]*BigInt(v)/a[1]),stop=Number(b[0]*BigInt(v)/b[1]);
 for(let j=start;j<=stop;j++){
 let L=F(23*j+2,23*v),R=F(23*j+21,23*v);
 let l=cmp(a,L)>0?a:L,r=cmp(b,R)<0?b:R;
 if(cmp(l,r)<=0)V.push([l,r])
 }}return V}
function longest(U){return U.reduce((m,[a,b])=>{let w=sub(b,a);return cmp(w,m)>0?w:m},[0n,1n])}
let fail=new Map(),border=[],counts=[0,0],caps=[0,0];
for(let a=1;a<=12;a++)for(let b=a+1;b<=12;b++){
 let C=Array.from({length:12},(_,i)=>i+1).filter(i=>i!==a&&i!==b);
 let U=[[[0n,1n],[1n,2n]]];for(let v of C)U=clip(U,v);
 let W=longest(U);if(!W[0])throw Error("zero root");
 let cap=Number(152n*W[1]/(345n*W[0]));caps[0]=Math.max(caps[0],cap);
 for(let x=1;x<=cap;x++){if(C.includes(x))continue;counts[0]++;
 let D=clip(U,x),w=longest(D);
 if(!w[0]){border.push({a,b,x,pts:D.map(([l])=>l.join("/"))});continue}
 let cap2=Number(4n*w[1]/(23n*w[0]));caps[1]=Math.max(caps[1],cap2);
 for(let y=x+1;y<=cap2;y++){if(C.includes(y))continue;counts[1]++;
 if(!clip(D,y).length){let V=[...C,x,y].sort((a,b)=>a-b);fail.set(String(V),V)}
 }}}
if(String(counts)!=="1442,5408"||String(caps)!=="101,144"||fail.size!==26||border.length!==13)throw Error("finite bank");
function val(V,a,q){return F(Math.min(...V.map(v=>{let x=v*a%q;return Math.min(x,q-x)})),q)}
// Integers here have small bounded magnitudes. Fraction comparisons use BigInt.
function max(V,L=null,R=null){let best=[0n,1n],T=new Set();
 function test(a,q){let t=F(a,q);if(L&&cmp(t,L)>0&&cmp(t,R)<0)return;let h=val(V,a,q),c=cmp(h,best);if(c>0){best=h;T=new Set([t.join("/")])}else if(c===0)T.add(t.join("/"))}
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){
  let q=V[i]+V[j];for(let a=0;a<=q/2;a++)test(a,q)
 }if(L){test(Number(L[0]),Number(L[1]));test(Number(R[0]),Number(R[1]))}
 return [best,[...T]]
}
let results=[...fail.values()].map(V=>{let M=max(V)[0],del=V.map((_,i)=>max(V.filter((_,j)=>i!==j))[0]).sort(cmp)[0];return [V,M.join("/"),del.join("/")]});
let B1=[1,2,3,4,5,6,7,8,9,11,20],B2=[1,2,3,4,5,6,7,8,9,10,22];
if(String(max(B1)[0])!=="2,23"||String(max(B2)[0])!=="2,23")throw Error("base");
if(String(max(B1)[1])!=="7/23"||String(max(B2)[1])!=="2/23")throw Error("peak");
if(String(max(B1,F(279,920),F(281,920))[0])!=="77,920"||String(max(B2,F(87,1012),F(89,1012))[0])!=="87,1012")throw Error("outside");
let checked=0,small=[];
for(let [B,a,dir] of [[B1,7,1],[B2,2,-1]])for(let y=B.at(-1)+1;y<=600;y++){
 let r=y*a%23,k=r<=11?r:r-23;if(Math.abs(k)>1)continue;let V=[...B,y],got=max(V)[0];
 if(y<132){let del=V.map((_,i)=>max(V.filter((_,j)=>j!==i))[0]).sort(cmp)[0];small.push([a,y,got.join("/"),del.join("/")]);if(cmp(got,F(2,25))<=0||cmp(del,F(1,12))<=0)throw Error("small ray")}
 else{let expected=dir===1?F(2*y+3*k,23*(y+3)):F(2*y-k,23*(y+1));if(cmp(got,expected))throw Error("ray formula");checked++}
}
console.log({counts,caps,border,results,small,checked});

```
