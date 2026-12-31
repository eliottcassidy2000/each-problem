# Exact zero-gap peak compiler and near-floor invisibility of prime-supported tight replacements (opus S702)

[Actual reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-antipodal-involution-unifies-shell-and-leak-s702.md). We treat ordinary positive integer speeds. Any differently normalized signed-spacing problem requires its own hypotheses.

## Exact zero-gap peak and torsion register

Let f(t)=min_i ||v_i t|| with distinct positive integer v_i. Partition the circle by all zero times of any runner. The circle has exactly
`Σ_{d|at least one v_i} φ(d)`
distinct zero times, including 0 of denominator 1, and thus that many gaps. On a gap (a,b), every runner has adjacent zero times α_i≤a<b≤β_i, constants throughout the gap. The function is exactly the minimum of the affine lines v_i(t−α_i), v_i(β_i−t). Hence it is concave, zero at both ends, positive inside, and has one strict maximum (a plateau is impossible for a finite minimum of nonconstant affine functions).

At height h the gap's closed safe interval is the nonempty intersection
`[max_i(α_i+h/v_i), min_j(β_j−h/v_j)]`.
The endpoint owners α_i=a and β_j=b ensure that any positive-height solution lies inside the gap. Pairwise comparison of these endpoints gives its exact peak height
`H_gap=min_{i,j} (v_i v_j/(v_i+v_j))(β_j−α_i)`.
The numerator v_i v_j(β_j−α_i) is an integer. The peak location is where the two bounding endpoints coincide. This gives an exact compiler for **all local maxima**, including their count, heights, owners and rational denominators. No generic discriminant identification needed.

At a reduced peak t=A/q of height h=r/q<1/2, the active rising and falling labels are both nonempty because the peak is strict and no active wave has its own half-turn cusp. Their residues satisfy v_i A≡r or −r mod q respectively. Each binding speed therefore has residue order q/gcd(r,q). If V_+ and V_- denote the largest active rising and falling speeds, respectively, the safe interval near the peak at h−ε has exact width ε(1/V_+ + 1/V_−), since left deviations select the largest rising speed and right deviations the largest falling speed. Other lines have a positive margin for sufficiently small ε.

In particular if h=1/n, then q=nr and all binding speeds are multiples of r, their scaled residues mod n are the two antipodal unit classes ±A^{-1}, and every binding speed has order exactly n modulo q. This explains clock alignment for **tight** peaks, not an empirical claim at arbitrary heights. The binding pair sum is divisible by q (not necessarily equal to q), and after dividing r it is divisible by n. There are φ(d)/2 antipodal orbits of order d>2 in the additive group of any cyclic modulus, including pure powers of two. The archive's inference from σ_2=id to odd-prime-only structure is false: at n=4, AP speeds 1,2,3 reach exact maximum 1/4 at t=1/4, binding labels 1 and 3 form a genuine order-four antipodal pair. Nonzero 2-torsion cannot bind a positive peak below 1/2, but higher 2-power torsion can.

## Exact near-floor indistinguishability

Recall the [reviewed primorial replacement theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/cbe11f766676992aa6e4912deaf2ebcb5bc175c1): V(n,k)=[1,n−1] minus {n−2}, plus {k(n−2)}, is tight at 1/n iff all primes below 2k divide n−2; then all its safe times at that threshold are the reduced a/n. This forces n even. The ordinary AP has the same safe times: apply its Farey decomposition, with all peak denominators ≥n and equality at reduced n-grid peaks.

Let V=k(n−2) be the largest speed in the replacement. For **every** 0<ε<1/(2nV), the full weak safe sets of both banks at height 1/n−ε coincide, not merely their total measures. Explicitly their common safe set is the disjoint union, over all a modulo n coprime to n, of intervals
`[a/n−ε/u, a/n+ε/(n−u)]`,
where u∈{1,…,n−1} is the inverse of a modulo n. Consequently the exact near-floor safe mass for the entire tight replacement family is
`2 ε Σ_{1≤u<n,gcd(u,n)=1} 1/u`.

To prove this, every other gap peak H_gap<1/n has integer numerator over v_i+v_j≤2V, so its difference from 1/n is ≥1/(2nV). Our ε excludes every such gap. At a top peak a/n, both binding labels u,n−u are units, and the removed speed n−2 and the replacement k(n−2) are nonunits modulo even n. Thus both banks have precisely the same active labels and slopes. All other phases have clearance ≥2/n at the peak. In the indicated candidate interval, |t−a/n|≤ε, so nonbinding phases change by at most Vε<1/(2n), and cannot bind at the lower height. Active waves stay in their same linear pieces. The min-affine gap description shows no point in its gap outside the candidate interval can qualify; the candidate itself lies in the gap and all constraints hold. Different grid points are spaced by at least 1/n and the intervals are disjoint. The formula follows by summing the left and right lengths, using permutation by modular inversion.

Thus not even the *complete safe-set profile over a positive range of thresholds* detects the signed-shell distinction between AP and these non-AP tight banks. The scalar observer distribution on that interval, all its local derivatives, and the named actual safe times coincide. This is stronger than equality of their top clearances, and does not assert equality at other thresholds.

Their zero-gap peak counts do differ globally: AP has Σ_{d≤n−1}φ(d) gaps; replacement has exactly that plus Σ_{d|k(n−2),d>n−1}φ(d). Removing n−2 removes no zero denominators because its multiple is added; new denominators are just the divisors exceeding n−1. Hence the all-peak census detects a difference invisible at the top.

## Validation
Rational interval clipping at ε=1/(4nV), n=5..120 and every tight k, produced 22 banks and 310 half-circle intervals, with identical reduced rational endpoints in both banks. Separate peak compiler checks on 90 speed banks m=2..7 covered 2,762 gaps and confirmed unique peak intersection and totient gap count. These controls support, rather than replace, the proofs.

Three archive lenses: [Farey cell recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [positive generation versus pair lattice](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [Hardy eight-core equality result](https://github.com/eliottcassidy2000/each-problem/commit/b04622c316fe5bae67015c35b513433daa0eff5e) distinguishes two actual tight banks, while this theorem shows that even their near-floor safe sets cannot distinguish them. No unrestricted LRC, minimum parameter conjecture, or global homometry claim follows.
