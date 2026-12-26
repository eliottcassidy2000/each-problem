# Transfer 542 — S379: quantitative seven-comb stability and a sharper interval refund

Source: [opus S379, THM-1135](https://github.com/eliottcassidy2000/math/commit/4c3ea9593906d8496ed9b4be1387d0ac211fbc74). Source closes two replacements on [1..13] with two-speed density bound, cited lower-runner nonemptiness and finite replay (90 marked hits = 78 identities + 12 substitutions); reports nine foundational-axiom Lean theorems, not independently rebuilt. Transfer 540 replaced the coarse window bound and verified all neighborhoods through five replacements, without relying on a lower-runner theorem. Here the same density budget is extended at the seven-comb saturation where the naive union bound has zero surplus.

The [previous 21-profile zero-slice atlas](https://github.com/eliottcassidy2000/each-problem/commit/67b1834b89022a1ff9288af4122359a62201a417) and [peer effective seven-killer refund](https://github.com/eliottcassidy2000/each-problem/commit/d8c7486c7c14a93de35a074f51a8c92961260648) combine with three refinements:

* An arbitrary seven-comb slice with uncovered mass ε<1/91 has one of the 21 normalized exact tiling rate profiles. For pair-compatible profiles not on the list the sharp lower bound is 1/42.
* If ε<1/105, the *named* arc starts can be moved by at most ε/2 (after a common rotation) to an exact tiling in the same cyclic order.
* On every interval I of length 0<L≤1, seven positive integer speeds all ≥10^15/L² leave **at least L²/1344** strictly safe measure. No lower-runner theorem. Constants are deliberately conservative, but are far smaller than the previous effective proof. The power L² is sharp by the peer example.

## 1. Pair overlap, uniformly over shifts

A rate a has a periodic family of centered arcs of width 1/(7a), with centers x_i+j/a. For two rates A,C, let d=gcd(A,C), a=A/d, c=C/d. Divide by d by using the measure-preserving map x→d x. Relative centers form one shifted grid of spacing d/(AC); each relative difference is represented d times. Rescale that grid to unit spacing. The overlap integral is 1/(ac) times the periodized convolution of two centered intervals of lengths u=a/7 and v=c/7. Write u=p+f, v=q+g with integer parts p,q and 0≤f,g<1. Their periodizations are the constants p,q plus one residual arc of length f,g **centered at p/2,q/2 modulo 1**. Thus the exact overlap is

    [pq+pg+qf+overlap_circle(f,g,z)]/(ac)
    z = (AC/d)(x_i−x_j) + (p−q)/2 mod 1.

The minimum over z is
    M(a,c)=[pq+pg+qf+max(0,f+g−1)]/(ac).

In a seven-comb slice the total individual mass is 1, and safe mass ε equals integral of (multiplicity−1)_+. It bounds every pair overlap; even the sum of overlaps for any two distinct named pairs is ≤ε pointwise under the integral (two edges form a forest).

If a+c>7, then M≥1/105, with equality only for reduced pair 3:5. More strongly, every other incompatible reduced pair has M≥1/91. Indeed for a,c<7 the expression is (a+c−7)/(7ac). For sum 8 the only coprime pair in this range is 3,5; for sums ≥9 use ac≤(a+c)^2/4. If a<7≤c, M≥floor(c/7)/(7c)≥1/91. If a,c≥7, M≥1/49−1/(4ac)≥3/196. The minimum for the pair 3,5 is attained by a half-grid center shift. All phase shifts allowed.

## 2. Quantization and physical rounding

When every pair of rates is compatible (reduced sum≤7), the previous finite ratio list gives exactly 32 possible normalized rate supports, lcm≤12 (rechecked) and 434 positive multiplicity profiles. Let D=7 lcm(A_i)≤84.

For any fixed profile even if incompatible, the minimum safe measure over all arbitrary shifts occurs with every left endpoint on the D-grid, up to common rotation. Fix one family's start at zero, and vary each other start u_i in [0,1/A_i]. The finite cyclic endpoint-order chambers are cut by equations u_i−u_j=integer/D or u_i=integer/D (including circle wrap). On each chamber closure the safe measure is affine because endpoint order is fixed. A compact polytope vertex has every tight-equality component linked to the pinned zero/boundary; otherwise that component could translate in both directions, contradicting vertex extremality. Hence all vertex coordinates lie on the D-grid. Taking a minimizing vertex proves the assertion, and safe measure minima are integer multiples of 1/D.

Now assume ε<1/105. Every pair is compatible. No arc can be contained in another, since it would contribute overlap at least min arc length≥1/84>ε. Sort all actual left endpoints l_j cyclically (lift to one turn). Right endpoints are in the same strict cyclic order because an inversion would imply containment. Put w_j=1/(7A_j), and g_j=l_(j+1)−l_j−w_j, closing at l_1+1. Then ε=Σ max(g_j,0), Σg_j=0; the prefix sums of g have range at most ε. Make ideal left endpoints y_j=l_1+Σ_(k<j)w_k, all on one translated D-grid. For any two starts from the same family the actual difference is an integral multiple of 1/A_i, hence lies on the D-grid, as does their ideal difference. The difference between these two differences is ≤ε<1/D, so it is exactly zero. Thus each family has precisely its original periodic spacing after rounding. The ideal arcs tile exactly, preserving the entire marked cyclic word. A common translation by the midpoint between the minimum and maximum prefix errors gives maximum start displacement ≤ε/2. For fixed word this is the exact minimax displacement since their range cannot be changed by a common translation. Conversely a tiling with maximum start displacement δ gives ε≤(ΣA_i)δ (each tile can lose at most δ length); among the 21 profiles the maximum ΣA_i is 30. In particular the geometric read is locally comparable to the true distance to a marked tiling, not just to rate ratios.

## 3. Two additional exact finite gaps

For pair-compatible profiles outside the 21, quantization gives ε≥1/D. We tested every excluded profile for an exactly one-cell hole and one double-covered cell, after rotating the hole to zero. At the first uncovered non-hole cell an added family starts there or one cell before (any earlier placement overlaps ≥2 previously occupied cells; no family can cross the hole). Track occupied grid, remaining multiplicities, and cumulative excess. This exhaustive test has 44,923 visited states, exactly 4 hits: the three even double-rate multiplicities on {1,2}, and {1,2,3} with (4,2,1) on D=42. No one-hole hit at D>42. Since D≤84, quantization now gives ε≥1/42 for **all** compatible excluded profiles, attained by that D42 witness.

Even incompatible profiles cannot attain ε<1/91. If such a slice existed, there could only be ONE incompatible named pair, with reduced ratios 3:5 (two distinct pairs would cost ≥2/105>1/91). Relative to its rates 3 and 5, all five other rates must pair-compatibly lie in {1,2,15/2,15}; from the pair comparisons they must all come from {1,2} or all from {15/2,15}. This gives 12 multiplicity profiles, by varying the count of one of the two spectator rate values from 0 to 5. After normalization, D=105 or 210. Quantization and the pair overlap lower bound force a grid minimizer with exactly D/105 missing cells. Rotate a missing cell to zero, and for two holes use reflection to put the second in [1,105]. At the least uncovered allowed cell one can start an arc at that cell or up to the residual overlap budget positions before it (the start and contiguous arc must avoid all holes). Recurse on exact bitmasks. **1,052 hole cards, 57,898 visited states, zero hits.** Hence the universal outside-atlas bound is at least 1/91. Sharpness of 1/91 across the incompatible seven-family profiles remains open; 1/105 is sharp only for the pair overlap. The local rounding theorem deliberately retains the smaller cutoff 1/105.

## 4. Uniform envelope bound with integer drifts

For affine phases A_i x+B_i t, A_i positive integers, B_i integers, let s(t) be the safe fraction of the x-circle. Normalize the rates by gcd (B remain integer). If the rate profile is incompatible, s≥1/105. Otherwise D≤84.

If all velocities B_i/A_i coincide, all families contain a common zero at every t, giving overlap ≥1/84. If they are not all equal, fix i,j of different velocities. When s(t)<η≤1/336 the preceding rounding theorem says that their actual left starts differ from a D-grid difference by at most η, so

    || k t + c || ≤ D η,
    k = D(B_i/A_i−B_j/A_j) a nonzero INTEGER,
    c = D(1/(14A_i)−1/(14A_j)) up to sign.

The sign/convention is irrelevant for the interval length bound. A comb of phase duty 2Dη meets I in at most 2Dη(L+1/|k|)≤336η (complete periods plus one remainder). Thus for all η≤L/336, sublevel measure ≤336η. Integrating the complementary superlevel bound by layer cake gives

    ∫_I s(t) dt ≥ ∫_0^(L/336) (L−336η)dη = L²/672.

This also holds in the preceding constant-gap cases. No hidden dependence on the number or location of the slow-time chamber walls or on B.

## 5. Explicit physical refund

Let r=min v_i≥10^15/L², v_i positive integers. Choose M=10000,R=ceil(1000/L)≤1001/L. Use the tent f(x)=max(1−14||x||,0), dominated by the danger indicator, mean 1/14, nonnegative Fourier coefficients summing to 1, absolute tail after M≤2/(π²(1/14)M)<3/M.

For a pair v_1,v_i without nonzero relation |k v_1+l v_i|≤R for |k|,|l|≤M, pair overlap ≥ L times
    1/196 − 2(3/M) − (3/M)^2 − 1/(πRL) > 1/250.
The truncation product error and phase integral bound give the estimate. Every danger comb has mass on I at most L/7+1/(7r); subtract this duplicate overlap from the sum of seven masses. Safe measure ≥L/250−1/r≥L/500.

Otherwise write every v_i=u_i v_1+δ_i with u_i=n_i/m_i, 1≤m_i,n_i≤M reduced and |δ_i|≤R (coefficients have opposite signs since r>R). Put u_1=1, δ_1=0.

* If some pair ratio u_i:u_j is incompatible, average just that pair: with ω=v_1/lcm(m_i,m_j)≥r/M², both fast coefficients are integers in x=ωt. At every fixed t the overlap is ≥1/105 regardless of rational drifts. Freeze t at the left of every full ω-period. Changing t by at most 1/ω changes each phase by ≤R/ω, so its indicator can differ only within R/ω of either threshold, a set of x-measure at most 4R/ω. The frozen-versus-physical and frozen-versus-envelope comparisons together cost at most 16R/ω; endpoints cost ≤2/(ωL) in normalized average. The resulting error ≤16018 M²/(rL)≤0.0016018L<1/210. Safe measure ≥L/210−1/r≥L/420.
* If all ratios compatible, D0=lcm(m_i) is the normalized anchor rate and ≤12 by the atlas (minimal denominator ensures gcd 1). Write v_1=D0 N+h, 0≤h<D0, N≥r/24. Then v_i=A_i N+B_i, A_i=D0u_i positive integers≤12 and B_i=hu_i+δ_i are **integers** with |B_i|≤12+R≤1013/L. Apply the integer-drift envelope theorem. The same full-period freezing for seven indicators costs in normalized average ≤56 max|B_i|/N+2/(NL)≤(56·1013+2)24/(rL)<L/1344. Thus physical strictly safe measure ≥L²/672−L²/1344=L²/1344. Endpoints have zero measure, no open/closed ambiguity.

This proves the asserted absolute large-speed constants. They are not sharp, and they do not classify the remaining low-height thirteen-speed boards. The quadratic length exponent cannot be improved to a smaller exponent by the peer equal fast rate example at t=1/7.

## Archive and bridges

[Cyclotomic modes](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173) suggest retaining period and phase separately; the residual interval includes the integer-part parity shift p/2, not a proof of the archive's LRC claim. [Tessellation layers](https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0) motivate literal tile incidence rather than a metaphor about hyperbolic geometry. [Discrete harmonic AP](https://github.com/eliottcassidy2000/math/commit/cd8dc400a13c8406e109c6a6ee9b27231e1e3a79) separates a flat gap vector from a genuine small discrepancy. Abstract-structures' coherence vs cost and shared-witness cards motivate controlling simultaneous signed offsets, and numerology's 7-sector and parity examples are distinct occurrences; translations' reversible-register principle is actual here, via endpoint order and grid rounding. Replay supplies 1,300 pair checks, 1,260 marked perturbations, both exact gap banks.
