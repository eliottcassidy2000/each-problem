# Klein S11: all-prime doublet boundary and superpolynomial binary gaps

Source index 2555: [klein:2026-06-29:S11](https://github.com/eliottcassidy2000/math/commit/5f4ae0a6fb11be12bec50635ff547bc3159ec1ee). Its finite p=3,5,7,11,13 landscape suggested that 7 is the last prime where a doublet minimizes the nonzero binary Fourier gap. The suggested geometric genus interpretation is unbuilt/retracted, but the arithmetic frontier itself admits an all-prime elementary proof and a stronger asymptotic bound.

Write ζ=exp(2πi/p), and
    G(p)=min_{∅≠O⊊Z_p} min_{k≠0}|sum_{x∈O}ζ^{kx}|².
For every odd prime p the doublet gap is Δ(p)=4sin²(π/(2p)). Then:
1. A doublet attains G(p) iff p=3,5,7. At p=3 this is also the singleton value.
2. For every fixed r≥1 and odd prime p>2^(r+1)−r−2 with 2^r<p, there is a genuine binary 2^r-subset with gap at most (π/p)^(2r) 2^(r(r+1)).
3. As p→∞ over primes, G(p)≤exp(−(log p)²/log2+O(log p)), strictly positive for each p. In particular no inverse-polynomial floor uniform in prime p holds even for genuine binary sets. This is an upper bound on the global minimum, not a matching asymptotic.

## Doublet boundary
For p=3,5 use complementation; the nonempty proper subsets are singletons, two-subsets, or their complements. For p=7 the [previous exact classification](https://github.com/eliottcassidy2000/each-problem/commit/df663921b7b12121c87e3c229b21fb574071bd8f) shows the doublet and its five-set complement minimize. At every p≥11, use a=(p−1)/2, b=(p−3)/2. The set O={0,a,b,a+b} mod p has four distinct points. At character 1 its amplitude factors as (1+ζ^a)(1+ζ^b). Its square is
    4sin²(π/(2p))·4sin²(3π/(2p)) < Δ(p),
since 3π/(2p)<π/6. Thus no doublet is minimizing for ANY prime p≥11, not just the tested p=11,13. This is the arithmetic frontier; it does not turn the genus coincidence into a physical LRC map.

## Higher binary construction
For indices i=0,...,r−1 put e_i=2^(i+1)−1, a_i=(p−e_i)/2. All are integer. The e_i are positive superincreasing: e_i>sum_{j<i}e_j. Their sum is 2^(r+1)−r−2<p. Define O as the subset sums of the a_i mod p. If two subsets have the same residue, multiply by 2 to get equality of their e_i-sums modulo p. Those sums lie in [0,p), hence equal as integers, and superincreasingness forces identical subsets. Thus O is exactly a binary 2^r-subset without multiplicities; by the hypothesis it is proper. This matters: a signed small norm alone would not establish a binary core.

At the character 1, sum_{x∈O}ζ^x=prod_i(1+ζ^{a_i}). Each squared factor is 4sin²(π e_i/(2p))≤(π e_i/p)². Bound e_i<2^(i+1) to get the stated upper bound. Choose r=floor(log₂p)−1 for large p; then 2^r≤p/2, sum e_i<p, and
    log G(p) ≤ 2r(log π−log p)+r(r+1)log 2
             = −(log p)²/log 2+O(log p).
No probabilistic claim about which subset is minimizing is used. All maps are explicit.

In physical matrix terms, if T is cyclic shift on Z_p, convolution by the actual characteristic function of O is C=prod_i(I+T^{a_i}). Its Gram is the commuting product prod_i(2I+T^{a_i}+T^{-a_i}). The archive's doublet shifted-cycle adjacency is literally each factor, acting on the SAME p named vertices. The matrices commute, but their eigendirections are coupled; multiplying the separate minimum eigenvalues would generally be wrong. The construction aligns near-minimal modes by the explicit e_i. It supplies an exact product generalization rather than declaring distinct graph cycles independent.

For a lower bound, let m=|O| (replace by complement if m>p/2). Cyclotomic norm is a nonzero integer, and Parseval gives sum_{k≠0}|α_k|²=pm−m². By conjugate pairing and AM–GM on all other pairs,
    1≤G_O [(pm−m²−2G_O)/(p−3)]^((p−3)/2),
hence for p≥5 G(p)≥[ (p−3)/(floor(p²/4)) ]^((p−3)/2). This is far below the constructive upper bound, so optimal asymptotics remain open.

## Replay
Constructed the subsets for every prime 5..1009, checked cardinality by exact residue deduplication and checked the product identity numerically against the explicitly summed roots. Selected rows (p,r,cardinality, squared product):
- 5, 1, 2, 0.3819660112501051
- 7, 1, 2, 0.19806226419516174
- 11, 2, 4, 0.055922261427005356
- 13, 2, 4, 0.029231282380118892
- 31, 3, 8, 0.0004541072337889693
- 127, 5, 32, 7.67578764111038e-9
- 257, 7, 128, 7.750127512607407e-12
- 1009, 8, 256, 2.886832814994658e-20
The mathematical bounds and noncollision proof are exact; floating evaluations are diagnostic.

## Archive lenses
* [S31 doublet even-graph cycle](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/hypotheses/HYP-3590-the-cusp-value-is-the-even-graph-dual-not-the-tournament.md) identifies one shifted-cycle Gram. Here multiple factors act on a common marked cyclic board.
* [Gilbreath small-overlap transport](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euclid-gilbreath-small-overlap-transport-exponential-tail.md) uses superincreasing integer marks to preserve true binary addresses. Our residue difference check adds a wraparound guard.
* [Odd-prime star bank](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/mixed_prime_odd_bank_second_prime_center_witness_20261214.md) keeps physical subsets in a product identity before evaluating cost; here injectivity ensures that the product is a 0/1 indicator, not a multiset.
* The [peer complete graph Jordan chain](https://github.com/eliottcassidy2000/each-problem/commit/24c1a7b157fccdeab0a8459ad8f434d40761dfbd) retains the graded rotation action rather than the order alone. The current product aligns actual common Fourier frequencies; independent minimum spectra would lose that alignment.

This theorem only concerns the abstract binary Fourier gap. The source's proposed physical LRC-to-modular map is retracted, and the earlier weighted-core obstruction and normalized cusp audit establish other missing hypotheses. The finite p=7 gap stays positive; this result does not establish the uniform per-descent floor or disprove LRC. 
