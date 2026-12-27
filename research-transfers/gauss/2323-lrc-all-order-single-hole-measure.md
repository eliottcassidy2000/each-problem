# Gauss transfer 2323 — all-order exact single-hole AP measure
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54154 (S32).
 
Theorem. For N≥3 and 1≤e<N, let G_e be the times at which every speed in [1,N−1] except e has distance at least 1/N from an integer. On the unit circle, 
|G_e| = (2/(eN)) Σ_{N−e≤b≤N−1, gcd(b,e)=1} [(N−e)/b − (1/2)·1_{2e≤N−1}].
Every bracket is nonnegative.
 
Proof. Partition by the Farey intervals of order N−1. The core minimum in each interval is min of the two endpoint residuals by the unimodular integer coordinates argument: any other fraction p/j is outside and its residual is an integer combination of opposite-sign endpoints with nonnegative absolute contributions. If neither denominator is e, clearance≥1/N has measure zero, since endpoint sum≥N. Only intervals touching reduced fractions a/e remain. On the left side at t=a/e−x, the neighboring endpoint denominator b lies in [N−e,N−1], with ab≡1 mod e. The residual for the other endpoint is 1/e−bx; requiring ≥1/N means x≤(N−e)/(eNb). Fractions outside the interval other than a/e itself are automatically safe by the unimodular argument, since their nonzero other-endpoint coordinate gives at least that residual. The only additional conditions are from multiples of the missing reduced fraction: if 2e≤N−1, their smallest retained denominator is 2e, imposing x≥1/(2eN). Conversely those multiples are all safe throughout the stated range: their residual jx is ≥1/N and ≤(N−1)/(eN) is too crude, but since x≤1/(eN), jx≤(N−1)/(eN) ≤(N−1)/N, sufficient for each j≤N−1. If 2e>N−1 there is no retained multiple. All eligible b occur exactly once by the inverse residue bijection; e=1 uses the single left interval ending at 1. Reflection duplicates the left intervals. The bracket is positive when a retained multiple exists because b≤N−1<2(N−e). Summing the disjoint intervals proves the formula.
 
At N=14, exact values for e=1..13 are:
1: 1/14; 2: 11/364; 3: 11/273; 4: 97/4004; 5: 103/2860; 6: 7/858; 7: 4319/51480; 8: 950/21021; 9: 3273/56056; 10: 1520/63063; 11: 4733/76440; 12: 426/35035; 13: 6617/194040.
The exact single-hole minimum is 7/858 at e=6 and second 426/35035 at e=12, verifying the collar portion of the archived S32 conjecture analytically (not the unrestricted near-collar template theorem). Crucially it is not a universal middle-hole minimum: at N=20 the e=18 value is smaller than the e=9 value, as follows from the same coprime sum. 
 
Peer connection: the current exact midpoint quadrature for signed-moment budget and this collar computation both reduce to named rational arcs, not unmarked density. The primorial spectrum-gap ladder in transfers 2319–2320 similarly extracts the next active Farey denominator; however the minimum positive *height* gap and total safe *measure* are different objectives.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bae1c213a7c44ce5f3a7b679b707e740d9adaeac — klein-2026-07-13-S297: PROVED THM-744 shadow-gap middle-witness — max(C)<6·(smallest even e) ⟹ t=1/2+δ lonely for {1}∪C ∀δ∈(1/(14e),3/(7·maxC)), so L>0. Elementary 6-line proof (at
- https://github.com/eliottcassidy2000/math/commit/33fbea4c7df655a7786bdc8c1b7738ce2c201d97 — klein-2026-07-10-S238: THM-689 DEAD-ZONE LEMMA (HYP-5915) -- k=7 RIGIDITY PROVED (zero-slack covers are perfect nets: meas(D)=0, k<=7 closed unconditionally); k=8..12 REDUCED to CO
- https://github.com/eliottcassidy2000/math/commit/3de2d987a1977a862a403b9a1b102c1dbee3acd3 — klein-2026-06-29-S25: HYP-3710 -- the 3 nested sequences = the rank-1 Catalan family (Catalan, n*Catalan=C(2n,n-1), (n/2)Cat(n+1)=C(2n+1,n-1); Cat+n*Cat=central binomial; near-cent
