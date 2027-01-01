# Near-full independence threshold for switch- and relabel-invariant tournament laws

Follow-up to [S116f finite P5 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ea4f933edbf03e560d1481f659c7c30f91649863), Euler's five-wise mixture, and Hardy's all-order five-wise orbit argument. This is a finite tournament analogue, NOT the full Glazer Borel conjecture.

Let n>=4, m=binom(n,2). We prove the optimal fairness threshold for even n and for all sufficiently large odd n. Define k-wise fair to mean independent uniform edge orientations on every bank of at most k named edges.

* If n even: k=m-n/2 forces the fair independent law under switching alone. There is a switching- AND relabeling-invariant (k-1)-wise fair law with a finite P5 failure.
* If n odd, n≡3 mod4, n>=11, or n≡1 mod4, n>=37: k=m-n+1 forces the fair independent law under switching and relabeling. There is a law with both symmetries and (k-1)-wise fairness but finite P5 failure.
* At n=7 the construction without the isolated point gives k=m-n=14, and hence 13-wise fairness with failure. No small-odd optimality claim here.

## Fourier criterion
Write oriented signs x_ij=-x_ji for a reference order. For edge support S⊆K_n let chi_S=prod_{i<j,{i,j}∈S} x_ij. Switching multiplies this monomial by (-1)^sum_{v∈U}deg_S(v), so a switching invariant law can have a nonzero coefficient only if S has every degree even.
Permuting labels permutes supports with sign epsilon_S(pi), the product of orientation changes on the edges of S. In particular an automorphism pi of S with epsilon_S(pi)=-1 forces that entire orbit's coefficient to vanish under full exchangeability.

Conversely suppose S nonempty Eulerian and epsilon_S(pi)=+1 for every automorphism. Average chi_S over all relabelings to obtain invariant F on orientations; each resulting monomial appears with a coherent nonzero coefficient, so F nonzero. Switching also fixes F. Its mean under uniform orientations is zero. Let M=max_x F(x)>0 and define
mu(x)=2^{-m}(1-F(x)/M).
It is a nonnegative normalized invariant law. The only nonzero nonconstant Fourier coefficients lie on supports of cardinality |S|, so mu is (|S|-1)-wise fair. It has at least one zero-probability full pattern. Choose an inclusion-minimal edge restriction of this pattern whose probability is zero. It contains at least two edges since each single marginal is fair. Split its support into two nonempty complementary subbanks; by minimality each event has positive mass, but their intersection is zero. Thus finite P5-type failure. We do not need to compute M or enumerate all orientations to prove existence; F is integer/rational so the law is rational as well.

## Even n: exact threshold and witness
An Eulerian S omits at least one edge incident to each vertex because n-1 is odd, hence |S|<=m-n/2. All k-wise fair switching invariant laws therefore have no nonconstant Fourier coefficient at k=m-n/2.
For equality take H=K_n\S a perfect matching. For any automorphism pi of H, sign(pi)=epsilon_S(pi)epsilon_H(pi). Choose orientations on each matching edge to identify the two endpoints. The automorphism group permutes pairs (always an even permutation of vertices) and swaps endpoints within selected pairs. Therefore sign(pi)=epsilon_H(pi) and epsilon_S(pi)=+1. The orbit density construction yields the claimed sharp failure at k-1.

## Odd n: exact asymptotic threshold
Now H=K_n\S also has every degree even. If H has two isolated vertices, their transposition fixes H pointwise on edges and has epsilon_S=-1. Thus an eligible S has H with at most one isolate; all other H-degrees are at least two, so |E(H)|>=n-1 and |S|<=m-n+1. This proves the asserted forcing threshold under both symmetries.

For n≡3 mod4, n>=11, take H to be disjoint cycles of lengths 3 and n-4 plus one isolated vertex. For n≡1 mod4, n>=37, take H to be cycles of lengths 3,7,11,n-22 plus one isolated vertex. These lengths are distinct odd integers congruent 3 mod4; H has precisely n-1 edges. Its automorphism group is a product of the individual dihedral groups. For an odd cycle of length ell≡3 mod4 oriented cyclically, a rotation is an even permutation and preserves orientation signs; a reflection is an odd permutation (it swaps (ell-1)/2 pairs) and reverses all ell oriented edges, so its edge sign is -1. Thus every automorphism of H has sign(pi)=epsilon_H(pi), giving epsilon_S(pi)=+1. The construction above attains the upper support bound. For n=7, H=C7 (no isolate) also works, with |S|=14.

The complement identity is independent of arbitrary reference orientation because pi is an automorphism of the support: changing a reference multiplies the monomial by a fixed overall sign, leaving its stabilizer sign unchanged.

## Interpretation
The gap between local fairness and the qualitative finite zero-intersection implication can persist until almost all edges have been examined: at worst n/2 or n-1 missing edges, not merely at degree 4 or 6. The parity dependence is exact for these ranges. This is a highest-order signed orbit phenomenon and is separate from the previous top-Walsh parity example, which was not exchangeable. It does not construct a consistent projective family of distributions at all n, so no infinite Borel/Glazer conclusion follows.

Archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [orientation entropy](https://github.com/eliottcassidy2000/math/commit/615e03ceccb4a308d6dda46740bd4b449a964ad2), [Galois orbit sign](https://github.com/eliottcassidy2000/math/commit/b4fc050ac2022056a09325d99fd874e9e409cccb), [hidden-cycle lift kernel](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05).

## All small odd orders and the additional converse-invariant threshold

Hardy's independent missing-edge classification gives the remaining odd orders. At |E(H)|=n-1, exactly one vertex is isolated and all others have degree two. Any even cycle admits an odd rotation with positive H-edge sign, so is forbidden. Every odd cycle must have length 3 mod4 by reflection, and two equal odd cycles can be interchanged with odd vertex sign and positive edge sign, also forbidden. Thus the distinct 3-mod-4 cycle banks used above are NECESSARY as well as sufficient. For n=7 there is no pair of distinct such lengths totaling 6. For n=9,13,...,33 no four distinct lengths total n-1 (minimum 3+7+11+15=36); a larger even number of cycles cannot help. To attain n missing edges for n=9,13,...,33, use one isolated point and the figure-eight union of a triangle and a cycle of length n-3 meeting at one common vertex. Their lengths are distinct, their only automorphisms are individual root-fixing reflections, and the (n-3)-cycle has length 2 mod4, whose root-fixing reflection swaps (n-5)/2 pairs, an even number, and reverses an even number of edges. Together with the triangle this gives positive complement-support sign. At n=5 budget 4 impossible by same cycle-bank criterion; budget 5 would be a cycle of length5 (killed by reflection) or degree sequence (4,2,2,2,0), impossible with an isolate. Two triangles meeting at one vertex have six edges and positive sign (interchanging the two rooted triangles permutes two vertex pairs). Thus b(n)=n/2 even; n-1 for odd ranges above; n for n=7 and n=9,13,...,33; 6 for n=5.

Converse invariance is a separate additional constraint: the signed Walsh monomial changes by (-1)^|S|. Hence all odd-degree invariant supports must be discarded. In particular for n≡3 mod4 and n>=11, m-n+1 is ODD, so no sharp extremizer at that degree can be converse invariant. With converse also imposed, the exact budget becomes:
- even n: n/2 (unchanged);
- n≡3 mod4: n (including n=7), attained by full n-cycle;
- n≡1 mod4, n>=37: n-1 (unchanged);
- n=9,13,...,33: n+1, attained by a triangle and an (n-2)-cycle sharing one vertex, both lengths 3 mod4, covering all n vertices; no nontrivial component swaps and root-fixing reflections have parity equal to edge sign;
- n=5: 6 (unchanged).
For n=9..33, the earlier n-1 budget is impossible and n is excluded by converse parity. All these even-degree orbit averages are automatically converse invariant. This is the sharper distinction between exchangeability and converse, in addition to switching.
