# Transfer 2282 — Fixed-cluster certificate from a single residue gap

Source: https://github.com/eliottcassidy2000/math/commit/172ce5925293f3841a5a59d75c4b9203fe9bb316 (fixed-small-part cluster closure, renumbered THM-529). The archived joint-safe length is generally a union of arcs, not just the largest one; we use a specific marked open gap, so that ambiguity is avoided.

## Theorem
At threshold a=1/N, N≥3, let P be a finite set of positive slow speeds, E a finite set of integer offsets (may include zero), new speeds V+e positive. Suppose q<N, P has no multiple of q, and for some unit u mod q the circular residue set {ue mod q:e∈E} has largest cyclic gap g/q>2/N (for a singleton the circular gap is 1). Then all sufficiently large integer V admit a strict-safe time, with an explicit cutoff.

Proof: at t0=u/q all slow distances ≥1/q. The offset phases at this time leave an interval of length g/q devoid of offset points. Choose a fast phase φ0 so that −φ0 is its midpoint: all distances ||φ0+et0||≥g/(2q). Put
 δ_s=1/q−1/N>0, δ_f=g/(2q)−1/N>0,
 h=min(δ_s/(2 max P), δ_f/(2 max|E|)).
Omit the relevant bound for empty P or zero offsets. On the entire real interval [t0−h,t0+h], slow speeds remain strictly safe, and all fast offset phases with φ fixed at φ0 also stay strictly safe (the margin loses at most half by Lipschitz). If 2hV≥1, the map t↦Vt mod1 traverses a whole circle in that interval, hence some t=(j+φ0)/V lies in it. That literal rational time is a strict witness. No averaging or assumed equidistribution needed.

For N=14, at most six distinct offset residues modulo q guarantee g/q≥1/6>1/7, whatever u. At most seven distinct residues suffice whenever 7∤q, since 7 gaps sum to q and a largest gap must have integer size ≥ceil(q/7)>q/7. In particular if some q≤6 is missing from the fixed slow part, arbitrarily many offsets are covered at any such modulus. If q=7, six residues suffice; if seven distinct fill all, this test has no strict margin. A useful refinement is to maximize the integer gap over u (the unit rotates multiplicatively, not just by a common circle phase). This only requires a finite residue bank and gives explicit V from physical maxima. q=N cannot use this strict-slow argument without more information. The construction is sufficient, not necessary, and no statement about arbitrary comparable-speed configurations follows.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/419d629d987d26f9e32419861d061a9f67ab3e06 — kind-pasteur-2026-03-15-S116f5: 3+4=7 — every odd number is the sum of its Cayley coordinates
- https://github.com/eliottcassidy2000/math/commit/4b0a2cc1ca95fb7624a3a25ff74d8d33423fdd37 — kind-pasteur-2026-03-20-S10: session close — honest assessment complete
- https://github.com/eliottcassidy2000/math/commit/c616cec5de1b22d0c3dcbbfdae4dc9c99485cfbf — mac-mini-2026-06-29-S15: HYP-3548 -- the disproof structure of LRC(14): TWO razor-thin lines (gap 7/89 +10% vs unbounded measure floor R'); reorganized proof targets; honest placem
The Cayley coordinate reduces an integer gap to a rational name; the tower-crossing audit separates analogies from invariants; the two razor-thin LRC lines distinguish pointwise margin from measure. This residue-gap criterion is an exact fixed-cluster alternative to the positive measure route.
