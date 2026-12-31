# S587 — reflection parity and the exact fast-runner length-histogram law

Source: [opus S587, HYP-2129](https://github.com/eliottcassidy2000/math/commit/5bfd341176e3429a06def0e8a1ec632b5ac880f6). The archived Rédei oddness, even flip-difference and odd/even converse MERGE statements hold. They are not statements about the number of physical lonely times. We give an exact physical parity law and a stronger all-residue fragmentation law. No unrestricted LRC proof.

Let U be a finite nonempty set of positive integers, with rational threshold 0<delta<1/2 (in particular delta=1/n for n>=3). Time is in R/Z and safe means ||ut||>=delta for every u in U. The safe set S0 is a finite disjoint union of closed intervals [a_i,b_i] in (0,1), allowing singletons; the endpoints are rational because each speed changes its predicate at (k+delta)/u or (k+1-delta)/u. If empty, all formulas are interpreted as zero. Put mu=sum_i(b_i-a_i), and Q=lcm of all reduced endpoint denominators.

## 1. Exact every-residue component recursion

Add any positive integer speed v (one may require it distinct from U). Its single-speed safe windows are [(k+delta)/v,(k+1-delta)/v], k integer. The number meeting base component [a,b] is
```
C_i(v)=floor(v b-delta)-ceil(v a-1+delta)+1.
```
Indeed k is permitted iff va-1+delta<=k<=vb-delta. The range has nonnegative length, so the formula is always nonnegative. Distinct windows are separated by positive open gaps; distinct base components are separated too. Each nonempty intersection therefore gives one connected component. Summing gives C(v), the exact count including points. Under v->v+Q both bounds shift by the corresponding integers Qa,Qb. Hence
```
C(v+Q)=C(v)+Q mu
```
for EVERY positive v, with no large-speed assumption. This extends the divisible-gate special case in [S388](https://github.com/eliottcassidy2000/each-problem/commit/4fb4384a6f144b7f49a196c254e4d695afa57023) to every residue class and every base speed set.

## 2. Complete normalized length fingerprint and exact intercept

Write s=1-2delta. For each component J of the new safe set, retain v|J| (zero for a singleton). Once v(b_i-a_i)>=2 for every nondegenerate base interval, the entire histogram of these normalized lengths at v+Q is the old histogram PLUS Q mu copies of s. Proof: in the coordinate x=vt, the left/right endpoint phases mod1 are unchanged by Q; the residual intersections at each end have unchanged lengths. The assumed length separates the two ends, so they cannot touch the same periodic window. All remaining intervals are full windows of length s, and their number increases by Q mu by the count recursion. Base singletons contribute a zero atom exactly on their fixed safe endpoint phases. In fact the isolated-component count is periodic at every v: for a nondegenerate base interval, a singleton intersection occurs only if its left endpoint touches a right window boundary or its right endpoint touches a left window boundary; those are endpoint-phase predicates. Consequently, for ANY function F on [0,s], for sufficiently large v,
```
sum_{new at v+Q} F((v+Q)|J|)-sum_{old at v} F(v|J|)=Q mu F(s).
```
This includes all length moments and the exact periodic error of the physical safe measure relative to s mu. When mu>0, the empirical normalized length distribution tends to point mass at s, with O(1/v) exceptional fraction, since there are at most two boundary pieces per original interval plus singleton contributions.

There is an explicit constant term averaged over v mod Q. For reduced denominator d_x of endpoint x=a or b, define tau_delta(d)=(ceil(d delta)-1/2)/d. Then
```
(1/Q) sum_{v=1}^Q (C(v)-v mu)
 = sum_i [1-tau_delta(d_{a_i})-tau_delta(d_{b_i})].
```
To derive it, floor(vb-delta)-vb has residue mean -(d_b-1)/(2d_b)-ceil(d_b delta)/d_b; ceil(va-1+delta)-va has residue mean (ceil(d_a delta)-1)/d_a-(d_a-1)/(2d_a). Both formulas count the exact integers in the opening/closing modular bands and follow because v x mod1 is uniform on its d_x residues over one common Q period. Their difference plus one is the expression above, including degenerate components. The continuous uniform offset counterpart would instead have intercept s per base component; the rational boundary correction retains the actual denominators.

## 3. Physical reflection parity (and its obstruction to an odd-count proof)

For any nonempty speed set V, let g=gcd(V) and normalize V/g. Its safe set lifts g-fold to the original time circle. Since 0 is unsafe, no components fuse at the seams, and the number C of components (including singleton points) is g times the primitive normalized number C0. The same holds for the positive-length count P and isolated count I.

Reflection t->1-t permutes components of the normalized safe set. The only possible fixed component contains 1/2, since all intervals lie in (0,1); conversely the component containing 1/2 is fixed. This point is safe exactly when every normalized speed is odd, and is then in the interior by delta<1/2. Therefore
```
C/g mod 2 = P/g mod 2 = 1[all v/g odd];  I is divisible by 2g.
```
In particular, the actual isolated witness count is NEVER odd. Its reflection-orbit count C0/2 (if there is no fixed point) need not be odd either. For AP speeds {1,2,3,4}, delta=1/5, the four unit clock points are isolated; the reflection quotient has two components. (The n circular points 0,t,...,(n-1)t must be spaced at least 1/n, forcing t a unit/n.) For delta=1/3, U={1}, v even, Q=3 and mu=1/3. Replacing v by v+6 increases C by exactly two, and both speed sets are primitive with the same parity signature; hence the reflection-orbit count increases by one. For {1,2} vs {1,8}, C=2 vs4 and reflection quotient 1 vs2. Thus even the quotient parity is not protected by speed parity in this smallest nontrivial family. This refutes a universal odd component-count or isolated-point-count version of HYP-2129, not every possible parity invariant. The archived claimed identification of the worry-set and entire self-converse sector does not follow from the Rédei or converse-merge parity.

## 4. Speed-dependent denominator (no LCM expansion)

Any nonempty safe set at delta=1/n has a rational endpoint of reduced denominator at most n max(V); if it has a positive component, the two endpoint rationals' mediant lies strictly inside it and has denominator at most 2n max(V). For the fast-runner construction, a full new window has its midpoint at (2k+1)/(2v), hence denominator <=2v. The length condition in Section 2 assures full windows inside every positive old component. This is a direct speed-dependent rational panel bound, not a uniform-in-speeds bound or proof that a positive old component exists.

## 5. Verified replay and links

Integer endpoint grid replay of 233 base speed sets U subset {1,...,8}, |U|=n-2, n=3..8, Q<=2000: 1864 affine count checks, 1864 separate reflection/gcd parity checks including isolated-component divisibility, 702 complete normalized length histogram identities, 233 full-period mean checks. Maximum tested Q=1960. Grid endpoints were reduced to minimal common Q; all intersections and counts were integer formulas, no approximate phase arithmetic. Examples {1,2},{1,8} checked.

Three archive roots: [odd-denominator antipodal pair cover](https://github.com/eliottcassidy2000/math/commit/3883311d80f3d3c5a0a8088370787d4f0190b7d3), [the 2-adic edge of Rédei's count](https://github.com/eliottcassidy2000/math/commit/859a362764f3b4e72de2177bebdb341d07fc6fd3), and [triangular pair gnomons](https://github.com/eliottcassidy2000/math/commit/7e7fb287b5c67b3726d8445819b7f56e543982dd). The independent [peer S388 exact divisible-gate fragmentation](https://github.com/eliottcassidy2000/each-problem/commit/4fb4384a6f144b7f49a196c254e4d695afa57023) is its clean resonance special case. The exact rational panel depends on speed magnitude, not the full lcm or a fixed denominator budget.
