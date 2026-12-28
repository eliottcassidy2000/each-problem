# Transfer 2461 — complete core safe interval deck and all-height one-far witness

Source: https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662 (KPS S35 sparse denominator atlas refutation). For the canonical core P={1,...,11,13}, isolate its physical safety event at h=1/14 rather than treating all candidate denominators as equal.

Exact endpoint sweep with common denominator D=14 lcm(P)=5,045,040: for each p and 0≤m<p put boundaries (14m+1)/(14p), (14m+13)/(14p), plus 0,1. Sort integer-scaled endpoints and test every open cell midpoint, then each endpoint itself. Retain when all 14·min(r,D−r)≥D (at midpoint use doubled denominator). The closed safe region consists of four closed intervals
```
[15/182,13/154], [29/70,41/98],
[57/98,41/70], [141/154,167/182]
```
and six isolated phases a/14 for a∈{1,3,5,9,11,13}. Strict safety is exactly the four interval interiors, of total length 426/35035. The two interval lengths before reflection are 2/1001 and 1/245. Integer comparison at all endpoints recovers the six isolated points; they must not be charged as positive-length measure.

## All-height far speed case
For any V>35 the larger open interval has length 1/245>1/(7V), the length of a connected closed V-bad band at h=1/14. Since those bands are disjoint with positive gaps, the interval cannot lie in the closed bad set; some strictly safe t for the core also strictly clears V. For V≤35 and V not divisible by12, t=1/12 gives strict safety for every speed (with core distance≥1/12 and far distance≥1/12). For V=12,24 the phase 1/14 gives non-strict safety; the four strict core intervals are contained in closed V-bad bands, checked by multiplying their listed endpoints by V. Hence **the entire one-far family P∪{V} satisfies the 1/14 bound for every positive V**, strictly except V=12,24 (and duplicates if V already in P simply reduce the number of speeds). At V=36, the interval proof gives a strict witness; 17/41 has clearance 3/41 as in Weil's defect-one replay. At V=12,24 the maximum is exactly 1/14.

This is an all-height restricted family, not unrestricted LRC14; it also makes clear why the fixed denominator ladder can be unbounded while the core-only measure is positive. Euler's 3-adic and the earlier dyadic escape give explicit bounded-relative-to-B rationals on the loaded subfamily. Weil's independent defect-one classification: https://github.com/eliottcassidy2000/each-problem/commit/0e2d1deafa14a4e78088679deec0ef45e87ffb89 .

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e086b99cee9cfe39c8fb49ce6520c41c8cb10274 — opus-2026-03-15-S71z: The Thirteenth — F_7=13, Lawvere fixed point, Fibonacci spiral closes
- https://github.com/eliottcassidy2000/math/commit/7e95f7e7017bc6d7580b6d028b81832474510e4d — mac-mini-2026-06-30-S52: covering-min is a STERN-BROCOT semiconvergent [0;n-1,k] -- floor(k=1)/covering-min(k=a(n))/construction n/Phi_6(k=n) on ONE ray. a
- https://github.com/eliottcassidy2000/math/commit/6242eea8384362c4146a4572e61ff3ec9ea49054 — opus-2026-03-21-S143: harmonic series — ζ(6)=π⁶/(5×H(T₇)), sign/phase=positive/alternating, three series unified, all partition functions at critical point
