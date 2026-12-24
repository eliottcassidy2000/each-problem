# S231 — exact simultaneous simplex/bridge rank, and four-clock common-phase capacity

[Source S231](https://github.com/eliottcassidy2000/math/commit/963e067f7b8da4ebb8c4c056c4a4f7ff13c5f67d) identifies k(k+1) as both directed simplex edges and K_(k,k+1) bridge lines, but only 2k bridge cut rank. This session derives what occurs when both cut systems are put on the SAME addressed cells, and answers the contemporaneous S123 four-clock capacity question. Historical roots HYP-3053 rectangle/hourglass, HYP-3051 rank-one coboundary sheet, HYP-3063 Moser two-lane product.

## Exact integral joint rank theorem
For k>=2 use k rows i=1..k, k+1 columns j=0..k. Map off-diagonal cell (i,j) to directed edge i→j on {0,...,k}; map diagonal cell (i,i) to 0→i. This is a bijection with all directed simplex edges. This is one explicit asymmetric address choice, not an assumed canonical equality of geometric objects. Let B be the cut-potential image of the complete bipartite bridge, i.e. f_ij=a_i+b_j. Let S be the directed simplex cut-potential image: f_ij=p_j−p_i off-diagonal, f_ii=p_i−p_0. Each is an integral submodule of the same cell lattice.

For any field or commutative ring, the joint rank over the base is 3k, the map from bridge plus simplex potentials with the two gauges removed is injective and split, and the leftover dimension is k(k−2). In particular there is no hidden torsion in the integral joint quotient.

Proof: fix p_0=0; quotient by B using anchored rectangular coordinates
```
R_ij=f_ij−f_i0−f_rj+f_r0,  j≠0.
```
For each j select r=r(j)≠j, 1≤r≤k, and retain all i≠r. These k(k−1) coordinates freely parametrize the quotient, by reconstructing f recursively from the column-zero values and one selected row per column. On a simplex gradient, R_jj=p_j; all R_ij with i≠j,r vanish. Thus exactly k independent rectangle axes lie in S; the remaining k(k−2) axes are free. No division was used. For k=2 the two cut systems already fill all six cells, and k=3 leaves three coordinates. At k=4, 20 lines have rank 12, leftover 8 (not the former bridge-only 12). This is an actual structural occurrence of the eight, separate from the tournament class difference.

Dual statement. A common annihilator is an integral array with row and column sums zero and diagonal entries zero. Indeed simplex divergence at i≥1 is column_i−row_i+diagonal_i, with the zero-vertex divergence determined by the others. This is precisely the cycle lattice of K_(k,k+1) after deleting its diagonal matching. A spanning tree consists of all column-zero edges and one edge (r(j),j) for each other column. Every remaining edge forms a single fundamental rectangle with column zero. Those k(k−2) rectangles form a unimodular basis; no extra hourglass debt exists in this specific overlap. For k=2 the remaining graph is a tree. For k≥3 this cycle lattice has minimum nonzero support four and thus detects any three named coordinate errors in the full annihilator. The graph/cycle assertion is a direct integral model, not a claim about the actual tournament automorphism quotient. Independently checked basis coordinates for k=2..12.

## Four-clock marked phase defeats every pair matching
Peer S123 gives the exact maximal summed danger measure for two clocks sharing common window translation. The natural joint strengthening is real, even when all three disjoint pair partitions of four clocks are allowed.

Take speeds V={1,2,4,7}, dangerous fraction d=1/7, window L=1/3. For common translation t define F_w(t)=measure of x∈[t,t+L] with ||wx||≤1/14. The maximum of Σ_V F_w(t) over all real t is 377/1176, STRICTLY LESS than L=392/1176. But the best of the three pair-matching upper bounds is 401/1176, greater than L. This is a four-clock strict noncover certificate unavailable to every independent pair matching, even though their individual maxima are exact.

Exact replay: scale t,L by D=1176, L'=392. Define the scaled primitive
```
J_w(T)=(floor(wT/D)*D/7 + min(r,D/14) + max(0,r−13D/14))/w,
r=wT mod D, 0≤r<D.
```
F_w=(J_w(T+392)−J_w(T))/D. It is piecewise linear, so maximum is attained at a breakpoint T=(jD±D/14)/w or the same shifted by −392 modulo D. Every breakpoint is integer for V. Across 57 distinct breakpoints (including 0), the maximum numerator 377 is attained at T=861,868,1092,1099; between paired endpoints it is flat. Pair maxima for (1,2),(4,7) are 252,156 (sum 408); (1,4),(2,7) are 245,156 (sum 401); (1,7),(2,4) are 240,168 (sum 408). Independent singleton upper sum=408. Thus the exact joint loss beyond the best pair split is 24/1176=1/49; it supplies a certified uncovered measure at least 15/1176=5/392.

```js
const D=1176,L=392,V=[1,2,4,7];
function J(t,w){let y=w*t,q=Math.floor(y/D),r=y-q*D;return(q*D/7+Math.min(r,D/14)+Math.max(0,r-13*D/14))/w}
function max(A){let points=new Set([0]);for(let w of A)for(let j=0;j<w;j++)for(let z of [-D/14,D/14])for(let h of [0,L])points.add(((j*D+z)/w-h+D)%D);
 let best=-1,at=[];for(let t of points){let a=A.reduce((s,w)=>s+J(t+L,w)-J(t,w),0);if(!Number.isInteger(a))throw Error("fraction");if(a>best){best=a;at=[t]}else if(a===best)at.push(t)}
 return {A,best,at:at.sort((a,b)=>a-b),points:points.size}}
console.log(max(V),...[[1,2],[4,7],[1,4],[2,7],[1,7],[2,4]].map(max));
```

The common-address principle is the connection: pairwise cut information can miss a joint constraint; here the exact shared translation supplies it. No equivalence between the simplex bridge and arbitrary clock phases is assumed. For the eight critical r=7 LRC14 defect-15 inventories, this suggests grouping triples or quadruples in a finite menu rather than independent mass allocations. But high-speed joint capacity still needs a uniform finite bound; this example does not close those roots or the general conjecture.
