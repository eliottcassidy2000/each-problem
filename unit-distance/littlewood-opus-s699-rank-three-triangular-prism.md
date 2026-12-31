# S699: a rank-three planar bridge with exact 87-site threshold

Source [S699 reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/trienerment-disproof-and-signed-lrc-the-additive-face-s699.md). The archive asks for a finitely generated group between triangular nearest-neighbor packing and the CM-field construction. First correction: the kissing bound controls minimum-distance contacts, not an arbitrary unit-distance shell. A scaled planar triangular lattice already has 12 directions at norm 7 and a [33-point,100-edge witness](https://github.com/eliottcassidy2000/proven-conjectures/commit/40116c64fabe7c7c4be7ebd4f053ac81d1e1bdd2). We instead construct a genuinely rank-three non-discrete additive module and analyze its exact size threshold.

## Fixed module
Embed integer triples by
    (a,b,c) ↦ (a+b/2, √3 b/2+c).
This is injective since √3 is irrational. The squared norm is a²+ab+b²+c²+√3 bc. Unit norm therefore requires bc=0. When c=0 the triangular norm gives six directions, when b=0 the square norm gives four, and their intersection is the two horizontal directions. Exactly eight unit directions occur. Consequently the literal unit-distance graph is the Cartesian product of the triangular nearest-neighbor lattice and the infinite path of c-layers. This is a rank-three additive group in the plane; it is not a planar rank-two lattice and is not the CM unit construction.

## Exact finite threshold in this module
For triangular nearest-neighbor layers, let H(n)=3n−ceil√(12n−3) (n≥1, H(0)=0), the sharp Harborth penny-graph bound; see the primary proof context [A Tight Bound for the Number of Edges of Matchstick Graphs](https://link.springer.com/article/10.1007/s00454-023-00530-z), which distinguishes penny graphs and arbitrary unit-distance graphs. Each individual layer has minimum separation at least 1, so this bound applies, even though points in different layers need not be separated by 1.

For a finite patch with layer sizes n_i, N=Σ n_i and M=max n_i, internal edges ≤Σ H(n_i). Vertical edges ≤Σ min(n_i,n_(i+1))≤N−M: insert zero empty layers, choose an index of maximum size, charge edges to the left of that index to their left endpoint layer, edges to its right to their right endpoint layer. Thus for fixed N,M
    E≤H(M)+N−M+K_M(N−M),
where K_M(0)=0 and K_M(s)=max_(1≤k≤min(s,M))(K_M(s−k)+H(k)). This integer recurrence counts all possible layer-size partitions regardless of geometry, hence an upper bound even without a nesting theorem for optimum shapes.

An exact replay over all N≤87 and 1≤M≤N gives E≤3N for every N≤86, and E≤262 at 87. Final rows of the upper bound (N,E) are (82,245),(83,248),(84,251),(85,255),(86,258),(87,262). The last is attained by three consecutive, identical 29-point layers. Start with triangular axial coordinates max(|a|,|b|,|a+b|)≤2 (19 sites,42 edges) and add
    (-2,-1),(-1,-2),(0,-3),(1,-3),(2,-3),(3,-3),(3,-2),(3,-1),(3,0),(2,1).
The ten ring sites are consecutive: three corners have one inward contact, seven noncorners have two, and nine edges join consecutive ring sites. Thus 42+17+9=68 intra-layer edges and 3·68+2·29=262 total. Hence the exact smallest N for this fixed eight-direction module to exceed 3N is 87. It is not a minimality assertion for all rank-three embeddings or arbitrary planar point sets.

## Sharp leading boundary tariff
In fact, writing E_max(N) for this fixed module,
    4N−E_max(N)=3^(4/3) N^(2/3)+O(N^(1/3)).
The upper edge bound above yields deficit ≥ M+Σ ceil√(12n_i−3)≥M+N√(12M−3)/M, since √(12x−3)/x is decreasing for x≥1. Conversely choose a hex ball of radius r nearest to 3^(-1/3)N^(1/3), so M=3r(r+1)+1 optimizes the leading scale M≈3^(1/3)N^(2/3). Its perimeter debit is 6r+3=√(12M−3). Use floor(N/M) full consecutive layers and one nested partial layer of the remaining size. For that partial layer take the largest hex ball fitting its size, then a consecutive outer-ring segment. The perimeter debit is O(√M): the full ball has debit O(√M), and O(√M) extra sites each increase it by at most 3. Nesting ensures precisely N−M vertical edges. Thus deficit ≤ M+√12 N/√M+O(N^(1/3)) =3^(4/3)N^(2/3)+O(N^(1/3)). Any minimizing patch must have M=Ω(N^(2/3)) by the lower bound and this construction (√(12M−3)≥3√M), so replacing √(12M−3) by √12√M costs O(1). Minimize over continuous positive M to get the matching leading constant. The arithmetic degree-eight carrier gives a three-dimensional boundary exponent, although physically it lives in R².

## Exact replay (JavaScript)
```js
const H=n=>n?3*n-Math.ceil(Math.sqrt(12*n-3)):0;
for(let N=1;N<=87;N++){
 let best=-1;
 for(let M=1;M<=N;M++){
  let val=Array(N-M+1).fill(-Infinity);val[0]=0;
  for(let s=1;s<=N-M;s++)for(let k=1;k<=Math.min(s,M);k++)
   val[s]=Math.max(val[s],val[s-k]+H(k));
  best=Math.max(best,H(M)+N-M+val[N-M]);
 }
 if(N<87&&best>3*N)throw Error("contradiction");if(N===87&&best!==262)throw Error("wrong bound");
}
```
Use exact ceil integer square root in place of floating sqrt if extending past these small integers. Independent review reran the DP and confirmed the construction and threshold. The leading asymptotic follows from the displayed deterministic bounds. No claim of a superlinear unit-distance construction or independent reproof of the CM result, and no LRC transfer asserted.
