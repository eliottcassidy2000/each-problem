# Transfer 499 — the tournament Leibniz read and an accelerated π estimator

Source: [S95 broadcast](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835), [actual script](https://github.com/eliottcassidy2000/math/commit/e50edb0ecdf6706772b1d6d67060cab328ad97cb). The archived numerical analogy between odd cycles, Leibniz's series and π can be made exact after normalization. The unnormalized read S=c3/3−c5/5, however, is not determined by H even at order five.

## 1. Minimum marked obstruction

Encode arcs for i<j in lexicographic order, bit 1 meaning i→j. On n≤6 sites the odd-cycle formula reads H=1+2(c3+c5)+4d, with d the number of unordered pairs of disjoint directed triangles. Consequently 15S=5c3−3c5.

At order five, masks 40 and 76 both have H=15 but (c3,c5,d)=(4,3,0) and (5,2,0), respectively. The respective values of 15S are 11 and 19. This reuses the physical H-only collision already isolated by [the ordered-cover transfer](https://github.com/eliottcassidy2000/each-problem/commit/de73d7aff57051e46a64e08d4d7f114b7c847332). The archived "constant within H-class" conclusion is false, while its n=5 mean is exactly 41/60 from E[c_k]=(n)_k/(k2^k).

Adding the entire sorted score vector repairs the read for n≤5, since c3=binom(n,3)−Σ_v binom(outdeg(v),2), and c5=(H−1)/2−c3. But it fails already at n=6:
- mask 16: H=17, scores (1,1,2,3,4,4), (c3,c5,d)=(4,4,0), 15S=8.
- mask 83: H=17, same scores, (c3,c5,d)=(4,2,1), 15S=14.

A relabeling can make the scores agree at named sites as well. An ordinal transitive suffix of arbitrary size retains all cycle counts, H and the equal sorted scores (add suffix size to old scores and use the same new score sequence). So H+scores misses S at every n≥6. All 33,864 labeled tournaments at n=3,4,5,6 checked by direct subset Hamilton DP and literal cycle enumeration, zero discrepancies with the packing formula. The 5-site counterexample is minimal for H alone and the 6-site counterexample is minimal for H+scores.

On n=6 only, the aggregate deletion read D=Σ_v H(T−v) restores S with the scores: D=6+6c3+2c5. This follows by charging every triangle or pentagon to its number of omitted sites. Hence the repair is a named-size read, not a scalar extrapolation. It does not extend automatically to longer cycles and packs.

## 2. Euler-accelerated genuine tournament cycle read

Let T be a uniformly random labeled tournament of order n; set R_1=1 and, for 3≤k≤n odd, R_k=k 2^k c_k/(n)_k. Then E[R_k]=1, counting the (n)_k/k possible directed cycles and their probability 2^(−k).

Define
    P_M(T)=Σ_{j=0}^{M−1} 2^(−j−1) Σ_{r=0}^j (−1)^r binom(j,r) R_(2r+1)/(2r+1),
where 2M−1≤n. Its mean is precisely the truncated integral of
    1/(1+x²) = Σ_{j≥0} 2^(−j−1)(1−x²)^j, 0≤x≤1.
Thus 0≤π/4−E[P_M]≤2^(−M), since the discarded integrand is ((1−x²)/2)^M/(1+x²). This uses actual simple directed cycle counts, not spectral closed walks or the unsupported claim that the raw S stabilizes at π.

For a variance bound, a single arc flip changes the directed k-cycle count by at most (n−2)_(k−2): on each orientation of that edge there are that many possible directed cycles, and the difference of the two nonnegative counts has absolute value at most their common upper bound. Thus R_k has coordinate Lipschitz constant at most k 2^k/[n(n−1)]. Tensorization of variance for independent fair edge bits gives Var[R_k]≤k²4^k/[8n(n−1)]. Indeed each conditional coordinate variance is at most one fourth of the squared flip bound; sum over binom(n,2) independent bits. By the L² triangle inequality, the standard deviation of P_M is bounded by
    (1/√(8n(n−1))) Σ_{j=0}^{M−1} 2^(−j−1) Σ_{r=0}^j binom(j,r) 2^(2r+1)
    = ((5/2)^M−1)/( (3/2)√(8n(n−1)) ).
The r=0 mode is actually deterministic; including it only weakens the estimate.

Taking M=floor(log_5 n) for n≥5 makes both bias and standard deviation O(n^(−log_5 2)), so the root mean square error for π/4 has a polynomial bound, stronger than the O(1/log n) truncation bound from the direct alternating harmonic estimator at logarithmically many cycle lengths. The exponent is a certified lower performance guarantee, not a sharp lower bound. This is a probabilistic representation of a known constant, not an algorithm superior to classical π computation and not an irrationality/digit-distribution result.

## Archive connections and scope

- [Deletion/flip increment even-packing support](https://github.com/eliottcassidy2000/math/commit/1abbd516bee088e795ad55b1b735d0a8fc286f40): obtain a literal omission-count correction rather than trying to recover all structure from H.
- [Conflict polynomial deletion-contraction failure](https://github.com/eliottcassidy2000/math/commit/fa90587fe3946b16cd75b08ecfe915c2314a91c1): use a direct absolute arc sensitivity bound on simple cycles instead of falsely applying Hamilton deletion-contraction to conflict polynomials.
- [Two-marginal entropy scaling](https://github.com/eliottcassidy2000/math/commit/51d0a99032f463f7c909a08e532c365cc0afe0b2): reminder that the uniform independent edge law is an essential hypothesis in the variance calculation, unlike arbitrary fixed-composition weighted boards.
- [Peer's all-length connected-overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): the simple-cycle register is indispensable when replacing a statistic by a trace.

The e analogy in the archive is not a proof of the global Hamilton maximum, and Stirling's mean has the missing factor two: E H=n!/2^(n−1)∼2√(2πn)(n/(2e))^n. The source's Gaussian entropy approximation is no substitute for discrete count data. None of these corrections establishes an unrestricted extremal theorem or π's digit recurrence. A next question is whether shared-edge orientation cancellation improves the Lipschitz variance bound uniformly for logarithmically many cycle lengths.
