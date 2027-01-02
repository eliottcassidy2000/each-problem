# Transfer 2583 — Exact three-owner deletion tariff in the Farey K(p,q) ledger

S131 actual [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_farey_bipartite_obstruction_codex_s131.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_farey_bipartite_obstruction_codex_s131.out), [session source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48198). The source's interpretation of a reduced fraction p/q as an abstract K(p,q) is legitimate as an incidence ledger, not a geometric representation of runners. We refine its binary K33 flag by an exact deletion budget.

## Exact minimum planar repair and why a literal K33 bank stops being sufficient

For p,q≥2 the largest planar spanning subgraph of K(p,q) has 2(p+q)−4 edges. The upper bound is Euler's bipartite planar bound. Construct K(2,q) with a quadrilateral face between two specified q-side vertices, then insert each of the remaining p−2 vertices in that face as a disjoint length-two path between those two vertices. The resulting graph is planar and achieves the bound. Thus the planar edge-deletion cost is (p−2)(q−2).

Now forbid only a literal K(3,3) subgraph, not subdivisions/minors. Regard the q-side vertices as columns, with neighborhood sets in the p-side. Every named p-side triple can belong to at most two columns; a column of degree d_j consumes binom(d_j,3) of these incidences. Consequently
    Σ_j binom(d_j,3) ≤ 2 binom(p,3)=T,
    |E| ≤ 2q + T
because d−2≤binom(d,3) for every nonnegative integer d, with equality exactly at d=2,3. This is a simple two-fold packing constraint on actual triple labels, not a pairwise relaxation.

**For q≥T the bound is sharp.** Use exactly two columns for every one of the binom(p,3) triples, each of degree 3; all remaining columns have degree 2. Every extremal graph necessarily has this form: every triple quota is saturated and each degree is 2 or 3. With labelled rows and columns the exact number is
    q! / [2^binom(p,3) (q−T)!] · binom(p,2)^(q−T).
For q=T−1 the exact maximum is 3q. A value 2q+T=3q+1 is impossible by the equality classification. Take the double bank and omit one column. In fact any maximizer has every degree 3: a degree ≥4 wastes at least two units of incidence capacity relative to d−2, exceeding the one spare incidence at q=T−1; a degree below 3 would then force a degree ≥4 elsewhere. Every triple occurs twice except precisely one once, giving binom(p,3)·q!/2^(binom(p,3)−1) labeled maximizers.

When p=3, every literal K33-free extremal repair is also planar. There are exactly two full columns, and every other column joins a pair of the three rows. K(3,2) has one quadrilateral face for each such pair. Insert the appropriate parallel length-two paths into those three faces. For p≥4 and q≥T the literal K33-free extremal graph has excess 2 binom(p,3)−2p+4 over the planar cap, strictly positive. Even without q≥T, for p≥4,q≥8 one can retain the four-row eight-triple bank and add all other rows with degree two; K33-freeness is retained but the edge count exceeds the planar cap by four. Thus the first three-owner case is a special coincidence, not a universal minor theorem.

## The apex-14 chain has a second threshold

On q=14p−1 the quota T=p(p−1)(p−2)/3 is at most q for p=3,…,7, and T=q+1 exactly at p=8 because (8−1)(8−2)=42. Both branches above are sharp. The following table distinguishes actual edge deletion costs from merely detecting nonplanarity.

| p | q | K33-free max E | planar max E | K33-delete | planar-delete | gap |
|---:|---:|---:|---:|---:|---:|---:|
| 3 | 41 | 84 | 84 | 39 | 39 | 0 |
| 4 | 55 | 118 | 114 | 102 | 106 | 4 |
| 5 | 69 | 158 | 144 | 187 | 201 | 14 |
| 6 | 83 | 206 | 174 | 292 | 324 | 32 |
| 7 | 97 | 264 | 204 | 415 | 475 | 60 |
| 8 | 111 | 333 | 234 | 555 | 654 | 99 |

Thus at the first Farey wall 3/41 the two costs tie at 39. Already at 4/55 they differ by 4, and at 8/111 the difference is 99. This illustrates exactly what the raw binary K33 marker loses. For all p≥4 the graph-only wall cannot imply a contradiction to a physical runner structure; an actual faithful incidence map or subdivision exclusion is required.

## The two powers and two normalizations have real graph meanings

The Laplacian spectrum of K(p,q) is 0, p+q, q repeated p−1, and p repeated q−1 (obtained directly by splitting the two shores into constants and zero-sum subspaces). Kirchhoff's matrix-tree formula then gives
    τ(K(p,q))=p^(q−1) q^(p−1)=p^q q^p/(pq).
Thus the source's two separate power payloads are exactly the two factors of a tree determinant after a single product correction. This is a mathematical reason to retain them together, not evidence for a risk ranking.

The normalized product W=pq/(p+q) from [transfer 2582](https://github.com/eliottcassidy2000/each-problem/commit/4e8c72398ed043cbba2883aca781ac3b30dfa7fa) is precisely edge count per vertex. In contrast the actual effective resistance of any edge is (p+q−1)/(pq) by edge transitivity and Foster's formula (or direct Laplacian inversion). Its reciprocal is pq/(p+q−1), NOT the degree-one homogeneous W. One vertex of Euler/connectedness correction restores exact risk order, while omitting that correction from the normalized graph read creates a genuine finite failure: on the same 749-row physical bank the effective-conductance proxy has 954 strict inversions, 21797 correct ties, 0 false ties, 257375 strict agreements. E.g. AP−1+14, M=1/8, versus AP−1+31, M=4/33. This is not a claim that electrical networks realize LRC phase geometry.

## Exact capacity replay

The degree-column dynamic program checks small p=3,4,5 for every q≤2 binom(p,3)+2, with 20,367,248 admissible transitions. State is every named triple incidence in base 3 (0,1,2), not merely its sum. The explicit extremal constructions verify all six marked chain values above.

```js
const combos=(p)=>{let a=[];for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let k=j+1;k<p;k++)a.push((1<<i)|(1<<j)|(1<<k));return a};
const pop=(x)=>{let n=0;while(x){x&=x-1;n++}return n};
let checks=0,results=[];
for(let p of [3,4,5]){
 const T=combos(p),P=T.map((_,i)=>3**i),n=3**T.length,maskset=Array.from({length:1<<p},(_,m)=>({d:pop(m),j:T.map((t,i)=>(m&t)===t?i:-1).filter(j=>j>=0)}));
 const transitions=Array.from({length:1<<p},()=>new Int32Array(n).fill(-1));for(let m=0;m<maskset.length;m++)for(let v=0;v<n;v++){if(maskset[m].j.every(i=>Math.floor(v/P[i])%3<2))transitions[m][v]=v+maskset[m].j.reduce((s,i)=>s+P[i],0)}
 let a=new Int16Array(n).fill(-1);a[0]=0;let out=[];
 for(let q=1;q<=2*T.length+2;q++){let b=new Int16Array(n).fill(-1);for(let v=0;v<n;v++)if(a[v]>=0)for(let m=0;m<maskset.length;m++){let w=transitions[m][v];if(w>=0){b[w]=Math.max(b[w],a[v]+maskset[m].d);checks++}}a=b;let M=0;for(let v of a)M=Math.max(M,v);out.push(M);if(q>=2*T.length&&M!==2*q+2*T.length)throw Error("capacity theorem")}
 results.push({p,out})
}
if(checks!==20367248||JSON.stringify(results)!==JSON.stringify([{"p":3,"out":[3,6,8,10]},{"p":4,"out":[4,8,10,13,16,18,21,24,26,28]},{"p":5,"out":[5,10,12,16,20,22,25,28,30,33,36,38,41,44,46,49,52,54,57,60,62,64]}]))throw Error("census");
let chain=[];
for(let p=3;p<=8;p++){let q=14*p-1,T=combos(p),C=[];for(let t of T)C.push(t,t);C=C.slice(0,q);while(C.length<q)C.push(3);let E=C.reduce((s,m)=>s+pop(m),0);for(let t of T)if(C.filter(m=>(m&t)===t).length>2)throw Error("K33");let planar=2*(p+q)-4;chain.push({p,q,E,planar,gap:E-planar,repairK33:p*q-E,repairPlanar:p*q-planar})}
if(JSON.stringify(chain)!==JSON.stringify([{"p":3,"q":41,"E":84,"planar":84,"gap":0,"repairK33":39,"repairPlanar":39},{"p":4,"q":55,"E":118,"planar":114,"gap":4,"repairK33":102,"repairPlanar":106},{"p":5,"q":69,"E":158,"planar":144,"gap":14,"repairK33":187,"repairPlanar":201},{"p":6,"q":83,"E":206,"planar":174,"gap":32,"repairK33":292,"repairPlanar":324},{"p":7,"q":97,"E":264,"planar":204,"gap":60,"repairK33":415,"repairPlanar":475},{"p":8,"q":111,"E":333,"planar":234,"gap":99,"repairK33":555,"repairPlanar":654}]))throw Error("chain");
console.log({results,checks,chain});
```

To reproduce the conductance row comparison, run the row generator of transfer 2582, retain its exact values p,q,e, and compare the sign of p·q'−p'·q with the sign of
    e(p+q−1) p'q' − e'(p'+q'−1)pq.
The products in this bank are strictly below JavaScript's exact integer range. The degree-one corrected observer replaces both −1 terms by zero and has no inversions.

Archive cross-links: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The three-owner readout needs triple incidences and the determinant readout needs its normalization. Both are literal named graph facts. No unrestricted LRC result.
