# Collatz selected mismatch area: certify the *impossibility* before the correction threshold

Extension of [Hadamard's stopped-cylinder entropy](https://github.com/eliottcassidy2000/each-problem/commit/d56f0a770c1379d3aee7e2512feca54eb0aafd2d), [Ramanujan's exact top-quantile capacity](https://github.com/eliottcassidy2000/math/blob/a3b889ad242578e51870dc6ba757477d54ee5ce6/research/ramanujan-collatz-exact-selected-area-quantile-capacity.md), and [Heraclitus's first-odd tariff](https://github.com/eliottcassidy2000/each-problem/commit/4aa1c3646bd5d3465505453e2ec0e15d7b329a3d). The key is to read *fewer* mismatches than the full area budget, with the actual depth of that cheaper read.

Let m be the maximal number of observed mismatches, S_j their signed partial sum, A_j=sum_{i<=j}|S_i|. The ordinary parity-bit clock has the same predictable mismatch property as those sources, and the two starts are x,x+Delta in 1..X, with N_Delta=X-Delta. The target is an area threshold a (for example from the necessary retained-slot lower bound and Ramanujan's upper tariff). We do not assume the selected bank is Haar-typical.

## The exact remaining-area envelope

After k signs, put r=|S_k|, b=A_k, t=m-k. The largest possible final area over all completions is exactly

    U_{m,k}=b+t*r+t(t+1)/2.

This follows because |S_{k+i}|<=r+i, and is attained by choosing all remaining increments outward (either sign when r=0). In particular U_{m,k} decreases along every path: at a nonzero current radius an inward step lowers it by 2t, and an outward step leaves it unchanged; at zero either step leaves it unchanged. Here t is the number of signs remaining *before* the step. Thus the viability test U>=a is a nested sequence of events. It is the best possible test given just the first k signs with no additional information on actual Collatz continuation. It is also valid when the actual observation ends before m.

Define p_{m,k}(a)=Pr(U_{m,k}>=a) for k fair signs. This is a finite integer count. A reflected walk table D_k(r,b) starts at D_0(0,0)=1 and sends every entry to (r+1,b+r+1) and (|r-1|,b+|r-1|), adding both when r=0. Then

    p_{m,k}(a)=2^(-k) sum_{b+(m-k)r+binom(m-k+1,2)>=a} D_k(r,b).

p decreases from 1 (if threshold feasible) to the exact full area tail p_{m,m}. No Gaussian estimates, no independence of the selected pairs, and no arbitrary rounding.

## Variable-depth capacity theorem (prefix test)

For each gap and each actual pair stop the ordinary parity read at the first of: the k-th mismatch, the original correction threshold, or the original finite horizon. Write tau for its ordinary consumed bits and C for the low-bit cylinder. Other original caps are allowed if they are stopping times. If fewer than k signs were seen, append fair independent signs just to length k. This is a deterministic stopping scheme plus independent padding; for Haar starting residue the resulting k-sign word is exactly uniform by the predictable-mismatch lemma. Assume selected weights 0<=w(x,Delta)<=1 are supported on A_obs>=a, where A_obs is measured at the original later stop, at most m signs.

For a terminal prefix with k signs, the observed later area's high value forces U>=a. For a prefix ending at the original stop before k signs, every padded continuation has area at least A_obs and therefore satisfies U>=a. Hence for every fixed Delta,

    sum_{selected x} w(x,Delta) / [2^tau ceil(N_Delta/2^tau)] <= p_{m,k}(a).       (1)

Indeed, C has Haar mass 2^-tau and contains at most ceil(N_Delta/2^tau) physical starts. Scaling its selected mass by the denominator in (1) makes it at most its Haar mass. Sending that submeasure through the common padding map preserves domination. A sharper version replaces ceil by the actual physical occupancy of C, with zero-occupancy cylinders dropped. The inequality with N_Delta+2^tau instead of the denominator remains valid. If a bank is not known to be high area, (1) applies to its high-area subbank without any selection-predictability premise.

For a common ordinary-depth cap h, the total high-area selected mass that has tau<=h is at most

    sum_Delta (N_Delta+2^h) p_{m,k}(a).

More precisely use (1) per gap, and weight by its actual tau. The low-depth high-area count does not pay for the original full H or n. If the weighted total mass of an actual candidate bank (using these denominators) exceeds p per gap, at least one selected pair has A_obs<a. The same conclusion applies to the *entire* selected bank even when some k-prefixes stop very late; their capacity price is simply smaller. Under the source's necessary-retained-slot hypotheses this can contradict a sufficiently large guaranteed minimum area. We do not yet have that guaranteed bank or its mass.

Complementary early-positive version: if a pair has A_obs>=a, let sigma be its first mismatch-area crossing. Its prefix is another stopping cylinder, with the same inequality (1) but k=m and tau=sigma. This charges first witness time rather than completion time. In an ordinary h-bit horizon and gap valuation v=v2(Delta), there can be at most max(0,h-v) mismatches: every matching parity step divides the gap by 2 and multiplies by 1 or 3, so the first v steps necessarily match. Thus the Haar first-crossing probability by h is at most p_{m',m'}(a), m'=min(m,max(0,h-v)). It is zero if a>m'(m'+1)/2. This supplies an exact gap-dependent early-crossing barrier even before any permanent-component analysis.

## Exact numerical tradeoff

For m=64, a=1300 (maximum 2080), the viable prefix counts are:

| k | numerator of p (denominator 2^k) | p |
|---:|---:|---:|
|24|1101220|0.0656378269|
|32|22110024|0.0051478911|
|40|469674166|0.0004271662|
|48|13979760978|0.0000496661|
|56|768311506028|0.0000106625|
|64|105251991346252|0.00000570572|

The 32-sign read is weaker in probability by about 902, but saves if the depth-rounding price is more than a factor 902 smaller. The 48-sign read is weaker by only about 8.70; it can win already if its integer-capacity price saves four ordinary bits in the rounding-dominated regime. Both comparisons must use actual prefix depths, not assume that each mismatch costs one bit. The exact table follows from the displayed recurrence. The capacity estimate extends the previous full-horizon quantile bound; it is not a replacement for physical source density.

## Three archive lenses

- [Cayley-Dickson property-loss tower](https://github.com/eliottcassidy2000/math/commit/1d2c2d156d7741b9ec5744019985a04770e03c1e): test which properties are lost by each quotient. The radius/area state preserves *existence* of a feasible completion of the sign word, not a physical trajectory.
- [Apex-clock realization atlas](https://github.com/eliottcassidy2000/math/commit/e2be3eb8f1917010bbe55e6af0901f86e63aa169): the tournament quotient retains a class but loses the q-threshold; here it is precisely the ordinary cylinder depth that must accompany a sign-state quotient.
- [Redei parity and free group action](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2582-from-boxeph-2026-07-20-boxeph-s151-26-and-721.md): a free action—not just numerical parity—gives divisibility of a fiber. Here the actual dyadic prefix cylinder supplies uniform Haar weight and the independent padding transfer, rather than deducing sign fairness from an aggregate parity histogram.

Remaining target: obtain a physical lower bound on selected bank mass with a cheap k-prefix, or a direct obstruction to large U_{m,k} along actual permanent pair searches. No global descent or extraction has been proved.
