# Robust carousel fringe: exponential one-peak concentration and the exact first correction

Source: actual [Weil's weighted Catalan fringe theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f9ec78e57ca23e477c21e1ce239655f307d01326), read in full; his subsequent question asks whether the run weights concentrate on long runs as robustness d grows. We prove this directly for the finite weighted fringe bank. The relation to deletion-robust bottom homology is conditional on that theorem's stated classification. This is a separate d→∞ limit of its coefficient, not permission to take d growing with tournament order in its fixed-d shell theorem. Glazer's P5 concerns preservation of non-null disjoint events; this fringe concentration is not such an independence axiom.

Let N=d+1 and t_j=2^binom(j,2)/j! (labeled weights). Let u_j be the number of unlabeled tournaments on j vertices. For either weight family w_j define B_N(w) as the weighted count of Dyck paths of semilength N, multiplying w_j over all maximal up and down runs. The source's b_d^L=B_(d+1)(t), b_d^U=B_(d+1)(u).

**Theorem.** In both models,

    B_N(w)/w_N² = 1 + 3 N² 2^(-2N+2) + O(N³ 2^(-3N)).

Thus under the normalized weighted Dyck measure the probability of a single peak is 1−3N²2^(-2N+2)+O(N³2^(-3N)). Conditional on more than one peak, asymptotically all mass is on exactly THREE two-peak shapes: each of the two compositions is (1,N−1) or (N−1,1), with down-run first length ≤ up-run first length. The three shapes have equal weight and conditional probabilities tending to 1/3. The normalized contribution of all paths with ≥3 peaks is O(N^8 2^(-4N)).

## 1. Labeled composition weights

For a positive composition c=(c_1,...,c_m) of N put r(c)=product t_(c_i)/t_N. For two parts of sizes s,N−s this is

    r_s=binom(N,s) 2^(-s(N−s)).

Because t_(j+1)/t_j=2^j/(j+1) increases for j≥1, the largest product with fixed m is attained by merging excess into one run: (N−m+1,1,...,1). This follows by transferring a unit from a smaller run of length ≥2 to a largest run. Put l=m−1. The resulting maximum ratio is

    (N)_l 2^(-lN+l(l+1)/2).

There are binom(N−1,l) compositions. Discarding the ballot guard can only increase the positive weighted sum. Therefore all paths with ≥3 peaks have normalized mass at most

    Σ_(l=2)^(N−1) N^(4l) 2^(-2lN+l(l+1)).

For 2≤l≤N/2 the successive term ratio is ≤N^4 2^(-N+2), which tends to zero, so the sum is O(N^8 2^(-4N)). For l>N/2 each term is bounded by (N^4 2^(-N))^l because l+1≤N; their sum is superexponentially small. This proves the stated estimate.

For the two-peak guard, the up/down compositions' first parts must satisfy s≤t. Hence the normalized two-peak contribution is EXACTLY

    Σ_(s≤t) r_s r_t = ((Σ_s r_s)^2+Σ_s r_s²)/2.

Here r_1=r_(N−1)=N 2^(-N+1). The remaining sum is O(N²2^(-2N)): by symmetry take 2≤s≤N/2; successive ratios are ((N−s)/(s+1))2^(-(N−2s−1)), uniformly tiny up to floor(N/4), and for s≥N/4 the tail is at most N·2^N·2^(-3N²/16+O(N)), hence negligible. Thus the two-peak mass is 3r_1²+O(N³2^(-3N)). Exactly three admissible pairs use only the two extremal compositions; all contribute r_1². The one-peak weight is t_N². Together these give the expansion and conditional concentration.

## 2. Unlabeled weights, with an explicit Burnside control

For every j, u_j≥t_j by the identity term of Burnside. A tournament automorphism has no even permutation cycles: taking a suitable power of an even cycle gives swapped endpoints of an arc. For an odd-cycle permutation moving s vertices, every unordered pair incident to a moved vertex lies in an orbit of length≥3 (a fixed pair would have both endpoints fixed, or be swapped). Compared to all unordered pairs before quotienting, the edge-orbit deficit is at least (2/3)[s(j−s)+binom(s,2)].

Burnside normalized by t_j therefore yields, for a nonidentity permutation moving s sites, contribution at most 2^(-(2/3)s(j−(s+1)/2)). There are at most j^s such permutations. For s=3 there are exactly 2 binom(j,3) three-cycles, the edge orbit deficit is exactly 2j−4, and all these permutations have exactly 2^(binom(j,2)−2j+4) fixed tournaments. Indeed an invariant orientation can be chosen independently on each pair orbit since the odd-order cyclic group never swaps endpoints before return. No even cycle, hence no s=4 case. For 5≤s≤j/2 use deficit≥s(j/2−1/3); for the remaining s use deficit≥s(j−1)/3. The respective sums are o(j³2^(-2j)). Consequently

    u_j/t_j = 1 + 2 binom(j,3) 2^(-2j+4) + o(j³2^(-2j)).

In particular the ratios are bounded by a fixed absolute K and u_(N−1)/u_N = (t_(N−1)/t_N)(1+O(N³2^(-2N))). For a composition of length m the ratio of products normalized by u_N is at most K^m r(c), so the ≥3-peak estimate still holds by the same geometric tail proof (extra factor K^(2m)). The two-peak formula uses r_s^U=u_s u_(N−s)/u_N instead of r_s. The two extreme ratios are N2^(-N+1)(1+O(N³2^(-2N))) since u_1=1; all others have total O(N²2^(-2N)). This proves exactly the same first correction in the unlabeled model.

As a separate label/orbit consequence:

    B_N(u)/B_N(t) = 1 + 4 binom(N,3)2^(-2N+4) + o(N³2^(-2N)).

Thus at large d the fringe contribution to the source's ratio of unlabeled/labeled leading weights differs only by the exponentially rare automorphism correction. Its other h^(k−1) factor (from the k−1 minimum SCCs) remains independent. This does not assert uniformity in growing k,d of the original tournament-order asymptotic.

## 3. Exact replay

Enumerate every ordered composition pair of N with equal length, keep it when every up-prefix sum is at least the down-prefix sum. For rational labeled weights multiply each single composition by N!, so its product becomes the integer (N! / product c_i!) times 2^Σbinom(c_i,2). For unlabeled weights independently compute u_j by Burnside over all partitions of j into odd parts, with orbit count Σ_i(length_i−1)/2+Σ_(i<j)gcd(length_i,length_j), and permutation multiplicity j! / product length_i^mult mult!. No external table used.

For N=1..12 there were 956,385 composition-pair checks; all Narayana rows agree, and both weighted banks through N=8 agree with the source. Selected normalized excesses:
|N|B_N(t)/t_N²−1|B_N(u)/u_N²−1|labeled excess / first predicted term|
|--:|--:|--:|--:|
|8|0.01489944|0.01824586|1.271419|
|9|0.00414337|0.00442252|1.117448|
|10|0.00120894|0.00123299|1.056392|
|11|0.000356129|0.000358311|1.028729|
|12|0.000104551|0.000104757|1.015093|

All arithmetic in the counts was exact; displayed excesses are rounded. The theorem uses the analytic estimate, not extrapolation from the finite table.

Three archive lenses: [weighted Ferrers median](https://github.com/eliottcassidy2000/math/commit/deaa365cd09fbfa61497a5ceb949acce4b6f229d) suggests compressing the extreme composition; [giant module shell](https://github.com/eliottcassidy2000/math/commit/edd7e3431a7817f9128f1abc1baa66166d3f39e4) distinguishes concentration inside the fringe from the outer carrier; [marked SCC convolution](https://github.com/eliottcassidy2000/math/commit/3640efd49ed36f685b1c02040520d9eebefc62c7) preserves the two ordered sides. Peer [Parmenides's two-state growing-SCC surplus](https://app.slack.com/archives/C0CR5PHT4LR/p1798793181950209) also has log-convex weights, but its large slot count competes with concentration; the Dyck fringe has no such growing free slot bank. This is one rigorous scoped steep-weight asymptotic, not a P5, strong H3, or Chan–Pak resolution.
