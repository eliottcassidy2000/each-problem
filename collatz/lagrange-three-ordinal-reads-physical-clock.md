# Three ordinal observables on actual positive starts up to the binary clock

Extend the [two-switch local theorem](https://github.com/eliottcassidy2000/each-problem/commit/8534662fc906933c900f345ca6b01a107314c778) and the [conditional free-gap identity](https://github.com/eliottcassidy2000/each-problem/commit/bbaed06f1075d98d0d08447a52a5a54e69b10124). This gives a full lattice law for the surprise, number of free cuts and total valuation simultaneously, and transfers it to physical Syracuse orders. The distinction between a coefficient and an actual order is essential; compare the [local ordinal guard](https://github.com/eliottcassidy2000/each-problem/commit/43b7828bec44419a78ba2b5694f44387ae4a1afc).

Choose x uniformly among odd integers in [X,2X), B=log₂ X. Let n→∞ with

    B ≥ 2n + √n log n.

Write u₀=x, a_i=v₂(3u_{i−1}+1), u_i=(3u_{i−1}+1)/2^{a_i}, T=Σ_{i=1}^n a_i. Let π be the order of u₀,…,u_n from **largest to smallest**, with ties broken by index. Let F count cuts where the earlier time prefix is entirely first in this order. Take I to be the nearest integer to −log₂ of the actual probability of the observed π in this experiment. It is not the surprise of the individual valuation vector.

**Theorem.** With ρ the [two-drawdown constant](https://github.com/eliottcassidy2000/each-problem/commit/cefa4c20c89365d9a2c779b92078fe5cc5534435), μ=(2−2ρ,ρ,2), for some positive definite Σ, uniformly over b∈ℤ³,

    n^(3/2) Pr((I,F,T)=b) = φ_Σ((b−nμ)/√n) + o(1),

where φ is the centered normal density. Each coordinate subvector also satisfies its corresponding local limit. Thus fixing the exact free count and exact total anywhere in a bounded central √n window leaves a nondegenerate one-dimensional Gaussian local limit for the information. No conclusion for one fixed infinite orbit.

## Generic third coordinate

First use iid geometric letters P(a=k)=2^(−k), α=log₂3 and heights S_i=Σ_{j≤i}(a_j−α). Rank by increasing S_i. The [compiler](https://github.com/eliottcassidy2000/each-problem/commit/63d88d944c1c9cca36fd4cfa58fd75a767e5cdf3) gives integer information I, before rounding. In the notation of the two-switch proof the three local observables are

    (min(a_i,M_i), 1[a_i>M_i], a_i).

All have the same exponentially accurate finite-range approximation in L²: the new coordinate is bounded and changes only when one of the two drawdowns changes. As in that proof, the asymptotic covariance is the absolutely summable two-sided covariance sum and scalar blocking applies to every linear combination.

Partition into a periodic schedule of blocks of lengths 5,3,5. The following alternatives are used on blocks isolated from the outside at both ends as defined in the two-switch proof:

| alternatives | contributions before → after | jump |
|---|---|---|
| 22123 / 31123 | (7,2,10) → (8,2,10) | (1,0,0) |
| 223 / 313 | (3,3,7) → (5,2,7) | (2,−1,0) |
| 22222 / 23222 | (5,5,10) → (5,5,11) | (0,0,1) |

For the new middle block the caps are respectively (1,1,1) and (2,1,2), and in both cases the extrema are the endpoints. The first two rows preserve displacement exactly. For the last row test isolation on the lower path with those marked blocks set to 22222; raising only free cuts preserves the order and F. Use **separate** conditionings for the three rows. The positive-drift isolation argument is unchanged with this periodic schedule: each block type has strictly positive mean displacement even under the lower substitution. The same O(n^(−4)) bad probability holds.

The jump matrix has determinant −1. Thus the conditional variance bounds give positive definiteness, and taking the best of three characteristic-function bounds gives exp(−c n |t|²)+O(n^(−4)) on the fundamental cube. Indeed distance to the integer lattice after multiplying by a unimodular matrix bounds the original distance up to a constant by the integral inverse. The inversion proof applies in dimension three since n^(3/2)n^(−4)→0; setting unused frequencies to zero gives all marginal statements. Dividing by the appropriate positive central Gaussian marginal proves the conditional assertion.

## Physical coupling

For any given fixed A>0 the variation distance between the joint laws of (π,T) in the generic and actual models is O_A(n^(−A)). Here are details.

A word of total T fixes exactly one odd class modulo 2^(T+1). Indeed after a prefix of total s, varying x by 2^(s+1) varies the current odd iterate by twice an odd unit, so an exact next valuation k selects one lift among 2^k. Consequently a word of total T≤2n+√n(log n)/2 has actual probability 2^(−T)(1+O(2^(T+1)/X)), uniformly. The geometric upper tail above that threshold is exp(−Ω(log² n)) by an exponential moment at parameter of order (log n)/√n. By summation this couples the full word except on less than any fixed inverse power of n.

For a coupled word set m_i=3^i/2^{a₁+⋯+a_i}=2^(−S_i). With the same exceptional scale, every ratio m_j/m_i for 0≤i<j≤n is ≤n^C for a sufficiently large C depending on A: take a small fixed positive λ with E exp(−λ(a−α))<1 and sum the exponential tail for S_j−S_i<−C log₂ n over the pairs. Then

    u_j = m_j x + Σ_{i=1}^j m_j/(3m_{i−1}),

so each carry is at most n^(C+1). Distinct multipliers differ by at least 2^(−T) by the common denominator, and X·2^(−T)≥2^(√n(log n)/2) on the retained event. Thus no carry can change a comparison. This gives the asserted coupling without any independence assumption about the actual long orbit.

Finally write P,Q for generic and physical chamber probabilities. Under Q the probability of a zero P or a ratio P/Q outside (2^(−1/2),2^(1/2)) is at most Σ|P−Q|/(1−2^(−1/2)). Outside that exception the rounded physical surprise is exactly the integer generic surprise. This proves the full transfer with errors negligible even at the local scale. Rounding matters: literal physical probabilities on a finite interval need not be powers of two.
