# Half-turn overlap reconstructs deterministic forests but two gap histograms miss mixtures

Transfer 582/5413, index318, [Kind-Pasteur S110h](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5) is a metadata start receipt; the underlying tiling/gap analysis is [S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c). Extend [transfer 581](https://github.com/eliottcassidy2000/each-problem/commit/8d21c92884fe49f2f4343a8a40b2ab54972d2255), which proves generator wrapped-gap histogram recovery for a deterministic forest. At the other extreme, a half-turn gap on even n gives a perfect matching, not a cycle. It too reconstructs a deterministic forest. However, joint availability of the two separate marginal histograms does not identify all mixtures.

## Half-turn formula and first-difference budget

Let F have q edges in r nontrivial paths of lengths l_i, q+r<=n, n even. Uniformly relabel F and let Z count overlaps with M={(i,i+n/2):0<=i<n/2}. Set Q_0=1,Q_1=1+x,Q_l=Q_(l-1)+xQ_(l-2), the matching polynomial of the l-edge path (ordinary generating variable counts matched edges). Then

E binom(Z,m) = [x^m] product_i Q_(l_i) / ((n-1)(n-3)...(n-2m+1)), 0<=m<=n/2.

Indeed a selected subset can fit in M iff it is a matching. The probability a uniform perfect matching contains m specified disjoint edges is the displayed reciprocal by successively matching their named endpoints. The first moment, multiplied by n-1, gives q. The normalized second is binom(q,2)-(q-r), giving r whenever q>=2. Cases q<=1 are already unique.

Given equal q,r, define ell as the shortest length with differing multiplicity, delta the first-minus-second multiplicity there. The first differing coefficient is degree ell+2, and its difference is -(-1)^ell delta. Proof: roots alpha=(1+sqrt(1+4x))/2, beta=(1-sqrt(1+4x))/2 of the recurrence, Q_l=A alpha^l+B beta^l with B=(alpha-1-x)/(alpha-beta)=-x²+O(x³), A=1-B, beta/alpha=-x+O(x²). Thus log product=r log A+q log alpha+sum mult(l) log(1+(B/A)(beta/alpha)^l). The first unequal term is exactly claimed, unchanged by exponentiating. Since products are polynomials of degree at most n/2, the distinguishing moment always exists in the physical bank. In particular for q=2k even components, fixed r>=2 and k>=r+2, the sharp budget is the same M=2 floor((k-r+2)/2) as for the generator gap, by the same partition comparison: cancel common components; at least two remain, their lengths on one side at least ell+2. Extremizer is r-2 shared length-2 paths, then (ell,Q-ell) vs (ell+2,Q-ell-2) with Q=2(k-r+2), ell=2floor((k-r)/2). Example (2,6) vs (4,4) products [1,8,22,24,8] and [1,8,22,24,9], first split moment four.

## Marginals cannot recover mixtures

The exact half-turn histogram alone has its first fixed-(k,r) even-shape mixture ambiguity at k=7, r=3:
(2,2,10)+(4,4,6) versus twice (2,4,8).
The Q products are exactly equal in these combinations, so the equally weighted two-shape mixture and the deterministic middle shape have identical half-turn histograms at every admissible even n>=18. The P-product difference is 2x^8+4x^9+2x^10, so the generator histogram does distinguish these populations.

More strongly, at k=9,r=3 the two separate marginal histograms together have their first fixed-(k,r) mixture collision:
mixture A uniformly chooses (2,8,8), (4,4,10), (6,6,6);
mixture B chooses (2,6,10) with probability 1/3 and (4,6,8) with probability 2/3.
Both have equal sums of P products and Q products, hence identical generator and half-turn marginal histograms at every even n>=22. This is not equality of the joint law of the two simultaneous counts.

There is an algebraic explanation stronger than separate coefficient comparison. For any two-exponential family U_l=A alpha^l+B beta^l over a commutative field, expand the product on three components with sum q:
product U_l=A³alpha^q+B³beta^q + A²B sum_l alpha^(q-l)beta^l + AB² sum_l alpha^l beta^(q-l).
Thus over a population of three components the expectation depends only on the mean length-multiplicity vector, not how the lengths are paired into triples. Our two populations have exactly equal vectors (counts across three samples at lengths 2,4,6,8,10 are 1,2,3,2,1 on both sides). Every two-state recurrence with two distinct characteristic roots is subject to this identity. Polynomial identities extend to repeated roots by specialization. Scaling all lengths by the same positive integer, or appending identical components to all samples, preserves the collision. In the actual fixed-component-count Walsh energy shell the two populations are not claimed to have their natural energy probabilities; these are explicit different mixtures demonstrating the observer's limitations.

## Exact verification

All admissible positive forest partitions at n=2,4,6,8: 173 half-turn binomial moment comparisons, 895,084 permutations. For all pairs of distinct positive partitions of q<=25 with the same r, 469,465 comparisons of first-difference degree and coefficient matched the rule. For smallest mixture ambiguity, modular Gaussian elimination of products Q over F_101 verifies full column rank for all 21 fixed-(k,r) even-partition groups k<=6; concatenated P and Q coefficient vectors full column rank for all 36 groups k<=8. Full modular rank proves rational independence (nonzero minor); at k=7 and k=9 the above exact integer polynomial identities prove dependence.

Replay: generate all partitions of k, double parts; construct arrays P_l and Q_l by recurrences; multiply per shape. Pad coefficient vectors to common degree (for even lengths degrees are 2k and k, respectively). Reduce rows mod 101, eliminate previously chosen pivots, count independent rows. For mixture tests multiply and add with signed integer coefficients (+1,+1,-2) and (+1,+1,+1,-1,-2) as above. For direct histogram tests enumerate all vertex relabelings and count edges with ordinary gap n/2, compare integer factorial numerators. This is exact arithmetical verification, not a statistical fit.

## Three archive lenses

* [Silent tournament density ladder exact mixtures](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/gauss_silent_tournament_density_ladder_exact_mixtures_20261212.md) distinguishes named cycle orbit types and their mixtures; here the two-state marginal explicitly loses triple pairing.
* [Square-sum attachment lattices, complement](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/attachment_lattices_square_sum_20261023/complement/README.md) shows how full named comparisons carry the permutation; our random relabeling count is a deliberately weaker observer.
* [No-three-line diagonal density audit](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/overnight8_20260906_no3line_diagonal_density.md) distinguishes statements uniform over types from statements identifying their mixtures.

Peer [exact connector cost](https://github.com/eliottcassidy2000/each-problem/commit/00a1a239b587784923ccfaa5bd8c39b838a1b4e7) keeps actual missing-neighbor incidences, rather than the same-size collection of indistinguishable deletion indicators. In this setting the next target is joint generator/half-turn counts or an intermediate cycle-length observer that resolves the explicit mixture collision. No exact Chan-Pak attainment or independent Walsh-noise inference.
