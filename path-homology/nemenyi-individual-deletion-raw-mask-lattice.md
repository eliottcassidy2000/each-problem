# Individual deletion images from one projected raw D4 lattice

Given a digraph D, let A_p be the free abelian group of allowed regular p-paths and R_p the larger raw group of all regular p-paths (consecutive repetitions discarded; keep the chosen regular or distinct convention fixed). The raw allowed-column boundary is D4:A4->R3. Write F for the rows which are forbidden in degree3; then B3=im(D4)∩A3. For a fixed deleted vertex set S, write M_S for the ALLOWED rows meeting S and define P_S:R3->Z^{F∪M_S} to retain precisely those rows.

**Exact deletion-index theorem.** If parent H3 consists of Z with generator represented by z, then the image of H3(D-S;Z) in parent H3 is dZ, where d is the order of P_S z in coker(P_S D4); infinite order means image zero. This is a single projected raw matrix + target column, no independent child homology computation. Over any field, parent generator in the deletion image iff the same projected target belongs to the column span, provided it is a generator in that field. For higher rank, the entire inclusion image is the kernel of the well-defined homomorphism H3(D)->coker(P_S D4) obtained by projecting cycles.

Proof: k[z] lies in the image iff some parent cycle kz-D4 w has only allowed rows avoiding S, with w an invariant 4-chain. Equivalently P_S D4 w=P_S kz: the forbidden rows enforce that ∂w is allowed, while the marked allowed rows enforce that the difference avoids S. The difference is automatically a cycle since ∂²=0. Conversely any child cycle representing k[z] gives such a w. Thus the criterion is exact. The action on parent quotient is well-defined because any actual boundary projects into the column lattice. If the projected raw column lattice is saturated (e.g. all echelon pivots are ±1), the target has either order1 or infinite order, so no finite index>1 can occur in this parent. A nonunit projection may give a finite nontrivial index even with no parent torsion.

## Keeping actual root marks in the cyclic compression
Store a raw allowed 4-path orbit as its root-normalized word and relative first-face shifts. For each orbit of raw allowed 3-path q, the individual-deletion mask keeps only translation coefficients x^j for which a vertex of q+j hits S. On an individual deletion there are at most four such shifts per orbit, irrespective of group order, and for |S|=s at most 4s. Forbidden rows remain all translations. The mask is a coefficient-extractor, NOT a group-ring homomorphism; apply before projecting augmentation or individual Fourier modes. This is the complement-side counterpart of Germain's primitive-row restriction: it permits computing the index by the marked raw boundary image rather than a child cycle basis.

## Exact controls on anti-aligned circular shores
Use Shannon's explicit integral norm cycle as z; primitive at n=5,7,9 by the independent [integral coinvariant certificate](https://github.com/eliottcassidy2000/each-problem/commit/9a4720564731b8afce7166cbdc919f13c88f914c) and [our root ring cancellation](https://github.com/eliottcassidy2000/each-problem/commit/52473454a0cc703b8853cd16194eaa3b88562a52). Labels A=0..n-1, B=n..2n-1. Project only forbidden + marked actual rows, with disjoint numeric namespaces, and eliminate integer columns. All pivots ±1 in every listed projected boundary bank.

|shore n|deleted S|raw 4-columns|projected rank|residual nonzero rows|image|
|---:|---|---:|---:|---:|---|
|5|0,1|2880|2514|6|0|
|5|0,6|2880|2522|0|Z|
|7|0,1,2|14994|11431|6|0|
|7|0,1,9|14994|11469|0|Z|
|9|0|50688|32383|0|Z|
|9|0,1,2,3|50688|34124|6|0|
|9|0,1,2,12|50688|34234|0|Z|
|9|0,1,11,12|50688|34271|0|Z|

The same-shore consecutive critical deletions at n=5,7,9 all leave exactly six nonzero residual rows in this deterministic echelon gauge. The mixed critical 18-vertex cards tested are onto integrally, not merely nonzero modulo2. This is a finite check, not the all-card integral deletion law of the 18-board.

```js
function test(n,del){let N=2*n,m=(n-1)/2,V=Array.from({length:N},(_,i)=>i),E=(i,j)=>i!==j&&(i<n&&j<n?(j-i+n)%n<=m:i>=n&&j>=n?(i-j+n)%n<=m:i<n?j-n!==i:i-n===j),out=V.map(i=>V.filter(j=>E(i,j))),S=new Set(del),basis=new Map(),p4=0,max=0;const enc=q=>q.reduce((x,v)=>N*x+v,0);
function add(x,write){let rem=new Map();while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=basis.get(k);if(!b){if(write){if(Math.abs(a)!==1)throw Error("nonunit "+a);basis.set(k,new Map([...x].map(([i,v])=>[i,v*a])));max=Math.max(max,x.size);return rem}else{rem.set(k,a);x.delete(k);continue}}for(let [i,v] of b){v=(x.get(i)||0)-a*v;if(v)x.set(i,v);else x.delete(i)}}return rem}
function project(q){let forbidden=q.some((v,i)=>i&&!E(q[i-1],v));if(forbidden)return enc(q);if(q.some(v=>S.has(v)))return N**4+enc(q);return -1}
function walk(w){if(w.length===5){p4++;let x=new Map();for(let j=0;j<5;j++){let q=w.filter((_,i)=>i!==j);if(q.some((v,i)=>i&&v===q[i-1]))continue;let k=project(q);if(k<0)continue;let a=(x.get(k)||0)+(j%2?-1:1);if(a)x.set(k,a);else x.delete(k)}add(x,true);return}for(let v of out[w.at(-1)])walk([...w,v])}
for(let v of V)walk([v]);
let P=[[[0,1,2,n],1],[[0,1,2,n+1],-1],[[0,2,n+1,n],1]];for(let j=2;j<n;j++)P.push([[0,1,n+j,n+j-1],1]);let z=new Map();for(let [p,a] of P)for(let s=0;s<n;s++){let q=p.map(v=>(v<n?0:n)+(v%n+s)%n),k=project(q);if(k<0)continue;let b=(z.get(k)||0)+a;if(b)z.set(k,b);else z.delete(k)}let r=add(z,false);return {n,del,p4,rank:basis.size,max,res:[...r],nonzero:r.size}}
for(let [n,del] of [[5,[0,1]],[5,[0,6]],[7,[0,1,2]],[7,[0,1,9]],[9,[0]],[9,[0,1,2,3]],[9,[0,1,2,12]],[9,[0,1,11,12]]])console.log(test(n,del))
```

Roots: S296 named deletion card, S318 cyclic transport, S316 squarefree support, S323 guard masks. This formula keeps individual deletion indices even when the root action is free and the augmentation loses the primitive parent generator.
