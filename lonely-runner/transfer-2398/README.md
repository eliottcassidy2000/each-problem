# Transfer 2398 — a minimum-mass noncircular named quartic certificate, pinning the AP and covering every bounded-base single far

Actual [mac-mini June21 S16](https://github.com/eliottcassidy2000/math/commit/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7) and [literal constant-degeneracy script](https://github.com/eliottcassidy2000/math/blob/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7/04-computation/lrc14_threadB_mobius_constant_degeneracy_opus_0621.py) read. The source rightly rejects the circular constant and identity objectives. But its claimed failure of noncircular selection does not exhaust the **named** low-degree majorants: its degeneracy rerun uses only seven depth-coordinate variables (symmetric by construction). The all-height AP support theorem in [transfer 2397](https://github.com/eliottcassidy2000/each-problem/commit/8ded48696fb77100a49b7ade2fb1f9e62bfd832c) makes it possible to construct an explicit valid, tight, degree-four **nonsymmetric** certificate whose proof of validity does not assume AP maximality. We prove its mass minimality, show that the *same* certificate pins the AP in four exact bounded windows, and then prove its inequality for an arbitrary-height single far with every bounded base. This is genuinely noncircular for those proved families, not a global extremality theorem.

## 1. Exact pointwise named certificate

Use the six inner-sector miss mask M, bits 0,...,5 corresponding to labels 1,...,6. Define the following Boolean payoff, independent of the physical chart:

    g(M) = 1[M in {0,11,19,22,23,30,43,44}].

This plainly majorizes the origin indicator pointwise. Each of the seven nonzero masks has zero measure for every consecutive seven-sector chart with k≥8, by 2397. Hence the inequality p0(E)≤E g(M(E)) is tight at EVERY such AP. It is not constant, nor the identity, and no comparison against competing shapes entered its definition.

Moreover the payoff is a genuine polynomial of degree four in the named miss bits. The nonzero even masks are 23,30,43 and the odd masks are 11,19,22,44. Their coordinate-vector sums agree, and the number of odd masks exceeds the number of even masks by one. Therefore g is orthogonal to total parity χ_[6] and to total parity times each coordinate bit: the degree 6 and all six degree 5 Walsh coefficients vanish. Its degree is at most 4; degree cannot be ≤3 by the explicit quadratic perturbation proving U3>p0 for the AP in 2397. Equivalently its multilinear Möbius expansion has exactly 46 nonzero terms and degrees ≤4. Thus the valid upper bound is a linear functional of the physical labeled intersections q_A with |A|≤4.

No symmetric test polynomial of degree ≤5 can be pointwise valid and AP-tight: all seven radial depth bins occur with positive probability on the AP, so equality of the integral demands g(t)=1[t=0] at every depth t. Interpolating those seven values requires degree six. This proves precisely where the symmetric degeneracy comes from; the restriction is not an impossibility theorem for named degree-four tests.

### Sharp mass minimum and the certificate polytope

For any AP-tight, degree≤4, pointwise majorant, let h(M)=g(M)−1[M=0]≥0. It vanishes on every positive-probability AP mask. All allowed nonzero odd zero masks have cardinality≥3; all allowed even zero masks have cardinality≤4. Orthogonality of g to high-degree modes gives

    B−A=1,    Σ_odd h(M) M = Σ_even h(M) M,
    A=Σ_even h, B=Σ_odd h,

where zeros do not include the empty mask. Summing the bit coordinates yields 3B≤4A and hence A≥3,B≥4. Thus the sum of all excess values is at least **7**, including for real-valued coefficients, and the displayed Boolean g attains it. Equality forces all even excess on size-four masks, all odd excess on size-three masks, with matching coordinate sums. This characterizes the complete real minimum-mass certificate polytope by a small pair of incidence banks. It is a different problem from reconstructing a physical law from moments.

The exact integer minimal-mass bank consists of 1,006 nonnegative integer coefficient vectors (3 even and 4 odd masks with repetition, equal coordinate sum); 560 are Boolean. Enumerate the multisets by their six-column sum. Of these 1,006 vectors, 319 pin the AP within every width14 k8...11 bank. The explicit Boolean certificate above is the first such vector in sorted enumeration. So the earlier circular certificate was an artifact of the search domain, not forced by the subset lattice.

## 2. Exact finite pin in the source's enlarged windows

Use actual 7-sector wall denominator 7·lcm(1,...,16)=5045040, 560 open wall intervals; compute the exact marked atom law for every primitive E in each named window. The same Boolean g works without changing weights between k.

|k|max label|primitive count|number with expectation > AP|number tying AP|
|---:|---:|---:|---:|---:|
|8|16|11432|0|1|
|9|15|6435|0|1|
|10|14|2002|0|1|
|11|14|1001|0|1|
|12|14|364|4|1|
|13|14|91|3|1|

For k8...11 the unique strict maximum of this structurally valid and AP-tight named functional is the AP; hence this proves exactly those finite-window extremalities by a *common* noncircular certificate instead of solving a separate adaptive LP for each E. The validity is established by the literal mask inequality before using any data. At k12/13 the truth itself has beaters, as already found in the archive; their existence is not a failure of the bound.

## 3. The same certificate covers all single-far heights with bounded base

More than a finite-window test: let B⊆[0,14] contain0, |B|=k−1 and let f≥15 be arbitrary. Apply the exact [periodic fast-ray phase transport](https://github.com/eliottcassidy2000/each-problem/commit/fad8073f2fda0b14134e2feb5b6b24428a3f11d7) to the payoff g instead of the cover indicator. For each base-cell missing mask C, its fast indicator is now g(C minus the sector hit by the extra clock). This remains a 0/1 periodic function, so its exact mean and centered primitive are computed from the seven single-clock subintervals. The weighted plateau Φ and correction are

    E g(M(B∪{f})) = Φ + (1/f) Σ_cells [G_C({f r})−G_C({f l})].

For fixed B the numerator has the exact period of its base walls. From the per-cell oscillation sum O we have |E g−Φ|≤O/f. Compare to the fixed AP target T. All plateaux are strictly below T, and hence all f>O/(T−Φ) automatically satisfy the desired inequality. Check the remaining integer heights exactly.

|k|AP target T|all anchored bases (including imprimitive)|exact finite height reads|largest excluded-tail cutoff|largest checked value|
|---:|---:|---:|---:|---:|---:|
|8|481/1470|3003|74173|100|1609/5880|
|9|2447/5880|3432|117627|419|2447/5880|
|10|8899/17640|3003|145081|254|17/35|
|11|3419/5880|2002|131529|219|168803/299880|

Every finite height checked is ≤T, and the omitted tails are strictly below T. At k9 the largest checked value ties T, on the doubled AP (not primitive). We make no all-height sharp maximum assertion for the other sizes, because the pruning was against T rather than each incumbent. All four largest checked values were independently recomputed by literal wall integration. Total 11,440 anchored base banks, 468,410 finite exact height comparisons, zero violations. Thus one **fixed named quartic dual** proves the genuine single-far family at arbitrary f for k8..11. It does not exhaust wide bases or multiple arbitrary far labels.

## 4. Replay and limitations

[Standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/96141ef1f8084d70c082d35a12218de89baa8c5d/lonely-runner/transfer-2398/replay.js) enumerates the integer minimum certificates, compares their exact physical law dot-products, verifies the enlarged finite windows, and executes the single-far periodic formula with proved cutoffs. All pieces were executed. The primary logical payload is phase-independent pointwise validity + AP zero-support + degree drop, not a fitted circular constant. The finite and single-far extremality certificates are not a claim that the same g pins every arbitrary unbounded runner chart, nor a proof of LRC(14). 
