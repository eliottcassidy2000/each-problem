# Alternating fertile returns: all-depth explicit lower gap and necessary density roughness

Based on the actual [stationary return density criterion](https://github.com/eliottcassidy2000/each-problem/commit/857603640f9b1cc6e17bf643e15cf2fddc1814bc) and [critical finite-residue obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cd2056438b71440476caab0918ad032bdae0ac50). These concern the restricted alternating-zero inverse mask, not all Collatz trajectories.

Use its notation e(u)=64u−14, l=u mod 3, A(u)=(2·4^l u−2(4^l−1)/3)/3. At reciprocal critical rate 3/4 put a=27/64 and b_l=(48,36,27)_l/64. The stationary Haar cylinder densities f_j satisfy f_0=1 and
f_(j+1)(u)=a f_(j+1)(e(u))+b_l f_j(A(u)).
Let Δ_j=f_j−f_(j−1), j≥1.

**Exact detail propagation:** Δ_(j+1)−a Δ_(j+1)∘e=b_l Δ_j∘A. Because e is a Haar-preserving isometry and A on each low-trit cell maps rescaled Haar measure onto all of Z_3, for every p in [1,∞],
||Δ_(j+1)||_p ≥ B_p/(1+a) ||Δ_j||_p,
where B_p=[(b_0^p+b_1^p+b_2^p)/3]^(1/p), or B_∞=max b_l. Indeed the RHS of the detail identity has exactly norm B_p ||Δ_j||_p; the LHS has norm at most (1+a)||Δ_(j+1)||_p by Minkowski. This improves an infimum-of-branch-weights bound even at p=∞. In particular B_1=37/64 and B_2=√1443/64.

Solve the one-trit cyclic recurrence exactly: f_1 at the three low trits is (278499,229104,219780)/242461. Thus ||Δ_1||_1=72076/727383. Consequently for EVERY K≥0,

TV(f_(K+1), f_K) ≥ (36038/727383)(37/91)^K.

The existing coupling proof bounds that TV detail for a positive K-trit worst-lift certificate of rate λ≥4/3 by ε(2K+1)/(1−a), ε=1−((4/3)/λ)^3≤(9/4)(λ−4/3). Combining gives the completely explicit all-depth necessary inequality

λ−4/3 ≥ (18019/1415448) (37/91)^K/(2K+1).

This is weaker numerically at K=11 than their direct depth-12 replay, but does not require any matrix computation at arbitrary K.

**Regularity obstruction.** If the stationary law has a density f with a Hölder representative of exponent γ on Z_3, then its cylinder averages obey ||Δ_j||_∞=O(3^(−γ(j−1))) from the oscillation of the parent cylinder. Apply the p=∞ propagation with B_∞=48/64 to get γ≤log_3(91/48)≈0.582. More generally the L^p detail decay exponent cannot exceed log_3((1+a)/B_p), in particular ≤log_3(91/37)≈0.819 for L¹. No density existence, boundedness, or optimal critical prefactor is asserted. The argument separates the question of a bounded but potentially rough density from the impossible assumption that its cylinder details vanish very rapidly.

The [real 1.3338 upper certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798724514919569) and [1.333 lower certificate](https://github.com/eliottcassidy2000/each-problem/commit/317ab3778420adacf831e6ac5483d0fcfe9b73f6) are consistent. This lower bound on approximation error is purely for finite-precision critical certificates; no forward convergence follows.

Archive parallels: [local pole and layer tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [weighted finite height gap](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d): here the exact difference register survives one additional digit with a controlled lower norm, not just an averaged mass.
