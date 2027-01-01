# HN §10 full read: dual flood traps and cubic/BCC surgery density

Source: [Sixfold, §10](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/six.tex), 800 lines, all read. This is not a rerun of sixfold.py, the SAT solver, Flood or anchor certificates.

## Subsection reading ledger
10.1 minimal blocker projection is fixed across occurrences; distinct projected letters incomparable. Rotating six words have left/right cluster sets at every phase, not necessarily constant intervals, and w(theta+1)=rho w(theta). Candidate constraints: neighbors disjoint, opposite union≤4, minimal incomparability, complementary triples forbidden. Two global graphs g (pair blockers) and r (residue pairs) retain whole-system marks.
10.2 Wheel uses one Fan per common phase geometry. At each side sample one word with actual recurrence, then extend to synchronized palettes. Projection, may/pick and unanimity require distinguishing position lists from complete word; rim core disjointness gives multiplicity rules. Band and residue clauses, pair blocker separation and opposite binary beams retain sign and named contact data.
10.3 Ordinary phases avoid finitely many exceptional tangent endpoints and probe centers. Support constraints are one-way from possible letter to some compatible word, not full recovery of cluster correlations; weak support tests only empty right-side cases.
10.4 Catalog uses relabeling plus cyclic shift charts, not independent symmetries of individual words. Negative answers after word exclusions certify target bound; rotation of firm word excluded, giving twin jumps at ends of a maximal interval of length strictly less than one.
10.5 Context is full blocker graph and required/forbidden residue sets; maintains coverage of all actual words in each context independently of whether the retained bound is invariant. Test only necessary observations; split on an orbit of unknown residue, one branch names required representative, other excludes whole orbit. Endpoints use correct reversed chart and the strict twin-jump spacing.
10.6 Flood principle: if the list includes a whole left cluster, its last-listed member processes the jump under its prefix condition. A first unlisted reading would give a left cluster entirely listed and a right cluster with an unlisted word (finite alphabet + local constancy). A completed flood, not a size-stop, is therefore closed along the physical interval.
10.7 Actual words of one system in one SCC of the recorded jump upper bound by flood and periodicity; keep full literal rotations. One-sided clusters sit in blocks; ordinary local floods may refine these without splitting any actual cluster. Exits and scans use compatible full left/right cluster bounds; edge deletion and symmetry propagation preserve all hypothesized actual words.
10.8 Ordered anchor queries retain an initial jump u→v and the target rho u at theta+1, recursively anchor later actual jumps strictly in order and use a flood on the remaining interval. Success requires no common realization of all *proposed* exits, but failure certifies no actual anchored jump; only checked negative responses remove edges. Final verified source count is 31 catalog representatives; contexts 623→344→279→21→4→2→0. Not independently replayed here.

## 1. Exact dual obstruction to an abstract cluster flood

A finite set X and finite Horn bank B of rules A→b (A nonempty subset of X, b in X) models the whole-premise aspect of 10.6, not the stronger source anchor tests. A seed S is processed to least closed C (forward chaining). For t not in S, the following are equivalent:
- t is absent from C;
- there exists a marked trap W with t in W, W disjoint from S, such that for every rule A→b whose conclusion lies in W, A intersects W.
Indeed X\W is closed iff the displayed premise test holds; every closed set containing the seeds contains C. Conversely W=X\C is a trap. Thus a small dual certificate can be a list of marked absent words plus one selected premise witness per rule entering that list. Unary rules force a unique minimum trap: the entire reverse-reachable set of t (provided it avoids the seeds).

There is a sharp distinction at binary premises. For any graph G with vertex set V, add an isolated seed p, target t and rules {i,j}→t for each edge ij of G. There are no other rules. The minimum size trap containing t is exactly 1+tau(G), tau the minimum vertex cover size. All minimum traps correspond bijectively to minimum vertex covers; the same holds inclusion-minimally. The whole-premise dependency cannot be replaced by the union of one-edge reachability. This reduction also survives a free cyclic phase action C_m and the requirement that t be the one-step rotated seed: use phase-labeled copies p_s,v_{i,s}, put seed p_0, target p_1, and translate {v_{i,s},v_{j,s}}→p_{s+1} for every s. No other rules. At target p_1 the same min trap is 1+tau(G). Thus even a cyclic-equivariant binary Horn bank admits hard minimal-certificate optimization (by the usual minimum vertex cover problem). Merely recording a subgroup or number of phases reached cannot solve this dual minimization.

For G=C_(2k+1), the optimum trap size is k+2 and there are exactly 2k+1 minimum traps, by the alternating vertex covers with one adjacent occupied pair. Here the degree-two odd cycle is a genuine certificate carrier, not a 3→5 numerical coincidence. A finite implementation should enumerate minimum traps by exact branch-and-bound over incoming premise masks, with the unary reverse-closure rules as compulsory propagation; this does NOT establish that a short trap exists in the actual checked HN anchor searches. It answers the abstract question only when the complete finite Horn bank is available.

## 2. Positive BCC patch-density answer for §5 surgery

The [cubic binary-code surgery theorem](https://github.com/eliottcassidy2000/each-problem/commit/ba62187fa6ba68d8fc5790bf5b19650db0d2405d) counts mutually noninterfering open balls of diameter δ<1 at integer sites. From our earlier [crystal shell and height seam](https://github.com/eliottcassidy2000/each-problem/commit/3dfc5a4d53cf0252565c937b2e46bc7db58ad6af), there is a literal *physical density* improvement on BCC for two open parameter intervals, including one in the middle cubic regime.

Normalize every nearest-neighbor length to one. Let L=(2/sqrt(3))(Z³ union (Z³+h)), h=(1/2,1/2,1/2). Its covolume is 4/(3sqrt(3)); point density is 3sqrt(3)/4. Two open balls of diameter δ centered at sites of L can have a cross-unit pair iff distance of centers is <1+δ (minimum center distance≥1). Equality is safe because the balls are open. Thus let α be the maximal upper point fraction of a set with all center distances ≥1+δ.

1. For 0<δ≤2/sqrt(3)−1, the only forbidden edges are the eight half-diagonal contacts joining the two cosets. Pair x in the integer coset with x+h for each x: the matching partitions all sites, giving α≤1/2. Either coset achieves it. Physical point density =3sqrt(3)/8.
2. For 2/sqrt(3)−1<δ≤sqrt(8/3)−1, the additional forbidden edges are exactly integer coordinate unit moves within either coset. The four-site set {0,e1,h,h−e2} before normalization is a clique: both integer pair distances are 1, and all cross distances sqrt(3)/2. Translate it by the even-coordinate-sum sublattice of Z³. These four points are distinct representatives of its index-four quotient inside BCC and partition the lattice into cliques. Hence α≤1/4. The even-coordinate-sum integer sublattice attains the bound because its minimal unscaled squared norm is 2 and scaled distance sqrt(8/3). Physical density =3sqrt(3)/16.
3. For any δ<1 we have the lower bound α≥1/8 using integer vectors whose three coordinates have the same parity. This sublattice has index four within Z³, hence eight within BCC; its minimum unscaled norm sqrt(3) scales to exactly 2. Its optimality in the later BCC regimes is NOT asserted.

The cubic optimal physical densities from the peer source are 1/2,1/4,1/8 at the two thresholds sqrt(2)−1 and sqrt(3)−1. Thus BCC is strictly denser on (0,2/sqrt(3)−1], on (sqrt(2)−1,sqrt(8/3)−1], and at least by the explicit lower construction on (sqrt(3)−1,1). On all three intervals the guaranteed density ratio is at least 3sqrt(3)/4≈1.299 relative to cubic. In the middle BCC regime below sqrt(2)−1, by contrast, cubic is denser. These are physical densities, not merely occupancy fractions; normalizing covolume reverses comparisons one might make solely by local graph degree. The FCC unit-shell tetrahedron partition gives fraction 1/4 and density sqrt(2)/4 until δ reaches sqrt(2)−1, and double FCC yields density sqrt(2)/8 for every δ<1.

The archived [tournament score lattice A3](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c), [anchored polygon sector closure](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/anchored-polygon-sector-endpoint-closure.md), and [weighted ordered partitions](https://github.com/eliottcassidy2000/math/commit/80c84c76408a449da72e86c42695fbab34e5ab17) provide related carriers. Here the clique partition and precise physical volume prove actual placement bounds instead of an adjacency analogy. The source's support-cost minimizer is initially stationary under integer translations; using another normalized lattice for its stochastic surgery needs the corresponding translation-invariant law or a separate sampling argument. Only geometric patch placement is proved here; no stronger probabilistic regularization or 3D coloring result follows.

### Exact finite controls

Enumerate all parity-coordinate vectors n/2 in BCC of length below the scaled radius 2, using doubled coordinates n. Nonzero possibilities have squared integer numerator 3,4,8,11 only. For the index-four clique use doubled Cartesian representatives (0,0,0),(2,0,0),(1,1,1),(1,-1,1); pair numerator ≤4. The even-sum integer and all-same-parity integer sublattices have first squared numerator 8 and 12. These checks can be replayed by:
```js
let hist={},m1=Infinity,m2=Infinity,checks=0;
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++){
 if(!(a||b||c)||(a-b)%2||(a-c)%2)continue;
 let n=a*a+b*b+c*c;
 if(n<12)hist[n]=(hist[n]||0)+1;
 if(!(a%2)&&!(b%2)&&!(c%2)&&!((a+b+c)/2%2))m1=Math.min(m1,n);
 if(!(a%2)&&!(b%2)&&!(c%2)&&!((a-b)/2%2)&&!((a-c)/2%2))m2=Math.min(m2,n);
 checks++;
}
let A=[[0,0,0],[2,0,0],[1,1,1],[1,-1,1]];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 if(A[i].reduce((s,x,k)=>s+(x-A[j][k])**2,0)>4)throw Error("clique");
}
if(m1!==8||m2!==12)throw Error("minimum");
console.log({hist,m1,m2,checks});
```
The proofs use exact norms and group quotients, not bounded scans.
