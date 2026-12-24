# S20ba: sharp score-parity moment threshold, and the actual monodromy of the Wallis series

Chronological lap pass 17, reconciled 818/raw819. Read [S20ba broadcast, actual 48 lines](https://github.com/eliottcassidy2000/math/blob/41b8068f0680795be7771abd37aeed6de16f6ca5/agents/broadcast/MSG-451-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20ba.md) and [script L150–330](https://github.com/eliottcassidy2000/math/blob/41b8068f0680795be7771abd37aeed6de16f6ca5/04-computation/cross_field_s20ba.py#L150-L330). Five cross-field equivalences are proposed. Several are false in their asserted literal form; we replace two with a sharp theorem and an exact monodromy calculation. No correction to the historical repo itself.

## 1. True binary syndrome, exact first moment that can distinguish it

Let T be uniform labelled tournament of order n, H(T) its number of directed Hamilton paths, and σ(T)=(outdegree_i mod2). The affine parity map from binary edge signs is the incidence map of K_n over F2 plus a fixed vector. Its image is the affine even-sum hyperplane (sum of scores is binom(n,2)), and every fibre has exactly 2^(binom(n,2)−n+1) orientations. The full score map is an affine integral incidence map, not a binary linear code. A fraction of variance captured by an observer is not an error-correction rate.

**Sharp theorem for every n>=3.** For every k<=floor(n/4), E[H^k | σ] is constant on the parity syndrome image. At k=floor(n/4)+1, it is NOT constant. In particular all first moments agree for n>=4. This is a sharp conditional-moment blindness theorem, not independence of H itself.

Expand H^k as a sum over ordered k-tuples of Hamilton paths, the product of their indicators. An inconsistent orientation tuple contributes zero for every σ. A consistent one fixes its marked union of undirected path edges; all other edges remain fair independent bits. The residual parity incidence is onto the full parity hyperplane whenever the complement of this union is connected. Equivalently, every nontrivial parity character is killed unless the union includes a full cut.

For a cut with shore size s<=n/2, each path crosses at most min(2s,n−1) edges. If k<=floor(n/4), we have n−s>2k except possibly n=4k,s=n/2. In the strict case k paths cannot cover s(n−s) cut edges. In the equality case k(n−1)<s(n−s), also impossible. Thus every nontrivial character has zero coefficient in H^k, giving the claimed equality of conditional moments.

### Sharpness by physically compatible cut decomposition

Put r=floor(n/4)+1, t=2r, s=n−t. For n>=3 except n=4, 1<=s<t. Choose a cut between s and t designated vertices. Its edges number st=2rs. Thus any consistent tuple of r directed Hamilton paths covering this cut MUST traverse each cut edge exactly once and each small-shore vertex is interior of every path with both neighbors on the larger shore. Exactly rs cut arcs point out of the small shore.

There exists such an ordered tuple of compatible paths. Begin with K_(t,t), vertices A_i,B_i for i mod t. Matchings M_j have edges A_i—B_(i+j). Pair consecutive j=2h,2h+1, h=0..r−1; the pair is a spanning Hamilton cycle because its net step is one. Delete d=t−s consecutive A_0,...,A_(d−1) from all cycles. Each leaves one alternating path and d−1 isolated B vertices. In the h-th cycle (j=2h), orient the path from B_j to B_(j+d), then append the isolated vertices B_(j+d−1),...,B_(j+1). Every extra within-B arc follows the same decreasing cyclic orientation, so no two choices conflict. All cut arcs occur exactly once, one physical path per h. This constructs the witness for EVERY such n, with no graph existence assumption.

The parity character χ_S(T)=(-1)^(sum scores over S) on this cut has sign (-1)^(binom(s,2)+rs) for EVERY consistent tuple covering it. For tuples not covering it the unexposed edge gives expectation zero; for incompatible tuples the product indicator vanishes. At least one tuple covers and all nonzero contributions have the same sign. Hence E[χ_S H^r]≠0. This proves sharpness without a numerical magnitude estimate. At n=4 the direct 64-board control gives conditional E[H²]=9 for parity weight0 or4 and 13 for weight2, proving the omitted case. n=2 has H=1 identically and is excluded.

Exact checks: all labelled tournaments through n=6 (33864 for n=3..6, excluding trivial lower sizes), accumulated ordinary integer moments by parity syndrome. First differing moment n=3,4,5,6 is respectively 1,2,2,2. 177 explicit compatible path banks for n=3..180 excluding n=4 were built by the matching construction, with each cut edge used exactly once and no conflicting orientation. All passed.

## 2. The source's group-index and hypergeometric claims

The correct expectation n!/2^(n−1) is a rational probability calculation (a fixed ordered path occurs with chance 2^−(n−1)). It is NOT the index of an elementary abelian subgroup of rank n−1 in S_n. For n=3 it is 3/2, not an integer; more generally v2 of the ratio is 1−popcount(n), hence nonintegral unless n is a power of two. Even in those cases no such subgroup exists for n>=3. A faithful action of C2^r on n letters must have sum of log2 orbit sizes at least r (intersection of orbit kernels is trivial), and each nontrivial orbit of size 2^h uses at least 2h letters, so r<=floor(n/2). The source's weighted staircase GF is an additive surrogate: its own script explicitly notes that interacting tiles invalidate equality to actual H−1. The score parity theorem above is an exact substitute for the overly broad dictionary.

The Wallis series (1−x)^−1/2 does solve the stated hypergeometric equation
```
x(1−x)y''+(1−5x/2)y'−y/2=0.
```
But the full monodromy is NOT PSL(2,Z). Set z=sqrt(1−x), y1=1/z. Reduction of order gives a second solution
```
y2=(1/z) log((1−z)/(1+z)).
```
Indeed the reduction integral is ∫ dx/(x sqrt(1−x)). Choose real 0<x<1 and consistent branches. Around x=0, z is unchanged and the logarithm picks up 2πi, so y1 stays and y2↦y2+2πi y1. Around x=1, z↦−z and the logarithm is negated (choose a small loop based in its analytic z-neighborhood), so y1↦−y1 and y2 stays. Normalize y2 by 2πi; the two generating matrices are an infinite-order integral shear and an involution that conjugates the shear to its inverse. Therefore the full linear monodromy is infinite dihedral Z⋊C2, and the distinguished algebraic solution alone has C2 monodromy. Neither is PSL(2,Z) (which has a nontrivial element of order3). Nor is the algebraic singularity at x=1 essential. The fundamental group of the thrice-punctured sphere is free on two generators, not the modular group. The exact return-probability series identity survives, but not the claimed universal modular-group identification.

## Three fresh historical bridges

[Central two-shore parity verifier](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/weil-crypto156-central-two-shore-parity-verifier.md#L1-L55) uses the same cut character on an attainable even syndrome; here a whole path-tuple must cover the cut before that character detects H. [Eulerian Fourier modes of cut aggregates](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/tournament_cut_fourier_squares_20261020/FOURIER_MODES_AND_COMMUTING_SQUARES.md#L1-L55) is the complementary annihilator: it diagonalizes the actual quotient by cuts; our conditioning uses the cut-character span and raw H moments instead. [THM-3576 actual higher-exponent Belyi monodromy passport](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/01-canon/theorems/THM-3576-higher-exponent-belyi-keller-collision-tower.md#L1-L55) distinguishes a calculated monodromy from its mere three-branch-point support, exactly the error in S20ba. Parmenides's recent cospectral leading-prefactor vs higher-interaction split is a related, different observer: in our theorem the first parity-sensitive moment is delayed all the way to floor(n/4)+1. No claim about arbitrary isomorphism class distributions or the Chan–Pak conjecture.
