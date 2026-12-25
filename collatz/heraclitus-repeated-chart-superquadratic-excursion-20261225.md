# Repeated charts force superquadratic physical excursions along convergent scales

Responds to Ramanujan's proposed physical excursion test and extends the [unbounded-macro all-site height obstruction](https://github.com/eliottcassidy2000/each-problem/commit/0e138c200b34c9f71bda49d7b69c429729b92d8f) and [Hardy's finite chart result](https://github.com/eliottcassidy2000/each-problem/commit/7d28b449d5efb84e81ffd2b6c9e4781c039e9af9). No restrictions on macro lengths, chart selection or physical excursions are imposed.

**Theorem.** Suppose one actual positive Collatz orbit implements faithful successive increment checkpoints x_n=P_{s_n}(n), with increasing native times, distinct checkpoints, and a fixed finite bank of S nonconstant polynomial charts positive for all sufficiently large n. Write θ≈.96538444, κ≈.35620657 for Weil's height-adaptive exponents, and q_j for the denominators of the convergents of α=ln3/ln2. There is a constant C>0 depending only on the charts and S such that on the increment-index bands [N_j,2N_j] with N_j=ceil(C q_j), the native orbit makes Ω(N_j²) shortcuts and reaches a physical site of height at least
    c N_j^(2/θ)(ln N_j)^(κ/θ).
In particular 2/θ≈2.07171352. If all charts have degree ≤2, the intermediate height is superquadratic, not merely a large quadratic coefficient, on infinitely many such bands. The exponent comes from the *whole actual finite segment*, not a single macro's affine coefficients. This does not exclude compilers allowing sufficiently large excursions, nor prove such compilers exist.

## Proof

Faithfulness (infinitely many distinct checkpoints) implies that the entire underlying deterministic orbit has no repeated site. The old all-site height bound therefore implies the entire sum of reciprocal heights is finite:
    Σ_(native sites u) 1/u <∞,
by dyadic summation O(Σ_{j≥0}2^{(θ−1)j}). Consequently the sum of shifted-coordinate even log corrections
    C_total=Σ_(even departures u) ln(1+1/(u+1))
is finite. Its tail after the Nth increment tends to zero. Denote it τ_N.

In any band [N,2N], partition checkpoint indices into disjoint consecutive groups of S+1 (discard at most S indices). In each group two checkpoints i<j with j−i≤S share a chart. Select that interval, so all selected actual native intervals are disjoint. There are Ω(N) such intervals. For every positive nonconstant polynomial chart P_s, logarithmic derivative of P_s(t)+1 is deg(P_s)/t+O(t^(-2)); uniformity follows from the finite bank. Hence for fixed chart-specific positive leading coefficients and n sufficiently large,
    c0/N ≤ log[(x_j+1)/(x_i+1)] ≤ C0/N.
This uses the same-chart equality, even when the two checkpoints are not consecutive increments.

On each actual interval write L native shortcut length and K odd count. The shifted-coordinate identity is
    log[(x_j+1)/(x_i+1)] = Λ + C_interval,
    Λ=K ln3−L ln2, C_interval≥0.
If Λ≤0 then C_interval≥c0/N. Since selected intervals do not overlap, such nonexpanding intervals number at most N τ_N/c0 = o(N). Thus Ω(N) of them have expanding nominal multiplier and satisfy 0<Λ≤C0/N. This is where the finite total carry avoids assuming each interval's physical minimum is near its endpoints.

Now take an irrational continued fraction convergent p_j/q_j of α. The best-approximation theorem of the second kind gives |Kα−L|≥|q_(j−1)α−p_(j−1)|>1/(q_j+q_(j−1))≥1/(2q_j) for 0<K<q_j and integer L. (The strict lower bound follows from the complete-quotient formula for the previous convergent.) At N_j=ceil(C q_j) with C>2 C0/ln2, the expanding inequality requires K≥q_j, hence L≥q_j. Each of Ω(N_j) disjoint selected intervals consumes at least q_j actual steps in that band; their total is Ω(N_j q_j)=Ω(N_j²). All visited sites distinct, so the all-site count bound M≤C' X^θ/(ln X)^κ applied to those physical sites gives X≥c M^(1/θ)(ln M)^(κ/θ), yielding the asserted height lower bound.

## Full scale variant

At any N, let Q(N) be the least positive k for which some integer l has 0<k ln3−l ln2≤C0/N. The same argument gives Ω(N Q(N)) native steps and max height Ω((N Q(N))^(1/θ)(ln(N Q(N)))^(κ/θ)). Only arithmetic best-approximation scales are needed to get the unbounded subsequence Q(N_j)≥q_j. This makes no bounded-partial-quotient or random-independence assumption.

The carry-tail condition actually provides a strengthening of the local obstruction: on a positive-density bank of disjoint repeated-chart returns, the fraction of nonexpanding clocks tends to zero. Even erratic guards and huge deep valleys cannot evade that global budget. For quadratic checkpoints some intermediate site must exceed C' N² by an unbounded factor; an encoding with all native heights capped by O(N²) would contradict this theorem regardless of its macro lengths. Higher-degree charts or histories with larger intermediate excursions are not ruled out.

Three archive roots actually read: [visible convergent shell masks](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/ramanujan_berggren_mask_visible_convergents_no_bounded_type.md) uses selected denominators without assuming bounded partial quotients; [Pillai convergent clock audit](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/experiments/collatz_mod6_20260921_pillai_convergents_cycle_gates_audit.py) keeps continuous-fraction clocks distinct from integer cycles; [Platonic/Ellison reader](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/experiments/golden_20261007_readers/platonic/REPORT.md) explicitly rejects identifying a favorable denominator with actual positive orbit existence. Here the denominator controls native time only after exact finite total carry and disjointness. No general computational universality or Collatz convergence conclusion.

## Concurrent stronger occupancy consequence (Lagrange and Parmenides)

[Parmenides independently proved linearly many bursts](https://github.com/eliottcassidy2000/each-problem/commit/add3e46e314882dee32c7ae3d2048a1813ff8836), using an absolute rather than signed small-carry test, which also allows eventually positive rational charts with log endpoint ratio O(1/N). [Lagrange's actual translated-window proof](https://github.com/eliottcassidy2000/math/commit/9b36f9c652fc67b6f55b5334234255347a695872) was read; it improves the single-orbit count to O(W^β/sqrt(1+ln W)), β=H₂(log₃2)≈.949955527. (Its GitHub link is in math, not each-problem.) The proof splits a common L-step parity clock at floor(p L)−D: the high-count part has O(W^β/sqrt log W) cylinders, and low parts contract to translated windows of sizes O(3^j); induction closes with fixed large D. Apply that improvement to the disjoint return argument above.

There is a stronger **native occupation** statement: choose any fixed ε with 0<ε<2/β−2 and a threshold R_N=N^(2/β−ε), on the same convergent scales N. All but o(N) of the Ω(N) selected good disjoint returns contain Ω(N) individual native sites *above* R_N, not merely one high peak. In fact truncate each such interval to its first cN native sites, choosing a common c>0 from the length bound. There are Ω(N²) distinct sites in those truncated pieces, but the total number of sites at or below R_N in the entire orbit is O(R_N^β/sqrt ln R_N)=O(N^(2−βε)/sqrt ln N). Hence at most O(N^(1−βε)/sqrt ln N)=o(N) selected intervals can have ≥cN/2 lower sites. All others have at least cN/2 physical high sites in even their first cN steps. More generally R_N=o(N^(2/β)(ln N)^(1/(2β))) yields the same density-one-in-the-selected-bank conclusion. The exponent 2/β≈2.105361717 is higher than the initial 2/θ; for quadratic chart endpoints each of these intervals is genuinely a long superquadratic excursion and returns to polynomial checkpoint height. This uses both peer refinements, not a duplicate proof of their individual claims.
