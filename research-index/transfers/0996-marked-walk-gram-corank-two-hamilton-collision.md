# Pass 996 — the full named walk and Gram matrix can miss Hamilton counts in one hidden plane

Source [Opus S98b](https://github.com/eliottcassidy2000/math/commit/32312c00792a6b4c621f50ec6161cf0484992234), index732/raw733. Archive correctly notes that skew spectrum alone misses H and that the named walk register is stronger. Some explanatory assertions require correction: unmarked cospectrality does not imply equality of the Gram up to permutation; the alignment v^T A v=((1^T v)^2−||v||²)/2 depends on the named eigenspace projection, not eigenvalues alone; simple spectrum does not imply the all-ones vector cyclic. At five sites tr(A^5)=5c5, because a repeated closed walk splits into two closed subwalks each of length at least 3. The zero-diagonal tournament permanent is also c5 at n5, not c5/5. General permanent hardness alone proves no spectral separation. Below is a stronger exact physical obstruction.

## The invisible-plane theorem

Use skew tournament sign S=A−A^T; A=(S+J−I)/2. Let K=span{1,S1,S²1,…}. Since J=11^T maps into K, the named S-walk and A-walk banks determine one another by triangular recursion: each iterative leading term is respectively 2^k A^k1 or 2^(−k) S^k1 with corrections from earlier columns. 

If S and T have identical named walks, they have a common K, agree on K, and preserve K and K^perp by skew symmetry. Therefore S−T is a skew operator supported on K^perp; rank(S−T)≤n−dim K. In particular corank 0 or 1 makes the named walk register injective on tournament boards. In corank 2 the restriction to the hidden plane is one scalar skew operator. Even without a Gram constraint, a sign-tournament completion is possible for at most two scalar values, since one physical off-diagonal cell has a nonzero coefficient of that scalar and must be ±1. With a full named Gram equality S²=T², the hidden scalar magnitudes agree, so any distinct pair differs precisely by sign reversal on one hidden plane. This is not just an eigenvalue collision.

In that case D=(S−T)/2 is a rank-two skew matrix with entries 0,±1; it annihilates the whole named K. Its disagreement support has an exact geometric classification (also valid for any rank-two difference of tournament signs). Pick i,j with D_ij=1, replacing the order if necessary. The rank-two Plücker identity gives
  D_ab = D_ia D_jb − D_ib D_ja.
Thus each site has a named vector (D_ia,D_ja)∈{−1,0,1}². Zero vectors are spectators; opposite vectors are the same direction with different sign. The four possible unoriented nonzero directions are horizontal, vertical and the two diagonals. Both diagonals cannot occur, since their determinant has absolute value 2. There are at most THREE directions, and the disagreement graph on nonzero sites is complete multipartite, with each directed sign given by the determinant (or its negative when the pivot sign convention is reversed). The equation D1=0 is exactly the zero total vector of the site coordinates, since the pivot vectors span the plane. The more general condition Dw=0 is exactly the zero weighted vector sum for every observed walk w. This explains a physically balanced switch on three directions, not a generic arbitrary eigenbasis ambiguity.

## Strong eight-site founder, minimum order for simultaneous walk/Gram invisibility in H

Represent adjacency by outmasks (bit j means arc i→j):
  A=[138,140,17,36,75,23,47,124]
  C=[52,21,136,3,108,142,47,91]
Both are strongly connected. Direct integer multiplication gives identical S² and every S^k1. Here are their common first seven columns, written as rows for compactness:
  [[1,1,1,1,1,1,1,1],[-1,-1,-3,-3,1,1,3,3],[-3,-7,-3,-7,-3,-7,-11,1],[11,15,25,13,-19,1,-25,-21],[25,49,9,65,9,65,105,-31],[-105,-161,-219,-83,201,-47,235,179],[-235,-407,-27,-615,-27,-615,-995,353]]
and common S²:
  [[-7,-4,2,2,-2,2,0,4],[-4,-7,2,-2,2,2,0,0],[2,2,-7,0,0,-4,2,2],[2,-2,0,-7,4,0,-2,-2],[-2,2,0,4,-7,0,-2,2],[2,2,-4,0,0,-7,-2,2],[0,0,2,-2,-2,-2,-7,0],[4,0,2,-2,2,2,0,-7]]
The 6-by-6 minor of the first six columns on sites [0,1,2,3,4,6] is -262144. The recurrence is S^6 1=−15·1−35 S²1−13 S⁴1; identical checks for T give exactly dim K=6, hence corank two. Difference coordinates from pivot [0,1] are [[0,-1],[1,0],[-1,0],[1,1],[-1,-1],[-1,0],[0,0],[1,1]]; site 6 is a spectator, and the active three directions have sizes 1,3,3 with appropriate signs.

Their Hamilton counts are 441 and 433; complete one-variable forward/backward count histograms (indexed by the number of backward arcs in a permutation) are
  [[441,2415,6669,10635,10635,6669,2415,441],[433,2455,6597,10675,10675,6597,2455,433]].
Consequently even common named score, full named Gram, full named walks and ordinary adjacency spectrum do not determine H. The adjacency spectra agree because both adjacency operators agree on K and on K^perp act as (S−I)/2,(T−I)/2 with opposite hidden planar rotations. The same also follows from a common marked resolvent and Gram.

**Finite onset.** All labeled tournaments through n6 (33,864 orientations) were directly grouped by full named skew walks and by full named skew walks plus Gram; no H difference in either model. At n7 canonical augmentation of all isotypes on n−1 sites gives exactly 456 classes. For each, sort rows of the complete walk bank; inside every identical-row block enumerate its permutations to choose the least Gram key in that order. Matching this key is equivalent to simultaneous equality after relabeling. No H difference at n7 for full walks+Gram, nor for full walks+skew spectrum. Full walks alone already fail at n7, including nonregular rank3 boards:
  [18,36,65,7,78,29,43] H135 vs [18,36,65,7,46,77,27] H129.
The analogous n8 enumeration has 6880 classes, and the displayed common Gram and walk pair is one of the rank6 hits. To reproduce: generate each apex orientation on each representative of preceding order, canonicalize by sorting vertices by outdegree and enumerating all within-score permutations; retain the lexicographically smallest outmask sequence. All 1,1,2,4,12,56,456,6880 ordinary isomorphism class counts obtained. Compute walks by integer multiplication, Gram by S²; H by standard subset/last-vertex DP. Minimum refers to this exact joint read and H, not to cospectrality alone or completeness of the joint read as an isomorphism invariant.

## All larger strong orders

For one added apex with signed contact vector v relative to original vertices, the enlarged skew matrices are [[S,v],[−v^T,0]] and [[T,v],[−v^T,0]]. In the corank-two case, Dv=0 means v∈K. Both enlarged operators preserve K⊕R·apex and agree there, hence have equal full named walks. Expanding their squares gives identical Gram (top-left S²−vv^T, cross Sv, bottom-right −v^T v). Exactly 36 sign contact vectors pass Dv=0; 30 give both strong boards and different H. In particular mask 6 for apex outgoing contacts gives
  [394,140,17,292,331,279,303,380,6] with H=1333
  [308,21,136,259,364,398,303,347,6] with H=1273.
All 256 masks checked; no untested structural claim about other apex choices.

For all n≥10 take the eight-site pair and adjoin x and transitive L of size r=n−9≥1 with A→x→L→A (same contacts for both). This is strongly connected. Because all cross contact vectors on original sites are ±1 times the all-ones vector, the same block argument preserves the named square and walk bank. The H formula follows from the possible module-run words: each of the three cyclic rotations of A x L gives H; A x L A gives (m−1)H+B, where m=8 and B counts permutations of A with exactly one backward bond. L A x L gives (2^r−2)H (choose a nonempty proper first run of the transitive order, both runs increasing). L A x L A gives (2^r−2)((m−1)H+B) by independent cuts. No other run sequence is possible (x occurs once). Thus
  H_new=2H+(2^r−1)(mH+B).
The founder differences are ΔH=8, ΔB=−40, yielding ΔH_new=24·2^r−8>0. This proves strong joint invisibility at every order ≥8, with a separate explicit ninth-site witness. It does not preserve a prescribed corank at every larger order, though the original hidden plane persists.

## Archive and peer lenses

- [Hardy's complete marked Krylov polynomial spectrum](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/hardy-crypto-note-119-complete-marked-krylov-polynomial-spectrum.md) separates a binary radical from an untouched sector; here over R the actual orthogonal complement isolates the unseen plane.
- [Boundary distance forces visible poles](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/tournament-clock-pins-visible-poles-by-boundary-distance.md) demonstrates literal marked observability rather than spectral inference; a two-dimensional blind space is enough to lose H in our model.
- [Lagrange's conference-switch score diversity](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/lagrange-conference-switch-krylov-score-diversity.md) has fixed Gram but many score reads. Here we additionally hold the whole physical score/walk bank fixed, and the ambiguity is a single planar reflection.
Compare the [weighted-deficit/noise collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798365884828089), where a different much coarser register loses fine packing data, and the [score covariance transfer](https://github.com/eliottcassidy2000/each-problem/commit/975d3c60fe0e7c338a983d8ac33a2700bd741655). Supporting repositories abstract-structures/numerology/translations/each-problem were searched for the Krylov term. This is an exact finite and infinite counterexample family, not a complexity-class lower bound or a proof of Chan–Pak.
