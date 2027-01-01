# Transfer 2274: exact reduced-excess fibres, height Pareto frontier and physical clocks of the AP-defect ladder

Source [codex June 19 S17, HYP-2622/T870](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54318-L54323), actual [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_spectrum_ap_defect_excess_codex_s17.py) and [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-spectrum-excess-bounded-height-codex-s17.md) read. The early bounded-height observation is sound, but its suggested saturation is superseded by the [October all-multiplier theorem](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md) and [transfer 2273](https://github.com/eliottcassidy2000/each-problem/commit/aa5b4db579eb3ecaf73cdd853738477291857ad5). Here we solve the source's reduced-excess classification completely in this family, including all marked maximizing times and exact height tradeoff. No unrestricted spectral lower bound is claimed.

## 1. Reduced excess: two arithmetic rails, with exact multiplicities

Put L=k−1≥3, p the least prime not dividing L, and S_r={1,...,L−1,L+1,rL}. The October theorem gives M=max(1/(L+2),r/(rL+p)). We restrict to strictly above-floor r>p/2. Since gcd(r,rL+p)=gcd(r,p)=g∈{1,p}, reduced numerator and denominator are a=r/g, b=(rL+p)/g, and the source's excess e=(L+2)a−b is exactly
    e=(2r−p)/g.
In particular the actual gap is e/[(L+2)b].

For odd p, every positive odd e occurs. There are precisely these two possible preimages:
* r=(p+e)/2, provided p does not divide e;
* r=p(e+1)/2, always.

No positive even e occurs. Proof: solve the equation on each gcd branch; when p is odd, p divides (p+e)/2 iff it divides e. Where both branches exist, they are distinct. At a finite multiplier cap R their exact multiplicity is the sum of the two indicators
    [e odd, 1≤e≤2R−p, p does not divide e]
    + [e odd, 1≤e≤2 floor(R/p)−1].
In particular e=1 has precisely r=(p+1)/2 and r=p (subject to the cap). The second is easy to miss because its reduced clearance is 1/(L+1), independent of p. The primitive branch has the strictly greater denominator, by (p−1)(L+2)/2, and smaller physical multiplier than the divisible branch for the same e; hence it dominates on both actual gap and required height whenever present.

For p=2 the strict branch consists of r≥2. Even r has e=r−1, odd r has e=2r−2. Thus odd positive excesses and positive multiples of four occur exactly once each, while e≡2 mod4 is impossible. At cap R the odd excesses end at 2 floor(R/2)−1, and the multiples of four at 4 floor((R−1)/2). Only r=2 has unit excess. This is a full characterization including the reduction gcd; it is not merely a statement about the unreduced numerator 2r−p.

All 112,200 (prime,cap,excess) comparisons for primes up through31, caps1..100 and excess1..2R+1 match direct enumeration. The derivation and height tradeoff were independently checked.

## 2. Exact height frontier, including doubled apex

Within S_r and D_k={1,...,k−1,2k}, consider smallest positive gap with largest speed at most H. Put r0=floor(p/2)+1. The ladder's gap is strictly increasing with r on the strict branch; its unique best r0 needs H≥r0L. D_k needs H≥2L+2 and has gap 1/[(L+2)(2L+3)]. Comparing these two candidates gives the complete objective-height Pareto frontier (omit a point if its height exceeds H):
* p=2: first H=2L, gap1/[(L+1)(L+2)]; then H=2L+2, better gap1/[(L+2)(2L+3)].
* p=3: first H=2L, gap1/[(L+2)(2L+3)]; the doubled apex ties but uses more height, hence is dominated.
* p≥5: first H=2L+2, doubled-apex gap; then H=((p+1)/2)L, strictly smaller gap1/[(L+2)(((p+1)/2)(L+2)−1)].

Below the first threshold there is no above-floor candidate in these families. No general height frontier for arbitrary speed sets follows. In particular a fixed height ratio imposes a bounded multiplier; the exact primorial record requires an unbounded height ratio. The source's q≤2 max(S) reasoning is compatible with this outcome.

## 3. Literal time denominator versus clearance denominator

The Farey proof in transfer 2273 locates above-floor maximizers uniquely up to reflection. Let 1≤c<p satisfy cL≡1 mod p, set j=(cL−1)/p and Q=rL+p. The two times are
    t=(c+rj)/Q and 1−t.
Indeed the short Farey owner is forced to be p and the displacement from its center j/L is 1/(LQ). The numerator A=c+rj satisfies LA=1+jQ, so gcd(A,Q)=1. The exact time denominator is Q, even where M is reduced to b=Q/g. This is a genuine marked-clock tariff of factor g: the value has discarded it. At the second unit-excess rail r=p for odd p, clearance is 1/(L+1) but the physical maximizing time denominator is p(L+1). The numerical clearance alone does not universally specify the physical maximizing clock: the ordinary AP {1,...,L} has the same M but maximizing times with denominator L+1. Within this specified ladder L and r identify the physical denominator exactly; the cheapest unit-excess rail r=(p+1)/2 does not incur the gcd tariff.

There are exactly phi(L+2) maximizing times at the floor (r≤p/2), namely the units a/(L+2). Each is safe because all core speeds are between1 and L+1 and rL is congruent to −2r modulo L+2, with 0<2r≤p≤L−1. To prove exhaustiveness, a Farey gap of order L−1 has denominator sum at least L, and at level θ=1/(L+2) only sums L,L+1,L+2 survive. Sum L+2 forces its center, of the stated form. At sum L+1 reflect to the right of the center, and write δ for displacement and d for the right denominator. Then δ≤(1/(L+1)−θ)/d; speed L+1 is integral at the center and to reach level θ requires δ≥θ/(L+1). Thus d≤1, impossible since the other denominator would be L, beyond order L−1. At sum L with d≥2, coprimality gives d≥p and therefore δ≤(1/L−θ)/p; outsider safety requires δ≥θ/(rL), so r≥p/2. Equality is possible only p=2,r=1, and forces d=p, δ=1/[L(L+2)], yielding the already listed unit-denominator time via LA=1+j(L+2). The d=1 side needs a separate equality check at this floor: its center is (L−1)/L, and δ≤2/[L(L+2)]. Before the L+1 speed crosses an integer, its own safety yields δ≤(1/L−θ)/(L+1), strictly smaller than (1/L−θ)/p, impossible for r≤p/2. After crossing, its signed phase is at most θ, with equality only at δ=2/[L(L+2)] and t=(L+1)/(L+2), already in the unit-denominator list. Reflection handles the opposite side. Therefore the multiplicity changes sharply from phi(L+2) to two, while the physical denominator changes from L+2 to rL+p.

Direct exact rational envelope replay of every L=3..24, r=1..12, enumerating all reduced fractions with denominator a speed sum or nonzero speed difference, confirms both the clearance and the complete maximizing time set: 264 cases, 26 floor and 238 strict, including 102 strict cases with clock inflation. This enumeration is complete because a nonzero maximum of the piecewise-affine minimum of distance functions occurs at a meeting of two opposite slopes (including the same speed's two distance branches).

## 4. Interpretation and source boundaries

The S17 numerator-excess ledger is now supplemented by an exact second register: the reduced value denominator and unreduced clock denominator differ by a prime. The same unit excess can occupy two physically different rails. The closed formulas concern this AP-defect family, not all arbitrary speed sets, all Lonely Runner configurations, or all spectral gaps. The earlier global KPS denominator observation has no converse: a large height alone need not produce a small gap.

Archive connections: [October all-multiplier theorem and priority](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md), [marked metric gap](https://github.com/eliottcassidy2000/each-problem/commit/36a7292d7683745218025bc46540084abd19fe9d), [one-large exact height law](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9), and the [primorial distribution/running record](https://github.com/eliottcassidy2000/each-problem/commit/aa5b4db579eb3ecaf73cdd853738477291857ad5). The natural new challenge is whether a two-defect ladder has a comparably exact reduced-value/physical-clock tariff.
