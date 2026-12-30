# Transfer 1548 — score lattice of minimum reflection repair

Historical [oracle S4-bonus](https://github.com/eliottcassidy2000/math/commit/eb9ea361dc896e4c6948f221890424f3dab877b1) defines staircase tiles as nonconsecutive pairs and separates grid reflection from bit complement. Write ρ(i)=n−1−i. Its arc-level identity is immediate: (R b).arc(i,j)=b.arc(ρ(j),ρ(i)), since reversal preserves consecutiveness and reflects the unordered tile. Thus R-fixed tilings are exactly the named self-converse charts with that specific reversing involution. This is an ordinary proof, not a Lean kernel run.

**New minimum-repair lattice.** Each mismatched two-tile orbit of R (opposite bits) needs precisely one of its two tiles flipped to make a fixed chart; fixed tiles and matched orbits need none. The minimum repairs therefore form a cube with one bit per mismatch. For a fixed repair its named paired scores obey s_i+s_{ρ(i)}=n−1. Different repair choices vary scores in the antisymmetric lattice with basis f_i=e_i−e_{ρ(i)}, i<floor(n/2). If changing one repair choice toggles both reflected arcs e and R e, its score change is
±(e_u−e_v−e_{ρ(u)}+e_{ρ(v)}).
Consequently in f-coordinates every mismatch orbit gives a signed incidence column e_a−e_b (same half), e_a+e_b (cross half), or e_a (one endpoint the fixed central vertex). Signs on whole columns are immaterial. An antipodal edge is a fixed tile and cannot mismatch. The lattice of differences of all minimum-repair score vectors is exactly the integer column span, because each repair bit can be toggled independently while keeping the others fixed.

Make a signed multigraph on the m=floor(n/2) reflected pairs: the two-end columns are signed edges, one-end columns are half-edges. A connected component without half-edges is balanced if switching signs at vertices makes all its columns ordinary differences. Each component contributes to the cokernel of the score-difference lattice as follows:

* balanced, no half-edge: one free Z coordinate and no nontrivial finite invariant;
* unbalanced, no half-edge: exactly one Z/2;
* any half-edge: no quotient.

Proof: switch signs along a spanning tree to make every tree edge a difference. Modulo those tree columns all basis vectors in the component coincide with one generator. Each residual ordinary edge becomes zero; each residual negative edge becomes twice that generator; a half-edge becomes the generator itself. This directly computes the integral quotient, including isolated vertices. No other prime-power torsion can occur. In particular the actual saturation quotient is the product of one Z/2 for each unbalanced unrooted component. This is a lattice claim, not surjectivity of the binary repair cube onto its convex hull.

**Sharp onset and maximum.** The two possible edge signs between pair indices a<b correspond respectively to same-half gap b−a and cross-half gap n−1−a−b. The first sign exists iff b−a≥2; the second exists for every pair (the smallest such cross gap is 2 at even order). For n≤5 there are at most two reflected pairs, with no two signs between them, so no unbalanced component. At n=6 choose the parallel signed two-edge orbit on pair indices 0,2, giving an integral index-two obstruction; no smaller witness exists. For n≥6 maximal 2-rank is floor(n/4): each unbalanced component needs ≥2 vertices, and disjoint pairs at distance floor(m/2)≥2 realize the bound when m≥4 (m=3 use 0,2). Choose both mismatch signs on each pair; no other mismatches. At n=8 this creates two independent order-two pieces.

Exact rank-over-Q versus rank-over-F₂ census over all mismatch-orbit subsets:
- n=3, 0 orbit slots: {"0":1}
- n=4, 1 orbit slots: {"0":2}
- n=5, 2 orbit slots: {"0":4}
- n=6, 4 orbit slots: {"0":11,"1":5}
- n=7, 6 orbit slots: {"0":58,"1":6}
- n=8, 9 orbit slots: {"0":143,"1":368,"2":1}
The difference of ranks equals the number of 2-torsion factors by the integral proof.

```js
function rank(a,p){let m=a.map(r=>r.slice()),R=m.length,C=m[0]?.length??0,k=0;for(let j=0;j<C&&k<R;j++){let z=k;while(z<R&&(p?((m[z][j]%p+p)%p===0):Math.abs(m[z][j])<1e-9))z++;if(z===R)continue;[m[k],m[z]]=[m[z],m[k]];for(let i=k+1;i<R;i++){let c=p?((m[i][j]%p+p)%p):m[i][j]/m[k][j];for(let j2=j;j2<C;j2++)m[i][j2]=p?(m[i][j2]-c*m[k][j2])%p:m[i][j2]-c*m[k][j2]}k++}return k}
for(let n=3;n<=8;n++){let m=Math.floor(n/2),pairs=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let a=n-1-j,b=n-1-i;if(i>a||i===a&&j>=b)continue;let q=Array(m).fill(0);for(let [k,s]of [[i,1],[j,-1]]){let l=Math.min(k,n-1-k);if(l<m)q[l]+=s*(k<m?1:-1)}pairs.push(q)}
let h={};for(let mask=0;mask<2**pairs.length;mask++){let M=Array.from({length:m},(_,i)=>pairs.filter((_,k)=>mask>>k&1).map(v=>v[i]));let q=rank(M,0),b=rank(M,2);h[q-b]=(h[q-b]||0)+1}console.log(n,h)}
```
For these tiny incidence matrices the rational ranks can alternatively be evaluated by exact integer elimination. The spanning-tree argument is the proof and holds at all sizes.

The [marked tile score gap](https://github.com/eliottcassidy2000/each-problem/commit/62bfc796134ec46e4f44367346f56decd989f92f) concerned a different, bitwise complement operation. Here the unbalanced signed component physically explains the first integral parity obstruction. The same abstract structure can occur in reflected norm/gluing ledgers even though the actual tiles and score interpretation are specific to the tournament chart.
