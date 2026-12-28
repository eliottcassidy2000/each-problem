# Eight-label simultaneous observer atlas for the Petersen binary module

Conversation pass 30, chunk 44. Prior archive work already identifies the 15 nonzero states with Petersen edges, the F4 spread, the doily, and the counts 35 lines, 56 spreads, 28 nondegenerate forms. Here we keep ALL forms simultaneously and derive an exact common-observer budget. The Klein quadric/S8 coordinates are classical; the contribution is the explicit common-isotropy and minimum-bank calculus in this marked setting, not a new discovery of the finite groups.

## 1. One eight-label chart for 28, 35 and 56

Let V=F2^4, the four-dimensional Petersen binary module. In the six-dimensional space W of alternating forms on V define
Q(b)=b12 b34+b13 b24+b14 b23.
This is the Pfaffian; Q(b)=1 exactly when b is nondegenerate. Its polar form is the sum of complementary-index products.

Let H be the space of even subsets of an eight-set modulo complementation, with addition symmetric difference and quadratic form q([S])=|S|/2 mod2, polar product |S∩T| mod2. Both are split six-dimensional quadratic spaces; explicitly map coordinate vectors (12,34),(13,24),(14,23) in W to these pairs of 4-sets in H:
(1234,1235), (1456,2456), (3457,1267).
Each set has q=0, the paired intersections are odd, and all other intersections even. This is an explicit hyperbolic basis, establishing an isometry.

The 28 nondegenerate forms become the 28 two-subsets of eight (their complements of size six represent the same classes). To each 2-dimensional subspace L=⟨v,w⟩ of V assign the alternating form c_L whose coefficient ij is the complementary Plücker coordinate v_k w_l+v_l w_k. It has Pfaffian zero and is nonzero; the 35 lines give exactly all nonzero singular vectors. Thus L becomes a 4|4 bipartition of eight. Moreover the polar form B_Q(b,c_L)=b(v,w). So L is isotropic for b iff both endpoints of the edge representing b lie in the same shore of the bipartition. Two physical lines of V are disjoint iff the polar product of their Plücker vectors is one, since it is the determinant of their four spanning vectors.

If forms b,g correspond to incident edges of K8, their sum corresponds to the third edge of the triangle. The common isotropic lines are the five 4|4 splits placing the three triangle labels on one shore, with any fourth label. Their pairwise intersections in the chosen same shore have size three, hence the five physical lines are pairwise disjoint and form a spread. If b,g correspond to disjoint edges, there are seven common lines (one with the four endpoints together, six with the pairs on opposite shores); there cannot be a common spread, since any third compatible form arising from their sum would have Q=0.

For completeness every spread arises from a triangle. Choose two spread lines as coordinate axes and normalize a third to the graph of I. The two remaining lines are graphs of 2×2 invertible matrices A with A+I invertible and pairwise-invertible differences. There are exactly two such matrices (the elements of order three in GL2(F2)); they are A,A+I. This is the F4^2 spread. Its three compatible forms are the traces Tr_F4/F2(λ det), λ∈F4*, since these vanish on each scalar line and are nondegenerate. Conversely the compatible form space consists of these and zero: vanishing on both coordinate lines leaves one mixed bilinear form; vanishing on all sloped F4-lines forces C(ax,y)=C(x,ay) and symmetry in the scalar coefficient, hence C=Tr(λ det). Thus every spread is one triangle in the eight-label chart.

This gives the full incidence system:
  form = pair (28);
  spread = triple (56);
  physical line = 4|4 split (35).
A spread belongs to a form iff the pair is inside the triple. A line belongs to a spread iff the triple is contained in one shore. A fixed form has six spreads (one for every label outside its pair), and 15 lines (choose two additional labels for its shore). Two of those six spreads meet in a unique line, giving the six-spread/15-line doily dictionary literally. Each line is isotropic for 12 forms and belongs to eight spreads.

## 2. Exact arbitrary-bank common-isotropy count

For any collection of chosen nondegenerate forms, take the graph G of their edges on the full eight-label set (including isolated vertices). Let c_1,…,c_k be its component sizes. A common isotropic line exists precisely when some union of components has four vertices. The exact number of such lines is
  1/2 · [z^4] Π_i (1+z^{c_i}).
Every split is counted twice by complementary shores. This is an exact common-observer criterion for arbitrary banks, not a moment or overlap approximation.

The number of common spreads is binom(8−u,3−u) if u≤3 and zero otherwise, where u is the number of labels used by the edge bank. In particular two forms are compatible with a common spread iff their edges meet; three pairwise-compatible forms may form a triangle (one common spread, five common lines) or a three-edge star (no common spread, one common line). Pairwise data do not certify the third form. The compatibility graph is the triangular graph T(8), with parameters (28,12,6,4). Of 378 pairs of distinct forms, 168 incident pairs have five common lines and 210 disjoint pairs have seven. Exactly 56 of the 336 triangles of the compatibility graph are actual compatible triples (the others are stars); the 56 are the additive zero-sum triples.

## 3. Exact minimum bank sizes and equality patterns

At most three forms always leave a common isotropic line. Indeed with at most three graph edges, a component of size four gives a split immediately; otherwise the nontrivial components are at most a size-three component plus an edge or three edges of size two, and can be completed to four from other components. With four edges, a component of size five is possible and then no four-component union can exist. If all components have sizes at most four, a size-four component suffices, and the remaining possible maximal patterns with four edges are (3,3,1,1), (3,2,2,1), (2,2,2,2), all permitting a four-union. Patterns with fewer merges also permit one. Thus **the minimum is four forms**, and the optimum patterns are precisely trees on five labels, with three isolated labels. There are binom(8,5)·5^3=7,000, the product 56×125 from a literal choice of support and Cayley tree, not a Pollock implication.

Exactly three forms can isolate a single common line (the first possible budget). The graph must be a tree on four labels: then the 4|4 split is forced. With fewer merges or disconnected three-edge graphs the component list gives three or more common lines. There are binom(8,4)·4²=1,120 such banks. Two incident forms already isolate one spread, but leave five lines; these are different recovery objectives.

## Exact replay

Enumerated 35 lines, 56 spreads and 28 nondegenerate forms in the independent four-dimensional bit-vector chart; verified 420 pairs of spreads within their respective forms and 420 transvection actions. Independently enumerated all 24158 edge banks of sizes 0–4 in the eight-label chart, comparing the component coefficient to direct tests on 35 bipartitions. Exactly 7,000 four-form banks have zero common lines; exactly 1,120 three-form banks have one. No solver tolerance involved.

## Archive and peer connections

- [Signed incidence atlas](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/free_bits_signed_incidence_20261028/THEORY.md) already gives the 28/35/56 counts and trace-form compatibility; here the simultaneous edge-bank problem retains intersections of entire forms.
- [Diagonal rank-four erasure and quadratic bound](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/kaczynski_diagonal_rank_four_erasure_quadratic_bound_20261214.md) gives the Plücker/Pfaffian singular test, permitting the explicit eight-label atlas.
- [Petersen perfect-matching syntheme banks](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/weil-crypto-028-petersen-binary-matching-syntheme-banks.md) keeps named six-matching coordinates; those are recovered relative to ONE form in the larger eight-label chart.
- Peer [marked Moore permutation-cover restriction](https://github.com/eliottcassidy2000/each-problem/commit/a89931ba7e9ebc1f0c6cccea03e356d6d0ff12b2): similarly retains the named port action, but the present form-bank obstruction concerns finite binary geometry only.

The next test is a physical incidence construction in which more than one symplectic form is forced simultaneously, rather than selected by the observer. Nothing above proves a bound on the degree-57 Moore graph or equivalence with Chan–Pak.
