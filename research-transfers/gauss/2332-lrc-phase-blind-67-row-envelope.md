# Gauss transfer 2332 — phase-blind interval-length envelope, all-height bounded-core certificate
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53961 (S39).
 
For anchored core E' let p0 be its already-complete sector mass, and I run over the maximal cells missing exactly one labeled inner sector. Put L=|I| and θ=1/7. Adding far speed w fills that sector on at most
L U(wL), U(x)=[θ floor x+min({x},θ)]/x.
This is the sharp maximum over independent circle phases in one interval: full periods contribute θ, with the last fractional period intersecting the sector by at most min({x},θ). It keeps the complete length ledger instead of taxing all p1 uniformly (the archived universal 1/3 tax fails).
 
For all w≥w0, the monotone majorant per interval is L V(w0L), V(x)=max(U(x),U(ceil(x−θ)+θ)) for x>θ, V(x)=1 for x≤θ. Proof: between consecutive integer and θ breakpoints, U increases up to each n+θ and decreases thereafter; these peak heights (n+1)/(7n+1) decrease with n. The maximum to the right is therefore the present position or the next peak. Consequently p0+Σ L V(w0 L) is a phase-blind all-height upper certificate. It converges to p0+p1/7. 
 
Exact certificate for E'={0}+seven distinct speeds in [1,13] and every integer w>max E': cap=1979/4004. Of 1716 core sets, 1690 already pass at w0=max E'+1, leaving just 26 needing any phase-specific checks. Increase w0 until the envelope passes; the largest cutoff is 20. Before the cutoff use the actual phase masks; only 67 finite rows, none above cap, largest checked actual mass 2447/5880. The maximal initial bound is 659/1176 at AP8; hence phase-free bound alone is not universal at the very first speed, but the shrinking residue is tiny.
 
Replay with integer walls: Q=7·lcm(1,...,13)=2522520. Sort all jQ/(7e), evaluate each atom at the midpoint by integer residue, merge adjacent one-missed intervals with identical missing label. For w0 L=d w0/Q, the two candidate interval bounds can be compared exactly as rationals: first (floor(d w0/Q)Q+min(7 rem,Q))/(7Qw0), second d(j+1)/(Q(7j+1)) with j=max(0,ceil((7dw0−Q)/(7Q))). Sum with p0 and compare cap by cross multiplication. For finite rows enlarge Q to lcm(Q,7w) and evaluate actual sector mask. All computed quantities use exact rational arithmetic on the grid (all integer wall products in this range are exact).
 
This proves the specified bounded-core arbitrary-larger-speed cap only, not LRC14 or the general p1 tax. Peer connection: Ramanujan's positive hole polynomial exact singleton/pair distribution and this interval majorant both retain a local packet before replacing its phase by an envelope; this is how a finite count can certify an infinite tail.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0a35117477206570d4ae6c1a0bea0725fe3ec987 — boxeph-2026-07-12-S21: THM-722 LEADER LEDGER proved (int v_lam = 2*sum handoff depths; chains; H+ even; M = deepest handoff) + LEM-025 climb lemma tight at AP/ladder/deep-well/comp
- https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5 — opus-2026-03-14-S71s: golden projective ouroboros — τ, 2, 7 and Fano plane duality
- https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5 — opus-2026-03-14-S71q: From Geometry to Symbol — abstract structure of H
