# S213 — Four-sector edge perspective 64 chart and its exact fivefold maximum

[Source S213](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45921) finds 1408 ordered-pair and704 directed-edge perspectives at size6; sector size/internal deck fails only on masks344/345. We give the all-order sector Burnside law and a structural explanation of those two boards in a natural 64-word subchart. The user's separate 64 size5 metagraph tiling count is an echo, not asserted to be the same unmarked combinatorial object.

## General cross-sector gluing law

Fix the directed edge u→v on n=m+2 vertices. Each remaining vertex receives one of FOUR named symbols (whether u beats x, whether v beats x). Fix a labeled permutation on the remaining m points of cycle type λ. It fixes the internal tournament iff all lengths are odd; fixed orientations count 2^{o(λ)} as in S211. Each permutation cycle must stay in one sector; its length l contributes x00^l+x01^l+x10^l+x11^l. Therefore the exact multivariate directed-edge perspective generating polynomial is
E_m(x)=∑_{λ odd} [2^{o(λ)}/z_λ] ∏_{l∈λ}(x00^l+x01^l+x10^l+x11^l).
At x=1 its value is ∑4^c w(λ). Ordered-pair count is twice this (root roles retained without requiring the first to beat second), and unordered-pair perspective count equals directed-edge perspective count because the arc gives a canonical ordering and no tournament automorphism can reverse an unordered pair while preserving its arc. This is a literal 4-sector lift of the one-root binary incident formula.

For fixed internal sector tournament types T_i with automorphism groups G_i, the remaining cross-sector binary rectangles are acted on by the product ∏G_i. Exact number of distinct gluings:
(1/∏|G_i|)∑_{π_i∈G_i} 2^{Σ_{i<j}Σ_{l∈λ(π_i),r∈λ(π_j)}gcd(l,r)}.
This gives a precise matrix action on the joint sector blocks; independent internal types are not sufficient to recover their cross coupling.

## The 64 singleton-sector chart, n=6

If all four sectors hold exactly one vertex, all endpoints and all four further vertices are uniquely named by the marked arc and sector. The six cross arcs are free bits, hence exactly 64 directed-edge perspective words. After forgetting the mark, they produce exactly 36 ordinary six-vertex tournament types, with fiber size histogram
18 types×1, 12×2, 4×3, 2×5.
The two fivefold types are precisely masks344 and345 in lexicographic edge-bit canonical numbering, the same two types missed by the source size/internal-sector deck. No automorphism of a marked singleton-sector arc is nontrivial. Here 64 and 5 are literal counts, not numerological coincidence; nevertheless we do not identify this marked six-board chart with the user's size5 tiling object without an additional bijection.

## Why five, and why only those two classes

Call a directed edge u→v "four-sector full" if its other four vertices occupy the four sectors once each. This holds exactly when outdegrees of u,v are 3,2 and common out-neighbor count is 1: after removing v, u has two remaining outneighbors, v has two, and the other four vertices then necessarily partition as 1+1+1+1.

Let H be set of score-3 vertices, L score-2. Outside score-balanced (2,2,2,3,3,3), there can be at most four such arcs: one score-3 vertex has ≤3 outgoing arcs; two score-3 vertices with ≥3 score-2 vertices cannot occur without the sixth vertex also score3 by total degree15; similarly three score-3 and two score-2 force the sixth score2. Four or more score3 permits at most one score2. The remaining h,l cases have h·l≤4. Thus only balanced score can reach five marked perspectives.

In balanced case H,L each have three vertices, internal tournament either TT3 or C3. H→L cross matrix X is 3×3 with row sums 3−deg_H and column sums 1+deg_L. Thus row profile is (1,2,3) if H transitive and (2,2,2) if cyclic; column profile is (3,2,1) or (2,2,2). Every candidate good arc is an entry X_ij=1; it qualifies iff
∑_k A_H[i,k](1−X[k,j])+X[i,k]A_L[j,k]=1.
Now the four structural cases:

* TT/TT: row/column margins force a unique Ferrers matrix. Direct substitution shows two good arcs.
* TT/C3: each column has exactly one zero; the top row has two zeros, middle row one, bottom none. Pick the middle zero column (three choices cyclically equivalent). Top vertex has one good arc: only one cross edge and exactly one middle zero common high neighbor. Middle vertex has exactly one good arc (among its two ones only one points to a low vertex whose cyclic successor is also a one). Bottom has all three good arcs. Total five. The TT side fixes every high vertex and the middle zero fixes the low cyclic rotation, so automorphism group trivial. Exactly one unrooted type. C3/TT is its converse, also five.
* C3/C3: zeros form a bijection f:H→L. If f preserves cyclic orientation, each 1-entry has common outneighbor count 0 or2, yielding zero good arcs. If f reverses cyclic orientation each 1-entry has exactly one common outneighbor, all six good arcs. However the diagonal cyclic rotation is an automorphism group of size3 acting freely on these arcs; exactly TWO marked edge orbits. Thus even six literal good arcs give only two perspectives.

Hence five is the sharp marked perspective maximum, attained uniquely by the two mixed TT/C3 converse shapes, explaining the special source collision and the 64 chart's two maximum fibers.

## Exact replay and numerical controls

```js
function perms(a){if(!a.length)return[[]];let R=[];for(let i=0;i<a.length;i++)for(let p of perms(a.filter((_,j)=>j!==i)))R.push([a[i],...p]);return R}
let p=perms([0,1,2,3,4,5]),E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);let cross=E.filter(([i,j])=>i>=2),G=new Map;
function can(S){let z=Infinity;for(let P of p){let m=0;for(let [k,[i,j]] of E.entries())if(S[P[i]][P[j]])m|=1<<k;z=Math.min(z,m)}return z}
for(let w=0;w<64;w++){let S=Array.from({length:6},()=>Array(6).fill(0));let arc=(i,j,b)=>{S[i][j]=b;S[j][i]=1-b};arc(0,1,1);for(let k=0;k<4;k++){arc(0,k+2,k>>1&1);arc(1,k+2,k&1)}for(let [i,[a,b]] of cross.entries())arc(a,b,w>>i&1);let g=can(S);if(!G.has(g))G.set(g,[]);G.get(g).push(w)}let h={};for(let a of G.values())h[a.length]=(h[a.length]||0)+1;console.log({types:G.size,h,top:[...G].filter(([_,w])=>w.length===5)});
```
Highest fibers mask344: words2,4,8,17,41; mask345: words0,12,18,25,40. 64·720 canonical comparisons. For the balanced classification direct enumeration at fixed internal templates verifies TT/TT one X, TT/C3 three X, C3/TT three X, C3/C3 six X split 3 with six good arcs and3 with none.

## Three historical roots

[S211 permanent perspective break](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), [S210 signed matrix tomography](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731), [S212 unsigned Pfaffian/NAE](https://github.com/eliottcassidy2000/each-problem/commit/e623528507b558fd0bc0a730d05e0499077e0f18) separate arc incidence, higher-order signs, and orbit multiplicity. KPS S251 bounded template inflation and Shannon S81 gauge quotient explain the orbit cost in the cyclic-cyclic case. The distinguished fivefold mixed geometry is not explained by scalar score (all four balanced cases share it), only named 3×3 sector coupling. Next: investigate 3-root eight-sector singleton chart (8 leaves, 2^28 free rectangles), Burnside under root tuple symmetries, and whether its unmarked fiber maxima admit similar margin geometry.
