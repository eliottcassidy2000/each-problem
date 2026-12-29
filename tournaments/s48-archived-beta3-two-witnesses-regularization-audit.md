# S48 archive audit: all five rank-two H3 witnesses lose exactly one generator under regularization

Historical [Kind-pasteur S48](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-117-from-kind-pasteur-2026-03-09-kind-pasteur-s48-session-clos.md) reported β3=2 at eight and nine vertices. We independently reconstructed its four eight-vertex witnesses from the exact [source seed/trial program](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/beta3_lean.py) and [trial output](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/beta3_lean.out), and the [nine-vertex explicit mask](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/beta3_n9_analysis.out). The actual archive enumerator uses a visited mask, so these are distinct-vertex findings.

**Exact integral audit.** Each of these five tournaments has distinct-path H3 ≅ Z², but regular GLMY H3 ≅ Z. The natural inclusion of distinct-path into regular-path homology is an integral surjection with primitive rank-one kernel. Thus none of the archived five counterexamples refutes β3≤1 in the regular convention. The conclusion is stronger than a rational rank comparison: all relevant raw stacks have complete unit-column eliminations, so the groups are free and the rank-one image is primitive in every characteristic. This does not prove the unrestricted regular β3 bound.

## Named witness table

Using bits for arcs i→j (i<j) in lexicographic order, the exact recovered masks and raw ranks are:
```json
[{"trial":973,"bits":"192006326","d":true,"r":[250,189,146],"t":[552,499,440],"beta":2},{"trial":973,"bits":"192006326","d":false,"r":[304,237,194],"t":[1016,931,865],"beta":1},{"trial":1179,"bits":"171486820","d":true,"r":[270,181,133],"t":[612,507,420],"beta":2},{"trial":1179,"bits":"171486820","d":false,"r":[330,227,179],"t":[1140,920,818],"beta":1},{"trial":1202,"bits":"68776434","d":true,"r":[270,181,133],"t":[612,507,420],"beta":2},{"trial":1202,"bits":"68776434","d":false,"r":[330,227,179],"t":[1140,920,818],"beta":1},{"trial":2064,"bits":"110016568","d":true,"r":[250,189,146],"t":[552,499,440],"beta":2},{"trial":2064,"bits":"110016568","d":false,"r":[304,237,194],"t":[1016,931,865],"beta":1}]
```
For the nine-site parent 68061547151 the distinct raw counts (A3,D3rank; A4,D4rank,F4rank) are (402,285;1044,908,793); the regular counts are (471,343;1743,1540,1413). Its deletion of vertex 7 is one of the distinct rank-two eight-site types and also has regular H3=Z.

Inclusion comparison: in raw regular D4 stack F means forbidden rows and N means repeated-vertex allowed rows. The old distinct allowed rows of regular parent boundaries have rank rank(D4_reg)−rank([F;N]); subtract the distinct old boundary rank rank(D4_dist)−rank(F_dist). This is the exact inclusion kernel dimension, as in the earlier [four-stack deletion formula](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece). The checked ranks are
```json
[{"trial":973,"bits":"192006326","d":[552,499,440],"r":[1016,931,865],"s":871,"kernel":1,"image":1},{"trial":1179,"bits":"171486820","d":[612,507,420],"r":[1140,920,818],"s":832,"kernel":1,"image":1},{"trial":1202,"bits":"68776434","d":[612,507,420],"r":[1140,920,818],"s":832,"kernel":1,"image":1},{"trial":2064,"bits":"110016568","d":[552,499,440],"r":[1016,931,865],"s":871,"kernel":1,"image":1},{"trial":1946,"bits":"68061547151","d":[1044,908,793],"r":[1743,1540,1413],"s":1424,"kernel":1,"image":1}]
```
Each image has rank one mod every prime, so the index in the free rank-one regular group is one: otherwise some prime divides the index and reduces the image to zero. All maps are induced by the legitimate chain inclusion (a distinct raw path is regular, and faces remain distinct).

## Twelve-term repeated-path killers

The following regular four-chains in the two distinct eight-site types have allowed *distinct* boundaries, each of which is a primitive nonzero distinct homology class and becomes a boundary in regular GLMY. Paths are strings of vertex labels. These are raw signed chains; the regularized alternating boundary drops consecutive equalities, and the resulting boundary has no forbidden or repeated-vertex terms.
```json
[{"trial":973,"bits":"192006326","regularFourChain":[["43751",1],["43251",-1],["40251",1],["43671",1],["40671",-1],["40371",1],["43641",-1],["40641",1],["40364",-1],["40324",1],["43241",1],["40241",-1]],"distinctThreeCycle":[["3751",1],["4751",-1],["4371",-1],["4375",1],["3251",-1],["4325",-1],["0251",1],["4051",1],["4025",1],["3671",1],["4367",1],["0671",-1],["4067",-1],["0371",1],["4031",-1],["4037",1],["3641",-1],["0641",1],["0364",-1],["4036",-1],["0324",1],["4032",1],["3241",1],["0241",-1]]},{"trial":1179,"bits":"171486820","regularFourChain":[["16715",1],["10715",-1],["16215",-1],["14215",1],["14315",-1],["10315",1],["15421",1],["15431",-1],["15031",1],["15621",-1],["15671",1],["15071",-1]],"distinctThreeCycle":[["6715",1],["1675",-1],["0715",-1],["1075",1],["6215",-1],["1625",1],["4215",1],["1425",-1],["4315",-1],["1435",1],["0315",1],["1035",-1],["5421",1],["1542",1],["5431",-1],["1543",-1],["5031",1],["1503",1],["5621",-1],["1562",-1],["5671",1],["1567",1],["5071",-1],["1507",-1]]}]
```
The killers were obtained by reducing the forbidden/repeated row stack while transporting the full raw boundary and four-chain. A direct elimination against distinct D4 gives a nonzero residual with a unit coordinate in each case. The unit echelon basis makes that residue coordinate an integer functional on the boundary quotient, hence detects a primitive element. The rank comparison above then shows each killer generates the entire inclusion kernel.

The archived all-good eight-site trial 1179 in the distinct convention has all eight deletion β3=0, but regular deletion β3 values [0,1,0,0,0,1,0,0]. Those two positive regular cards both include primitively. The 973 type and nine-site witness have every positive regular card including primitively as well (explicit stack ranks: 904 for deletions 0,1 of 973; 875 for deletions 1,5 of 1179; 1478 for deletions 0,2,7 of 1946). The underlying archived rank-two finding is correct in its convention; changing the allowed paths changes both the parent ranks and the marked deletion law.

The regular β3≤1 question remains a separate open problem; this audit does not overturn any actual distinct counterexample. It explains exactly which additional boundaries caused the discrepancy.

## Exact rank replay

The following unit-column algorithm is the one used for the table. No numerical tolerance, floating rank, or prime-specific operation.
```js
function calc(A,k,del=-1,distinct=true){let n=A.length,V=Array.from({length:n},(_,i)=>i).filter(i=>i!==del),B=new Map,F=new Map,N=new Map(),nonunit=0,allowed=0;const e=(x,y)=>(A[x]>>y)&1,enc=p=>p.reduce((a,v)=>16*a+v,1);function add(x,i,a){let b=(x.get(i)||0)+a;if(b)x.set(i,b);else x.delete(i)}function reduce(x,B){for(let [a,b] of B){let c=x.get(a)||0;if(c)for(let[j,v]of b)add(x,j,-c*v)}if(!x.size)return;let q=[...x].find(([a,c])=>Math.abs(c)===1);if(!q)throw Error("nonunit "+[...x.values()].slice(0,5));let [a,c]=q;if(c===-1)for(let [j,v] of x)x.set(j,-v);B.set(a,x);}function rec(P){if(P.length===k+1){allowed++;let x=new Map,y=new Map;for(let i=0;i<P.length;i++){let q=P.filter((_,j)=>i!==j);if(q.some((v,j)=>j&&v===q[j-1]))continue;let j=enc(q),a=i%2?-1:1;add(x,j,a);if(q.some((v,j)=>j&&!e(q[j-1],v)))add(y,j,a)}reduce(x,B);reduce(y,F);return}for(let v of V)if(e(P.at(-1),v)&&(!distinct||!P.includes(v)))rec([...P,v])}for(let v of V)rec([v]);return [allowed,B.size,F.size]}
function rankStack(A){let n=A.length,V=Array.from({length:n},(_,i)=>i),B=new Map;const e=(x,y)=>(A[x]>>y)&1,enc=p=>p.reduce((a,v)=>16*a+v,1);function add(x,i,a){let b=(x.get(i)||0)+a;if(b)x.set(i,b);else x.delete(i)}function reduce(x){for(let[a,b]of B){let c=x.get(a)||0;if(c)for(let[j,v]of b)add(x,j,-c*v)}if(!x.size)return;let q=[...x].find(([a,c])=>Math.abs(c)===1);if(!q)throw Error("nonunit");let[a,c]=q;if(c===-1)for(let[j,v]of x)x.set(j,-v);B.set(a,x)}function rec(P){if(P.length===5){let x=new Map;for(let i=0;i<5;i++){let q=P.filter((_,j)=>i!==j);if(q.some((v,j)=>j&&v===q[j-1]))continue;if(new Set(q).size<4||q.some((v,j)=>j&&!e(q[j-1],v)))add(x,enc(q),i%2?-1:1)}reduce(x);return}for(let v of V)if(e(P.at(-1),v))rec([...P,v])}for(let v of V)rec([v]);return B.size}
const A8=[[973,[108,69,112,198,171,74,144,39],"192006326"],[1179,[200,113,43,226,13,81,148,54],"171486820"],[1202,[228,141,88,97,11,150,50,92],"68776434"],[2064,[112,193,171,51,70,210,12,89],"110016568"]],A9=[1946,[286,296,138,96,206,469,391,267,28],"68061547151"];
for(let [trial,A,bits] of [...A8,A9]){
 let d3=calc(A,3,-1,true),d4=calc(A,4,-1,true),r3=calc(A,3,-1,false),r4=calc(A,4,-1,false);
 let bd=d3[0]-d3[1]-d4[1]+d4[2],br=r3[0]-r3[1]-r4[1]+r4[2];
 let ker=r4[1]-rankStack(A)-(d4[1]-d4[2]);
 if(bd!==2||br!==1||ker!==1)throw Error("audit "+trial);
}
```
The recovered four masks match the archived scores and trial positions. All five matrices can further be checked in every characteristic by the same signed unit pivots.

## Additional independent regular-convention finite sample
A deterministic sample of 12,000 eight-site tournaments (MT19937 seed 440386, lexicographic Bernoulli arc order) using the actual regular-path boundary over F2 gave β3 histogram {0:9938, 1:2062}; no β3≥2. This is not an exhaustive census and does not prove the bound. In particular it is a different question from the archived distinct-path sample.
```js
function MT(seed){let a=new Uint32Array(624);a[0]=seed>>>0;for(let i=1;i<624;i++)a[i]=(Math.imul(1812433253,(a[i-1]^(a[i-1]>>>30)))+i)>>>0;let j=624;function next(){if(j>=624){for(let i=0;i<624;i++){let y=(a[i]&0x80000000)|(a[(i+1)%624]&0x7fffffff);a[i]=(a[(i+397)%624]^(y>>>1)^((y&1)?0x9908b0df:0))>>>0}j=0}let y=a[j++];y^=y>>>11;y^=(y<<7)&0x9d2c5680;y^=(y<<15)&0xefc60000;y^=y>>>18;return y>>>0}return()=>((next()>>>5)*67108864+(next()>>>6))/9007199254740992}
function beta(A,distinct){let n=A.length,adj=A.map(r=>Array.from({length:n},(_,i)=>i).filter(i=>r>>i&1));function run(k){let B=new Map,F=new Map,R=new Map,ps=0;function ins(x,B){while(x){let q=x&-x,v=B.get(q);if(v===undefined){B.set(q,x);return}x^=v}}function rec(p,mask){if(p.length===k+1){ps++;let x=0n,y=0n;for(let i=0;i<p.length;i++){let f=p.filter((_,j)=>i!==j);if(f.some((v,j)=>j&&v===f[j-1]))continue;let q=f.reduce((a,v)=>16*a+v,1),r=R.get(q);if(r===undefined){r=1n<<BigInt(R.size);R.set(q,r)}x^=r;if(f.some((v,j)=>j&&!(A[f[j-1]]>>v&1)))y^=r}ins(x,B);if(k===4)ins(y,F);return}for(let v of adj[p.at(-1)])if(!distinct||!(mask>>v&1))rec([...p,v],mask|1<<v)}for(let i=0;i<n;i++)rec([i],1<<i);return[ps,B.size,F.size]}let a=run(3),b=run(4);return a[0]-a[1]-b[1]+b[2]}
let rng=MT(440386),dist={};for(let k=0;k<12000;k++){
 let A=Array(8).fill(0);for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(rng()<.5)A[i]|=1<<j;else A[j]|=1<<i;
 let b=beta(A,false);dist[b]=(dist[b]||0)+1;
}if(dist[0]!==9938||dist[1]!==2062)throw Error("sampling replay");
```
