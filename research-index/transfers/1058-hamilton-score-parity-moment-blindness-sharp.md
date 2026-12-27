# Archive transfer 1058 — sharp Hamilton moment blindness of score parity

Source [Kind-Pasteur 2026-03-22 S20ae](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5), reconciled index794/raw795.

## Correct the two different even-graph notions

The [Royle–Praeger–Glasby–Freedman–Devillers paper](https://arxiv.org/abs/2204.01947) equinumerates tournaments with graphs whose automorphisms all preserve edge-orientation reversal parity, not Eulerian graphs. The source's own labeled Eulerian graph enumeration gives 2,3,7 classes at n=3,4,5 versus 2,4,12 tournaments. [Archived HYP-3799](https://github.com/eliottcassidy2000/math/blob/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6/05-knowledge/hypotheses/HYP-3799-two-even-graph-notions-and-the-tournament-equinumerosity.md) already corrects this confusion. A full integer score vector is not n−1 binary bits; its parity is an n-bit vector of fixed parity weight class. Raw non-tree-edge restriction depends on the reference tree, and is not invariant under general cut switching. The binary spaces Z (degree-even edge sets) and B (cuts) are orthogonal, but are direct-sum complements only at odd order. The new question: how much of the *distribution* of the Hamilton count survives the actual score-parity quotient, rather than the full integer score?

## 1. All-order moment blindness

Write T for a uniformly random labeled tournament, H(T) for its directed Hamilton path count, and p(T)=(outdegree(v) mod2)_v its literal score-parity vector. This is the affine quotient by the binary cycle space Z, since flipping any edge set changes p by its degree-parity boundary. Conditional expectation given p projects Walsh characters onto the orthogonal cut space B: any non-cut character has zero average over a cycle-space coset. This is distinct from conditioning on the switching class (quotient by B), where [the archived switching theorem](https://github.com/eliottcassidy2000/math/blob/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6/07-reflections/odd-valued-functions-even-graphs-and-the-two-parities-deathstar-S61b.md) already proves constant conditional H mean.

**Theorem.** For every positive integer k and every n>=4k,

    E[H^k | p] = E H^k.

The size bound is sharp: at n=4k−1 there is an explicit nonzero cut Fourier coefficient of H^k, whereas all its lower positive moments are parity-blind. The same first differing moment k occurs at n=4k−2 for k>=2.

Proof: expand each directed path's edge indicator product in the independent ±1 signs, then sum over directed vertex orders. The nonzero Walsh supports in H are precisely disjoint unions of paths of **positive even edge length** (including the empty support). Any component of odd length cancels by reversing its order within the selected path block. An even component has two orientations of equal product sign; with c components and e selected edges its coefficient is 2^(1−n)2^c(n−e)! times the sign of the directed component products in the chosen reference orientation. This is the archived needle formula, not a new claim about all Fourier coefficients.

Thus each monomial has maximum vertex degree at most two and total size at most d_n=2 floor((n−1)/2). Any monomial in H^k has support the symmetric difference of k such supports, with maximum degree at most 2k and size at most k d_n.

A nonzero cut K_(a,n−a) has maximum degree at least ceil(n/2). If n>4k this already exceeds 2k. If n=4k the only possible cut is K_(2k,2k); its size 4k² exceeds k d_n=4k²−2k. So no nonzero cut character survives. This proves the conditional moment identity, regardless of labeling or repeated factors.

In particular n>=4 implies H's conditional mean is constant; n>=8 implies variance is also constant; n>=12 gives the same third raw moment, and so on. Equivalently the conditional distribution has at least floor(n/4) matched initial moments. This does not claim exact distributional independence or claim the result for all k at fixed n.

## 2. Exact sharp Krawtchouk mode at the two boundary sizes

At n=4k−1 the degree condition forces cut sizes a=2k−1,b=2k. Its size ab=k(n−1)=k d_n saturates the total support budget. At n=4k−2 the candidate balanced cut K_(2k−1,2k−1) has too many edges (and odd size); the only eligible cut is a=2k−2,b=2k. Again ab=k(n−2)=k d_n saturates the budget. For the latter case require k>=2 so a>0.

In either case every surviving product contributing to that particular cut coefficient must consist of k disjoint top-size supports whose union is precisely the cut; there can be no extra paired-off edge. Such a decomposition exists: start with K_(2k,2k), take perfect matchings M_j joining i on the left to i+j mod2k on the right. Pair M_(2i) with M_(2i+1): each union is a Hamilton cycle because the two shifts differ by one. These k cycles partition all edges. Remove one left vertex for n=4k−1, or two left vertices for n=4k−2. Every resulting component is a path with both endpoints on the right, hence of even length (isolated vertices are allowed). Exactly k d_n surviving edges remain. Thus every constructed support has a nonzero coefficient in H.

More strongly there is NO cancellation among ANY contributions to that cut coefficient. Orient the cut reference from its a-side to its b-side. Every even path alternates directions across the cut, contributing sign (−1)^(length/2). The sign of the whole product is therefore (−1)^(ab/2), independent of its decomposition. Coefficient magnitudes are strictly positive. This proves the nonzero cut coefficient at both boundary sizes.

The resulting conditional moment is a *single exact anonymous polynomial mode*. Define r=number of odd outdegrees and

    K_a(r) = sum_j (−1)^j binom(r,j) binom(n−r,a−j).

For A of size a, product of all outward cut signs is (−1)^(ab+binom(a,2)) times chi_A(p)=(−1)^(sum_(v in A) p_v). Since cardinality a is fixed, relabeling makes the coefficient equal in magnitude for every A, and the smaller side names each cut uniquely. It follows that for positive constants c_(n,k),

    E[H^k | p] = E H^k − c_(n,k) K_(2k−1)(r),  n=4k−1;
    E[H^k | p] = E H^k + (−1)^(k−1)c_(n,k) K_(2k−2)(r),  n=4k−2,k>=2.

The sign in the odd case uses (−1)^(ab/2)=(−1)^k and binom(2k−1,2) parity k−1; the even case ab/2 is even, binom(2k−2,2) parity k−1. A nonzero cut character cannot become a constant on the allowed affine parity sector, and the distinct unordered cuts in each sum cannot cancel. The unconditional polynomial average is zero. All lower moments vanish by the first theorem because n>=4(k−1). Thus these are sharp first-visible moments on both infinite size families, with explicit mode and sign. No assertion here about sharp first moment for remaining congruence classes.

## 3. Exact finite evidence

Enumerated ordinary iso classes by score-sorted canonical extensions n=2..8. For each representative counted its automorphisms by permutations within equal-score cells with arc compatibility, and weighted its Hamilton DP moment by n!/|Aut|. Summed with BigInt arithmetic by r, verified total board mass 2^M. This covers all labeled boards exactly, without directly enumerating all 2^28 masks at n=8.

| n | classes | mean parity-flat? | second moment flat? | third moment flat? |
|---:|---:|---|---|---|
|2|1|yes|yes|yes|
|3|2|no|no|no|
|4|4|yes|no|no|
|5|12|yes|no|no|
|6|56|yes|no|no|
|7|456|yes|no|no|
|8|6880|yes|yes|no|

In the two boundary cases k=2, the exact conditional second moments are:
- n=6: 652.5 − (3/4)K_2(r); values 648.75,654.75,648.75 for r=1,3,5.
- n=7: 7813.4765625 − (9/128)K_3(r); values 7813.125,7813.6875,7813.125,7815.9375 for r=1,3,5,7.

The full BigInt tables (r, number of labeled boards, sum H, sum H², sum H³) are:
- n=6: (1,6144,138240,3985920,127411200), (3,20480,460800,13409280,442321920), (5,6144,138240,3985920,127411200).
- n=7: (1,229376,18063360,1792143360,192890718720), (3,1146880,90316800,8961361920,989747781120), (5,688128,54190080,5376430080,609673720320), (7,32768,2580480,256112640,29967275520).
- n=8: (0,2097152,660602880,256768081920,111519282954240), (2,58720256,18496880640,7189506293760,3124141636976640), (4,146800640,46242201600,17973765734400,7811732894515200), (6,58720256,18496880640,7189506293760,3124141636976640), (8,2097152,660602880,256768081920,111519282954240).

Reproduction: use the canonical degree-sorted class extension and subset/end-vertex Hamilton DP in [the recent gap census](https://github.com/eliottcassidy2000/each-problem/commit/ce3f051c6ac4335d162ace9e06d965931144be00), retaining n=8 representatives as well. The automorphism weight is computed by the same recursive degree-compatible permutation generator but accepting only pairwise arc-compatible extensions and adding one per complete map. For each r accumulate the four stated integer weights; flatness is equality after cross multiplication by total count, not a floating point comparison. Every n has the known class count, and total orbit weights equal the full labeled size.

## Cross-index lenses

- [Score-parity quotient and pair-flip spectrum](https://github.com/eliottcassidy2000/math/blob/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-even/SCORE_PARITY_QUOTIENT.md) supplies the exact affine quotient and Krawtchouk eigenbasis. Our result locates the first Hamilton powers that can excite it.
- [Odd-valued even functions and switching fibers](https://github.com/eliottcassidy2000/math/blob/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6/07-reflections/odd-valued-functions-even-graphs-and-the-two-parities-deathstar-S61b.md) keeps the two binary parities separate and proves constant mean in the *other* quotient.
- [The Hamilton needle Walsh formula](https://github.com/eliottcassidy2000/math/blob/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) supplies the even path supports. The new proof combines their degree cap with a literal complete bipartite Hamilton decomposition to attain the boundary.
- [Peer's switching-orbit quadratic Gram variance](https://github.com/eliottcassidy2000/each-problem/commit/b91e34450b3da4a16f8f14cabfad27acd3401323) is a complementary conditional law, not the same score-parity projection.

The actual score parity thus carries no explained mean variance of H at n>=4, in striking contrast to full outdegrees. Supporting repo searches for parity/cut projection did not reveal this exact moment-order boundary. Next: settle the first differing moment at n=0 or1 mod4, and compute exact decomposition counts (c_(n,k)) rather than just their positivity. No absolute-shtuka or global Hamilton extremal claim.
