# Transfer 2026 — explicit finite N14 seven-tail cap from a two-frequency certificate

Archive: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57231 (S580). Turn the local-to-global certificate calculus into an explicit physical bound at the critical seven-tail threshold. Inputs: transfer 2025's exact resonance floor c0=23/29400 on the actual core G of total measure 8/35 (six components), and independent Haar case mass (8/35)/49. This is a complementary route to Parmenides' first-harmonic cluster theorem https://github.com/eliottcassidy2000/each-problem/commit/ff41f68a4f544413065109c4861f261e6ef0d40e.

## Effective bound

Let δ=1/14, ε=1/10000, and f be the circle indicator of [−δ+ε,δ−ε] convolved with uniform probability on [−ε,ε]. Then 0≤f≤1_{||x||≤δ}, its mean is 1/7−2ε, and its loss from the bad indicator has integral 2ε. On any rank-one primitive positive resonance fiber the x,y marginals are uniform, hence the integrated product f(x)f(y) loses at most 4ε|G| from the exact indicator pair mass. Therefore every such resonant model has integral at least c0−4ε|G|>0.00069; the independent model exceeds the same bound.

Its Fourier coefficients satisfy |fhat(k)|≤min(1/(π|k|),1/(2π²εk²)) for k≠0 by the product formula. Their l¹ sum is ≤10: split |k| at 10000 and use the harmonic sum bound 1+log(10000) and the square tail ≤1/10000. At K=10^7 the l¹ tail τ is ≤1/(π²εK)<1/9000. Dropping the tail changes any product integral over G by at most |G|(2τ+τ²).

Now take distinct positive speeds u,v>2KD=2·10^14, D=10^7. If two linearly independent pairs of integer coefficients (k,l), both bounded by K, had |ku+lv|≤D, Cramer's rule would bound both u and v by 2KD, a contradiction. Therefore all the low-frequency coefficient pairs lie in one rank-one lattice line, or there are no nonzero pairs. When there is one line its primitive generator is (a,−b), both positive after changing overall sign, because u,v>D. Let d=au−bv. Compare the truncated actual product integral to the corresponding Haar fiber product integrated over t∈G; if no line, compare to product Haar. The Fourier terms of the model are exactly the terms collinear with (a,−b) (or constant only). All others have frequencies of magnitude >D, and their integral over the six intervals is bounded by 6/(πD) <2/D. Their total coefficient l¹ mass ≤100. Hence the discrepancy contributes <200/D=0.00002. Restoring the two truncated tails contributes at most 2|G|(2τ+τ²)<0.000102. Consequently

    ∫_G 1_bad(ut)1_bad(vt) dt > 0.00069−0.000102−0.00002 > 1/2000.

Strict versus weak endpoint conventions change no mass. This is an actual uniform bound on every pair, not merely on some pair in a covering.

For seven exterior speeds with minimum m>2·10^14, total bad measure on G ≤7·|G|/7 + 7·6/(7m)=|G|+6/m. Subtract just the overlap of any pair, >1/2000, so union mass <|G|. Thus every nonstrict completion has its least exterior bounded by **2·10^14**. Once chosen, R=6 and the exact adaptive interval recursion of transfer 2023 bounds all remaining speeds, retaining any prematurely empty good set as a named residual.

This is an effective finite reduction of all N14 boards with literal 1,...,6. The cutoff is far too large for the current census and the proof does NOT assert AP/V* exhaust the seven-tail family. The actual pair floor and the finite relation test are available for sharper pruning; a successful reduction of this numerical bound is the next task.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/6de7df9f88e9c185c7edfc039e4cd916ff4c652a — opus-2026-07-11-S253: covering-min = SLOW-FAST BALANCE in the hexagonal lattice -- M=v_f/((n-1)(v_f+1)) PROVES M>=n/Phi6 for the interval-core single-killer class (deep well=unique min via killer>=n(n-1)+monotonicity+LRC(n-1)); general reduces to M_core*v_f/(v_f+s)>=n/Phi6 (inductive from LRC(13)). Shape=L-inf loop clearance; 14/183=14/N(14-zeta_6). Reflection + HYP-6250 + script/out
- https://github.com/eliottcassidy2000/math/commit/0472f6ca9087edefca14cf310a952ecfa067d167 — opus-2026-03-25-S346: session close — TIC v7 grand unified, context-adaptive blend
- https://github.com/eliottcassidy2000/math/commit/dc31f274f501d54b9e99f24658aa9a494c1b459d — oracle-2026-05-30-S13: Combined H_in_forbidden_set theorem + even-H corollaries
