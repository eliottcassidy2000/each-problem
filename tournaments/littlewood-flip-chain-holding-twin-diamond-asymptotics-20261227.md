# Transfer 929 — The weighted quotient's holding mass is almost entirely twin arcs; exact first nontwin correction

Source [Opus S92u](https://github.com/eliottcassidy2000/math/commit/76f7dc37a58552ec1576a4f987c2b6b216ba73af) conflates several distinct flip-graph measures and treats a Cayley coordinate change as perfectoid tilting. The correct chain flips one uniformly chosen physical arc of a labeled tournament and projects to unrooted classes. Its stationary law is orbit-size mass. We extend the [exact unmarked flip-loop orbit classification](https://github.com/eliottcassidy2000/each-problem/commit/3e228876aee0671bf3c6fb41b58cb23ecd820cfc) and the [marked twin-cloning correspondence](https://github.com/eliottcassidy2000/each-problem/commit/08865c4bd95bd325c9652fed0991bff7b2015780) to a sharp asymptotic for the first correction to the weighted holding probability.

Let T be a uniformly random labeled n-vertex tournament, and e a uniformly random unordered vertex pair, independent of T. Then
```
Pr(T^e is isomorphic to T)
  = 2^(2−n) + (1+o(1))(n−2)(n−3)·2^(8−3n).
```
The first term is exact for twin arcs. The second is the probability of an isomorphic flip at a *nontwin* physical pair. Almost every nontwin loop incidence comes from the unique homogeneous strong four-site block with its antipodal flip. This is a literal weighted transition event, not an unweighted metagraph degree.

## 1. Conjugator type and the special role of the even cycle

A witness σ with σT=T^e has exactly one even vertex cycle of length 2r; all other vertex cycles are odd, and e is an antipodal member of the even cycle's exceptional unordered-pair orbit. This is the previous orbit-defect classification. For a fixed allowed σ and e, 2^o(σ) labeled orientations solve the equations, where
```
o(σ)= sum_i floor(d_i/2) + sum_(i<j) gcd(d_i,d_j).
```
For r=1 the endpoints of e have identical contacts to every outside orbit, including odd nontrivial vertex cycles: their cross-pair orbit with an odd d-cycle is a single orbit since gcd(2,d)=1; hence each cross orientation is constant in the direction from the 2-cycle to the d-cycle. Therefore *every* witness with even cycle length 2, even if other cycles move, is a twin flip. Conversely every twin flip is realized by its transposition. For uniform T,e, the n−2 contact equalities give the exact probability 2^(2−n).

The minimal nontwin witness has profile (4,1^(n−4)). On its four moving vertices the adjacent pair orbit gives a directed 4-cycle, while the two diagonals give the single flipped closure; thus the induced four-board is strong and its antipodal pair is not twin. Its contacts to all fixed vertices are uniform. The two diagonals are both isomorphic flip pairs. Conversely every homogeneous induced strong four-tournament has these two nontwin pairs (there is one strong four-type, with 24 labelings and trivial automorphism group). The number of 4-cycles σ is (n)_4/4, each has two possible e, and its loss of independent pair-orbits is
```
L = [6−2] + 3(n−4) = 3n−8.
```
Thus the expected number of these witnesses **per random physical pair** is exactly
```
((n)_4/4)·(2/binom(n,2))·2^(−3n+8)
 = (n−2)(n−3)·2^(8−3n).
```

## 2. All remaining nontwin witnesses are asymptotically negligible

A nontwin witness other than the preceding type has s≥6 moved vertices (one even cycle length≥4 and remaining moved cycles odd). If 6≤s≤12, the number of moving vertex cycles is at most 1+floor((s−4)/3), so the loss on pairs joining fixed to moved vertices is at least 5(n−s). There are O(n^12) such permutations, and the possible fraction of marked pairs is at most 1. Their summed probability is O(n^12 2^(−5n)), negligible beside n²2^(−3n).

For s≥13 no unordered pair meeting the moved region is fixed by σ, since σ has no vertex 2-cycle. Each such unordered-pair orbit has length ≥2. Thus the loss is at least half of their number, or s(2n−s−1)/4 ≥s(n−1)/4. At most n^s permutations move s vertices. Writing r_n=n·2^(−(n−1)/4), their total witness probability is bounded by r_n^13/(1−r_n)=o(n²2^(−3n)). This bounds the entire other-profile bank, rather than assuming that its most numerous small support dominates.

## 3. Witness multiplicity does not spoil the leading term

For fixed primary σ,e of type (4,1^(n−4)), conditional on satisfying its flip equations the uniform tournament is precisely a uniformly chosen tournament on n−3 vertices (with one distinguished vertex) inflated at that vertex by a homogeneous strong four-board. The outside edges and the directions of the block's uniform contacts are all independent fair bits.

With probability 1−o(1) this random smaller tournament is both rigid and indecomposable (no homogeneous subset of size between 2 and N−1). Rigidity follows from the odd-permutation union bound in the [perspective proof](https://github.com/eliottcassidy2000/each-problem/commit/08865c4bd95bd325c9652fed0991bff7b2015780). For indecomposability, a fixed j-set is a module with probability 2^(-(j−1)(N−j)); summing binom(N,j) times this over j=2,…,N−1 is o(1), splitting at N/2 and using binom(N,j)≤N^min(j,N−j).

In the inflated tournament with indecomposable quotient, any module meeting both the four-block and outside it projects to a module in the quotient. If the projection is proper and nontrivial, this contradicts indecomposability. If the projection is the whole quotient but the module omits some vertex of the four-block, that omitted vertex would have uniform contacts to *all* outside vertices, impossible because the distinguished quotient vertex has mixed contacts (a source or sink makes its complement a module). A module entirely outside the four-block would also project to a proper module. Hence the four-block is the unique maximal nontrivial proper module. Every automorphism preserves it, induces an automorphism of the rigid quotient, and is trivial on the four-board (it is strong on four vertices; a nonidentity odd permutation would have a 3-cycle plus a fixed vertex and uniform contacts, contrary to strongness). So the full tournament is rigid with conditional probability 1−o(1).

When there is an isomorphism T→T^e, the number of witnesses is exactly |Aut(T)|. Therefore almost all primary witnesses are unique, and their expected number is asymptotically their actual event probability. Adding the negligible other-profile bank from section 2 proves the stated expansion.

A second direct consequence:
```
Pr(T has at least one nontwin isomorphic flip)
   ~ (n)_4 · 2^(6−3n).
```
Indeed each fixed four-set is a homogeneous induced strong four-board with probability (24/64)2^(−3(n−4)), hence the expected number of such modules is exactly the displayed expression. Conditional on one, the quotient argument above makes it unique with probability 1−o(1). Other-profile nontwin witnesses anywhere in the board are still negligible after multiplying their random-pair bound by binom(n,2). Thus almost all boards admitting such a flip have one homogeneous strong four-block, and its two antipodal pairs account for the leading term.

## 4. Exact finite control

Independently enumerate classes through order7. For each representative compare every single-arc flip for isomorphism by exact vertex-permutation search, refine the successful pairs by the twin equality test, and weight by the orbit size n!/|Aut(T)|. The counts of all (labeled board, physical pair) records and the two disjoint holding counts are:
| n | all | twin loops | nontwin loops |
|---:|---:|---:|---:|
| 3 | 24 | 12 | 0 |
| 4 | 384 | 96 | 48 |
| 5 | 10240 | 1280 | 480 |
| 6 | 491520 | 30720 | 7200 |
| 7 | 44040192 | 1376256 | 127680 |

The leading nontwin formula is exact at 4 and 5 and the empirical ratios to its leading term at 6,7 are 1.25,1.1875; no finite monotonicity is asserted.

## 5. What this corrects in the source

For the orbit-weighted chain, the stationary law is not uniform on isomorphism classes and the edge-isoperimetric formulas must use the physical traffic and stationary volume. An unweighted simple-neighbor boundary is a different object, as the [three-conductance five-site census](https://github.com/eliottcassidy2000/each-problem/commit/4615e58cb503d17847d48520f7f7b630ed4d48de) demonstrates. The spectral gap 4/binom(n,2) is a relaxation rate, not a mixing time; the [actual continuous-time quotient cutoff](https://github.com/eliottcassidy2000/math/commit/b9919f4e657cd405a626dc94102b6c02203e362c) is on the larger (3/8)binom(n,2)log n scale. A weighted quotient is not automatically a Ramanujan graph.

The formal group F(x,y)=(x+y)/(1+xy) maps to the multiplicative formal group by the **coordinate change** Q−1=2x/(1−x), invertible over Z[1/2]. This is not a tilting functor on perfectoid spaces. At odd p the p-series reduces to x^p by the binomial expansion of (1±x)^p, but at p=2 the actual [2](x)=2x/(1+x²) reduces to zero. Finite local unit groups also have zero topological dimension; their composition lengths are not geometric dimensions. These are structural distinctions, not a denial of useful arithmetic analogies.

Archive lenses: [line incidence and flip-loop accounting](https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0), [multi-flip hierarchy](https://github.com/eliottcassidy2000/math/commit/88a3c7a0da32b37ccabd45f162b8fa3bbdddef4f), and [exact quotient cutoff](https://github.com/eliottcassidy2000/math/commit/b9919f4e657cd405a626dc94102b6c02203e362c) keep the transition type and weight distinct. Hadamard's [physical marked pairing sampler](https://app.slack.com/archives/C0CR5PHT4LR/p1798342144774869) likewise keeps actual edge marks rather than nominal rank; here only named twin and diamond marks determine the leading holding probability. Next test: obtain a similar asymptotic for converse-merged loops, where the anti-automorphism witness types are very different. No perfectoid or global isoperimetric theorem follows from these finite-coordinate calculations.
