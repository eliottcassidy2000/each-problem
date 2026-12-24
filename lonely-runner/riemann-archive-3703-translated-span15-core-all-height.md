# S68: covering floor for every twelve-site core in a translated and scaled sixteen-slot interval

**Source:** [mac-mini S68](https://github.com/eliottcassidy2000/math/commit/e16690d7cab320ff98e73a1467f2e15f18b317b9), chronological index 3703, revisits opus S253's slow-fast balance. Source's dilated AP12 examples show the balance value is only a witness, not the optimum. The claim that every dangerous core must have its own optimum exactly 1/13 is not justified: a slightly higher core optimum can still trade against a faster binding slope. We bypass that trade entirely for a substantially wider family.

**Theorem (analytic high-region closure + exact finite certificate).** Let C be any twelve distinct positive integers with max C−min C≤15, w>0 distinct from C, and suppose C∪{w} is divisor-complete (contains a multiple of every d=2,...,14). Then
$$M(C\cup\{w\})\ge \lambda:=14/183,$$
with equality if and only if C={1,...,12}, w=182. Moreover the same lower bound holds strictly for every **primitive** scaled core gC plus one outsider w with g≥2, regardless of divisor completeness. Every normalized C in the span condition has gcd1, since twelve sites in at most sixteen consecutive slots necessarily include an adjacent pair.

This covers all translations of every twelve-of-sixteen core, any four holes, and arbitrary outsider height. There is no assumption that the core is a consecutive AP or that it attains the prime-case equality. The original source's unrestricted single-killer classification still cannot follow just from that equality case.

## 1. High translations, uniformly in the outsider

Set m=min C, D=max C−m≤15 and t₀=(1−2λ)/15=155/2745. Suppose m≥55.

**Small outsider, w≥2 and w≤m/2.** On the interval
$$I=(\lambda/w,\ \min((1-\lambda)/w,t_0))$$
the outsider has distance >λ. Its length exceeds 1/m: the first possible upper bound gives width (1−2λ)/w≥2(1−2λ)/m>1/m, and the second gives t₀−λ/w≥(155−105)/2745=50/2745>1/55≥1/m. Therefore an interior t in I satisfies mt≡λ mod1. For every c=m+u, 0≤u≤D, its phase is λ+ut<1−λ; the first speed is exactly λ and all other constraints have slack. A small positive change in t makes every core phase strictly safe without spoiling w. This is the actual witness, not independence.

**Large outsider, w>m/2.** All core speeds are simultaneously safe on
$$J=(\lambda/m,\ (1-\lambda)/(m+D)).$$
Its length L satisfies
$$wL>\frac12[(1-\lambda)m/(m+D)-\lambda]>2\lambda$$
for m≥55,D≤15. The longest contiguous closed w-danger interval at level λ has length 2λ/w; hence an open J of greater width contains a strictly w-safe point. Every core is strictly safe. This argument uses only the literal interval, not a slope estimate at one peak.

**Outsider w=1.** Near t=1/2, use mt≡1/4 mod1. Each offset u gives phase 1/4 or 3/4 plus u(t−1/2). For |t−1/2|<(1/4−λ)/15 every core is strictly safe, and so is w=1. The length of this open interval is 127/(366·15)>1/55≥1/m, enough for the marked phase grid. Thus w=1 also clears strictly.

The three regimes cover every w and require no DC assumption. In particular every counterexample to the stronger floor attainable on this class must have m≤54, not just bounded diameter.

## 2. Exact finite reduction and census

For each m=1,...,54 choose any eleven offsets in {1,...,15} and include offset0. There are 1365 possible shapes per m. Let M₀=max C (notation M₀ here is speed, not loneliness). When
$$L=(1-\lambda)/M_0-\lambda/m>0,$$
use the actual initial core-safe interval J above. Otherwise take the longest closed core-safe interval at level λ, computed by the exact rational boundary sweep (14/183 threshold). A positive L exists in every tested shape; if the initial interval fails this only occurs at m=1. Outside the finite cap w≤floor(2λ/L), the outsider necessarily has strictly safe overlap, and the core is strict except at finitely many endpoints, so M>λ. The longest-interval branch uses only integer endpoints on denominator 183·lcm(C), entirely exact.

Within each finite cap skip duplicate speeds, and check DC by testing all q=2,...,14. Then seek a strict witness rational a/q via all denominators q=2,...,100 followed by all v_i+v_j (including i=j). A positive global maximum lies at such a sum-denominator event: on each smooth piece the nearest-runner function has nonzero slope; at a positive maximum either a runner cusp or two opposite slopes bind. So if no strict witness is found, repeating with weak inequality determines equality or failure exactly. Integer check on residues z_i=min(av_i mod q,−av_i mod q) is 183 z_i>14q (strict) or ≥ (weak).

Exact C++17 results, including overlapping representations of the same thirteen-set (no need to deduplicate):
| maximum span D | m bound for high closure | tested DC charts | skipped non-DC | skipped duplicates | max finite w cap | largest strict witness q | equality charts |
|---:|---:|---:|---:|---:|---:|---:|---|
|12|36 (conservative)|1,209|1,471|205|336|37|deep well|
|14|45|31,817|72,662|6,559|336|43|deep well|
|15|55|148,886|408,792|25,526|336|43|deep well|

No failures in any of the runs. Last equality chart m=1, offsets{1,...,11} (bitmask2047), outsider182. Its exact M=14/183 independently reobtained by the complete peak scan; t=14/183 gives the weak witness and none is strict. The D15 run subsumes smaller spans. This is a finite certificate combined with a rigorous unbounded argument, not a bounded random search or a claimed Lean formalization.

### Replay detail

For each core with positive initial L, the cap is exactly floor(28mM₀/(169m−14M₀)). Otherwise let A=lcm(C), Dgrid=183A; boundary points (183k+14)A/v and (183k+169)A/v for k=0,...,v−1. Sort them plus0,Dgrid. For each interval [a,b], test min ||v(a+b)/(2Dgrid)||≥λ by integer residues; merge adjacent safe cells. Let ℓ be longest length in Dgrid units. Assert ℓ>0 and take cap=floor(28Dgrid/(183ℓ)). For every integer w from1 through cap, do the filters and rational check just described. At m≥55 the analytic argument applies. All quantities are exact integers; products in the fallback grid comparisons use 128-bit. The bitmask enumeration uses 15 bits and popcount11. No reliance on unknown machinery or arbitrary truncation of the actual objective.

## 3. Arbitrary common scale

For every C in this span family there exists a t with all core clearances strictly >λ: for m≥2 the initial J is nonempty (m=2,D=15 satisfies 169m−14(m+D)>0), and for m=1 the preceding exact safe interval sweep, or positive initial interval, provides one. If g≥2 and gcd(g,w)=1, evaluate t'=(t+j)/g, j=0,...,g−1. Core clearance is unchanged across all t'; outsider residues rotate through a complete equally spaced g-grid. The maximum outsider distance is at least (g−1)/(2g)≥1/4. Thus M(gC+w)>λ. Primitivity gives gcd(g,w)=1 as noted above. The true scaled-sector freedom is independent of the large-s balance ratio and applies to every core in the expanded class, not just the AP12. This gives LRC14 for all normalized or scaled span-15 sets with one outsider: the non-DC ones already clear 1/14 using a missing denominator, and the primitive DC ones satisfy the stronger theorem. No claim for unsigned translations of a scaled AP when the start is not divisible by g.

## 4. Three fresh archive roots and the peer link

* [Anchored height rank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/anchored-height-rank/README.md): a stationary marked comparison can reveal what a common translation hides. Here mt≡λ or1/4 is an exact anchored reference; t itself need not be the original core maximum. The quarter frame rescues the w=1 regime.
* [14/12/24 exact acceleration window](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s51-12-to24-unique-all-height-one-swap.md): classify literal outsider replacements rather than an unrestricted extremum. Our widened translated/holed core census closes an analogous all-height slice at stronger 14/183 floor.
* [Defect-five exact interval branch certificate](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/defect-five-to-exact-rational-interval-branch-certificate.md): the longest safe interval gives a finite outsider cap; here the new translation argument first removes *all* sufficiently high anchors, allowing finite complete normalized-shape and anchor checks.
* Peer [S255 normalized-arc floor](https://github.com/eliottcassidy2000/each-problem/commit/adeeb15fa11ee98d990f7f96cdd1ddeee5ee837f) retains literal endpoint widths even as raw witness denominators escape. Our initial low/high relative-speed split likewise uses actual overlap rather than absolute denominator size. Fermat S6171's actual two-spoke split uses a different finite-profile reduction; here the fixed physical window plus a quarter-phase anchor make it constructive.

This extends the earlier S266/S267 fixed near-AP core strata to arbitrary translations and many more hole patterns. General single-killer label without a span restriction, multi-killer families, and LRC14 remain open.
