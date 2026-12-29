# S494 — exact order-seven relative homology census, with the archive's quantifiers repaired
[Historical S59](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61) asks for exhaustive validation across 456 tournament classes at n=7. It also overstates β4 vanishing and unqualified injection from a sample conditioned on parent β3=1. Use the archived DISTINCT-vertex path convention. The result below is a complete **rational** finite census, not a torsion claim.

## Exact inclusion formula
For a tournament T and A=T−v let D_j be the full boundary of all allowed j-paths, with both allowed and forbidden rows; M_j its forbidden-row restriction. Z_j=ker D_j; B_j=D_(j+1) ker M_(j+1). Let L_(j+1) be the row stack consisting of M_(j+1) and allowed-face rows containing v. Then im D_(j+1)∩old allowed rows = D_(j+1)ker L, contained in old cycles. Its dimension is rank D−rank L. Therefore
```
dim im(H_j(A)→H_j(T))
 = |A_j(A)|−rank D_j(A)−rank D_(j+1)(T)+rank L_(j+1)(T).
```
This formula includes both old and through-v columns; using only one block would revive the archived bug. Betti ranks are obtained by β_j=|A_j|−rank D_j−rank D_(j+1)+rank M_(j+1).

## Census
Generate all tournament classes by augmenting each representative by every possible new vertex. Canonicalize by sorting the vertices by outdegree and minimizing the bit encoding over permutations within equal-score groups. This is complete by deleting one vertex and induction. Counts for n=1,…,7: 1,1,2,4,12,56,456.

At n=6: 44 classes higher-acyclic, 10 with only H1=Q, 2 with only H3=Q. At n=7:
```
higher Betti profile        classes
all zero                    392
β1=1 only                    30
β3=1 only                    32
β1=β4=1                       1
β4=6 only                     1
```
The two β4>0 classes have out-neighbor masks respectively [12,9,10,112,71,23,39] and [100,81,74,35,13,22,56] (the second is Paley7). Thus S59's unqualified β4 vanishing is false, even outside the known Paley class.

The 456 canonical representatives have 3192 marked deletion cards (vertices in the same automorphism orbit are intentionally counted separately). Among parents with β3=1 there are 224 cards; 24 have child β3=1 and every one has rank-one inclusion; the other 200 are trivially injective in degree three. All 24 nontrivial surviving cards are full homology equivalences over Q. Thus S59's conditioned degree-three injectivity is confirmed exhaustively at n≤7, rather than by random samples.

Without the parent condition, there are exactly 22 killed nonzero H3 child classes across 15 seven-vertex parent classes. Every failure has parent β3=0. Deleted vertex outdegree distribution 0,…,6 is (2,2,2,10,2,2,2). In particular Paley7 kills H3 on **all seven** deletion cards. These are different from the rarer n=8 failures where both parent and child have β3=1, already addressed by later [four-rank integral replay](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece).

## Exact reproduction (JavaScript)
The rank routine uses BigInt fraction-free column elimination; each nonzero pivot preserves rational rank, so there are no modular-prime or integer overflow assumptions. Normalizing common integer factors preserves rank, not necessarily Smith factors.

```js
function canonical(A){const n=A.length,G=new Map;for(let v=0;v<n;v++){let d=0;for(let x=A[v];x;x&=x-1)d++;let l=G.get(d)||[];l.push(v);G.set(d,l)}
let groups=[...G].sort((a,b)=>a[0]-b[0]).map(x=>x[1]),best=Infinity,bestP;
function rec(i,P){if(i===groups.length){let code=0,b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(A[P[i]]>>P[j]&1)code+=2**b;
if(code<best){best=code;bestP=P.slice()}return}function perm(q,r){if(!r.length){rec(i+1,[...P,...q]);return}for(let j=0;j<r.length;j++)perm([...q,r[j]],r.filter((_,k)=>k!==j))}perm([],groups[i])}rec(0,[]);
let X=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[bestP[i]]>>bestP[j]&1)X[i]|=1<<j;return [best,X]}
let C=[[[0]]];for(let n=2;n<=7;n++){let M=new Map;for(let A of C.at(-1))for(let mask=0;mask<1<<(n-1);mask++){let B=A.slice();B.push(mask);for(let i=0;i<n-1;i++)if(!(mask>>i&1))B[i]|=1<<(n-1);let [c,x]=canonical(B);M.set(c,x)}C.push([...M.values()])}
function bank(A){let n=A.length,P=[Array.from({length:n},(_,i)=>[i])],data=[];for(let j=1;j<n;j++){let next=[];for(let p of P.at(-1))for(let v=0;v<n;v++)if((A[p.at(-1)]>>v&1)&&!p.includes(v))next.push([...p,v]);P.push(next)}
for(let j=1;j<n;j++){let R=new Map,cols=[];for(let p of P[j]){let col=[];for(let i=0;i<p.length;i++){let q=p.filter((_,k)=>k!==i),key=q.join(",");if(!R.has(key))R.set(key,{id:R.size,good:q.every((v,z)=>!z||A[q[z-1]]>>v&1),mask:q.reduce((a,b)=>a|1<<b,0)});col.push([R.get(key).id,i%2?-1:1]);}cols.push(col)}data.push({R:[...R.values()],cols})}return {P,data}}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rank(D,keep){if(!D)return 0;let P=new Map;for(let c of D.cols){let v=new Map(c.filter(([i])=>keep(D.R[i])).map(([i,s])=>[i,BigInt(s)]));while(v.size){let i=Math.min(...v.keys()),a=v.get(i),b=P.get(i);if(!b){if(a<0n)for(let[j,x]of v)v.set(j,-x);P.set(i,v);break}let z=b.get(i);for(let[j,x]of v)v.set(j,z*x);for(let[j,x]of b){let y=(v.get(j)||0n)-a*x;if(y)v.set(j,y);else v.delete(j)}let g=0n;for(let x of v.values())g=gcd(g,x);if(g>1n)for(let[j,x]of v)v.set(j,x/g)}}return P.size}
function hom(A){let B=bank(A),D=B.data.map(x=>rank(x,()=>true)),M=B.data.map(x=>rank(x,r=>!r.good));let h=B.P.map((v,j)=>j===0?A.length-D[0]:v.length-D[j-1]-(D[j]||0)+(M[j]||0));return {B,D,M,h}}
let stats={};for(let n=5;n<=7;n++){let hist={},cards=0,cond=0,yes=0,kills=0,killParents=new Set,deg={};for(let A of C[n-1]){let T=hom(A);hist[T.h]=(hist[T.h]||0)+1;for(let v=0;v<n;v++){let inds=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),a=inds.map(i=>inds.reduce((m,j,k)=>m|((A[i]>>j&1)<<k),0)),U=hom(a);let L=rank(T.B.data[3],r=>!r.good||!!(r.mask>>v&1));let im=U.B.P[3].length-U.D[2]-T.D[3]+L;
cards++;if(T.h[3]===1){cond++;if(U.h[3]===1){if(im!==1)throw Error("conditioned failure");yes++}}
if(im!==U.h[3]){kills++;killParents.add(A.join());let d=A[v].toString(2).split("1").length-1;deg[d]=(deg[d]||0)+1}}}
stats[n]={hist,cards,cond,yes,kills,killParents:killParents.size,deg};}console.log(stats)
```
My exact replay used unit-pivot shortcuts and this fraction-free fallback. No rational rank is inferred from modular-agreement alone. Native field torsion or integral splitting across all small cards is not decided by this census.

Three archive lenses: [literal boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [zero inclusion despite nonzero Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753). The [one-excess carousel deletion proof](https://github.com/eliottcassidy2000/each-problem/commit/1191f31de1b9be6c894824b74deae154b18e2986) is a useful contrast: preserving connectivity after deletion is a different property from preserving an H3 class.
