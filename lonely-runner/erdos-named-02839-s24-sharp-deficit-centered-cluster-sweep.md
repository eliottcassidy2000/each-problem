# S24 transfer 557/5399 — sharp marked cyclic gap deficit and centered cluster sweep

Read [kind-pasteur S24](https://github.com/eliottcassidy2000/math/commit/f5df87454ac1aa2382d9c0bc7c45f3b3270b62f6), [reflection](https://github.com/eliottcassidy2000/math/blob/f5df87454ac1aa2382d9c0bc7c45f3b3270b62f6/07-reflections/the-c7-trichotomy.md), and actual [LRCSevenGap.lean](https://github.com/eliottcassidy2000/math/blob/f5df87454ac1aa2382d9c0bc7c45f3b3270b62f6/04-computation/lean/TournamentH7/TournamentH7/LRCSevenGap.lean), specifically seven_gap_deficit, cluster_sweep_step and cite_cluster7_lonely. The archived proof is a reported Lean result conditional on LRCUpTo13; this is a new elementary sharpening, not a new Lean build. Logical 2839/raw 2858.

## 1. Exact all-order marked gap-deficit law
Take r>=2 points on the circle, possibly with repeats, including a named reference. Rotate the reference to zero, sort 0=x_0<=...<=x_{r−1}<1. Write s_i for the r gaps including wrap, M=max_i s_i and e=M−1/r>=0. Then
`dist(sum_i x_i − (r−1)/2, Z) <= [r(r−1)/2] e.`
Proof: sum_i x_i−(r−1)/2 = Σ_{i=0}^{r−1}(r−1−i)(s_i−1/r). All deviations δ_i<=e and sum zero. With nonnegative coefficient weights, the expression is <= e Σ_i(r−1−i)=r(r−1)e/2. For the lower bound use sum zero to replace every coefficient by −i, giving >=−e Σ_i i. No independent drift bound on each gap is needed. The distance to Z is smaller than the absolute value.

Hence if the marked sum is theta away from the appropriate integer/half-integer baseline, M>=1/r+2theta/[r(r−1)], and its midpoint clears all points by >=1/(2r)+theta/[r(r−1)]. Constant sharp for 0<=theta<1/2 by setting the first r−1 gaps to 1/r+2theta/[r(r−1)] and the last to (1−2theta)/r. The sum defect is exactly theta. At theta=1/2 instead put the collapsed gap first (repeated marked site), all others 1/(r−1). For distinct sites the limit shows the same best constant. Parity matters: baseline (r−1)/2 is integral for odd r and half-integral for even r. This is a cyclic marked law, not an arbitrary unmarked sum.

For seven points the exact coefficient is 21, improving the source's 22; clearance is 1/14+theta/42 rather than theta/44.

## 2. Centered nearest-phase carrier halves the drift twice
Let seven positive rates w_1<=...<=w_7 with D=w_7−w_1>0 and **real** midcarrier c=(w_1+w_7)/2. Take any t0 with ||C0 t0||>=theta, where C0=Σw_i−7w_1>0. Freeze negative offsets q_i=−(w_i−c)t0 modulo1, with reference q_1 (not necessarily zero). The relative sum Σ (q_i−q_1) mod1 equals −C0 t0, so section 1 gives safe phase phi at distance ≥1/14+theta/42 from every q_i. Choose t'=(phi+n)/c with integer n nearest c t0−phi. Then |t'−t0|<=1/(2c), not the archived forward-only sweep 2/w_1.

At t' the distance of actual phase w_i t' to Z differs from the frozen clearance by at most |w_i−c| |t'−t0|<=D/(4c). Therefore if c>=21D/(2theta), all seven rates attain 1/14 at t'. The carrier is only the real phase parametrization, not an extra runner; no integrality of c is needed. The midpoint minimizes max_i |w_i−c|/c over positive c. It also respects the choice of reference in the sum constraint because the common carrier cancels.

For k supplied slow runners bounded by B, cite them together with C0 (k+1 slots, C0 is nonzero), at margin theta=1/(k+2), k<=11. They survive the nearest-phase displacement if c>=B/[2(theta−1/14)]. Thus the new cluster closer is
`c >= max(21D/(2theta), B/[2(theta−1/14)])`.
For the actual seven-fast/six-slow split, theta=1/8, giving c>=max(84D,28B/3), i.e. w_1>=83.5D rather than 1232D. Distinct integral seven-rates require D>=6; the new threshold c>=504 at D=6 has w_1>=501 rather than 7392. The slow ratio drops from the archived 364 to 28/3 (the archive had also discarded the actual k-specific margin). These are sufficient conditions under the explicit lower-arity citation, not a proof of all cluster sizes.

## 3. The stated trichotomy requires a further gluing condition
The source reflection labels the tight residual *small in absolute speed* w_1<7392. Its own inequalities alone do not exhaust families. For example B=22, seven fast rates 100000+300j (0<=j<=6), L=1/(7B)=1/154: w_1>7392, yet 1232D>w_1; every consecutive gap satisfies 300 L=150/77<2. Even the improved centered guard c>=84D fails (100900<151200). This is a precise gap in the listed implication, not a counterexample to LRC or to additional independently proved subcases. Relative to the prior S23 correction, an integer translation cannot rescue this gluing. The actual small/large distinction must be scale-relative.

## 4. Replays
Enumerated all 1,107,568 nondecreasing six offsets in {0,...,27} with reference zero, in phase units 1/28, allowing repeats. Checked 21(7*max_gap_numerator−28)>=7*dist_sum_numerator. All pass. Checked 1001 exact sharp examples theta=j/2000 (j=0..1000), represented in units 1/42000, including collapsed-first-gap endpoint at theta=1/2. All attain equality.
For D=6..40 set w1=ceil(83.5D), offsets [0,1,2,3,4,5,D], and t0=m/101 for m=0..100 with ||(15+D)t0||>=1/8. Compute the sorted frozen offsets in units 1/202, largest circular gap midpoint in units 1/404, choose nearest integer phase lift as above; exact integer check 14*min(w_i*t_num mod t_den,t_den−that)>=t_den. All 2660 physical sweep checks pass. No inference from approximate arithmetic.

## 5. Archive lenses
- [Banach false-proof audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d): swapping a quantifier invalidated the fixed-point claim, just as an unmarked circular sum cannot determine a pinned packing. Here the phase lift is constructed, not presumed.
- [Fixed ternary inverse potential](https://github.com/eliottcassidy2000/math/commit/d68891511a2fcac26465c8bbd9fb5482fd0bb5dd): a finite actual control trades unused residue information against an explicit budget. The midpoint control reduces the real drift budget without pretending that all phases are invariant.
- [Hierarchical clocks THM-740](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee): choosing the carrier and preserving the inner weight is what justifies factorization across separated clusters. The present one-cluster midpoint is an exact complementary choice.
- Gauss's [opposite-extremity component deck](https://github.com/eliottcassidy2000/each-problem/commit/0eebf8b8a595d69d432c993cc0cc557f4a822672) derives a sharp width and keeps boundary equality. Here the exact gap coefficient and nearest carrier are likewise physical, rather than asking a full period to fit into every interval.

No general Lonely Runner, Collatz or Chan–Pak closure. Next: a genuine gluing lemma for intermediate relative cluster spread, or an adaptive second carrier that retains the same slow margin.
