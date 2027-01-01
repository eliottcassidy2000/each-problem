# A 7/4 truncation bound for the entire first-arrival contrast covariance

The [pushed-capacity identity](https://github.com/eliottcassidy2000/each-problem/commit/da80f8241e0c0c8a537bc7bb195d6d5a1d46ce09) makes the nested first-arrival contrasts orthogonal as operators. This does not imply that their quadratic energies are uncorrelated when the cutoff varies. Here the law is **any distribution of physical cutoffs N in [Y,2Y]**, not a random-sign model. Keep the ROOT projection of the source. No assumption of universal membership.

Use a fixed set of top bins, their coarser nested partitions, and unit top weights as in the source. At each update i≤N the three odd arguments 4i−3,4i−1,2i−1 have coefficients of absolute value ≤2. Mark each argument by its actual first-arrival bin after the source's stripping and transport, and attach its actual signed coefficient (zero for a non-ROOT argument). Sum these coordinate vectors to obtain r_N. The 7/4 test below is on the **raw odd argument before stripping**, not on the landing site. Any estimates also hold for arbitrary marks and arbitrary signs of those sizes.

Write P_j for the orthogonal contrast projections lifted to the top space, possibly including the constant projection. Set

    e_j(N) = ||P_j r_N||² / N².

Form e' by deleting every update term whose own argument has not paid 7/4 debt by t=floor((4/7)log₂ Y) odd steps, retaining exactly the same first-arrival labels, signs and projectors for all other terms. No approximation to the subsequent path of any retained argument is implied.

**Theorem.** Let κ = −(4/7) log₂[(3/4)(7/6)^(7/4)] = 0.01477186… . Then

    Σ_{j,k} |Cov(e_j,e_k) − Cov(e'_j,e'_k)|
       ≪ Y^(−κ) (log Y)^(−3/2).

The implied constant is independent of the number of contrasts and the cutoff distribution. Different cutoffs in the two coordinates, with an arbitrary coupling on the same octave, are also allowed. This is a bound on the contribution of debt-late sources, not on the early covariance.

## Physical count

For an odd argument let k_i be the successive valuations of 3u+1 in the odd-to-odd shortcut, and K_i their cumulative sum. Late means 7i−4K_i≥0 for every i≤t. A given valuation sequence fixes one class of odd starts modulo 2^(K_t+1), as in the [physical debt tree](https://github.com/eliottcassidy2000/each-problem/commit/d57ce4fa71c71bbaf759a1631fd42f5fc11dbdb2). Equivalently, for the ordinary shortcut its parity prefix is the concatenation of an odd bit followed by k_i−1 even bits at each step, and one final odd bit. Each extra parity bit fixes exactly one of the two lifts because the multiplier in the common affine difference is odd after clearing powers of two.

For K=K_t≤M=floor(7t/4), write d=7t−4K. Giving the odd letter +3 and each even letter −4 produces a nonnegative path: a block's least interior value is at its end. Prepend one +3. Now every partial sum is strictly positive, with total d+3. Among the K+1 indexed rotations of any such multiset word at most d+3 starts have strictly positive partial sums: the pre-start heights at successful indices increase strictly along the word and all lie in a half-open interval of length d+3 by wrapping from the last to the first. Double count indexed rotations, including periodic words. Thus the number of late words at K is at most

    (d+3)/(K+1) · binom(K+1,t+1) = (d+3)/(t+1) · binom(K,t).

For 1≤m≤8Y each such residue has at most 4Y·2^(−K)+1 ≤ 5Y·2^(−K) representatives. The weights binom(K,t)2^(−K) drop by the ratio 2(K−t)/K≤6/7 when decreasing K. Since d≤3+4(M−K), summing the weighted bound gives

    #late ≤ O(Y/t) binom(M,t)2^(−M)
          ≪ Y t^(−3/2) [(3/4)(7/6)^(7/4)]^t

by Stirling. This is the finite-cylinder price at an explicit clock, with the ballot factor retained. The archimedean count does not use a uniform law for unbounded histories.

## From count to covariance

Each raw odd argument occurs at most twice across all updates, once on the combined first two progressions and once on the third. Thus, uniformly over the octave, ||r_N−r'_N||/N ≪ η=Y^(−κ)(log Y)^(−3/2), while both normalized norms are ≤6. Orthogonality and Cauchy–Schwarz give

    ||e−e'||₁ ≤ ||r_N−r'_N|| · ||r_N+r'_N|| / N² ≪ η,
    ||e||₁, ||e'||₁ ≤36.

Subtract the two outer products in the raw second moment and in the product of means. The entrywise sum norm of a rank-one matrix is the product of the two vector 1-norms, so the total difference is O(η), proving the theorem. If only the late piece is retained its normalized energy has 1-norm O(η²) and its covariance has entrywise sum O(η⁴).

**Boundary.** The estimate is at coherent scale N². At the desired scale N the truncation bound loses an extra factor N in energy, and paying 7/4 once does not randomize a later sign. Even two orthogonal coordinates (a,a) varying with a common scalar a can have identical squared energy. This does not prove the [S42 frontier cone](https://github.com/eliottcassidy2000/math/commit/51674124d9320bffeedceec7ab6840fc55b4eb24) or a stopping-time theorem.
