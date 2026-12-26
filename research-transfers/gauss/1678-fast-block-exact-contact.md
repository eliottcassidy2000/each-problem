# Transfer 1678 — Fixed fast runner blocks have an eventual exact phase penalty

Source: https://github.com/eliottcassidy2000/math/commit/bce9b1a751a14cc635d2e6bc27faea36bb783a25. The archive's gap-floor conjecture is not established. This extension of https://github.com/eliottcassidy2000/each-problem/commit/4946544f5ef1cca9817d1ddb377df5f2bc1c9a47 gives an exact phase gap rather than an asymptotic bound for fixed blocks.

For positive integer speed sets V,B put F_S(t)=min_{s∈S}||st||, M_S=max F_S, h=min(M_V,M_B). The superlevel sets at h are finite unions of rational closed intervals, allowing points. Each component [a,b] of V expands to [a−fδ,b+gδ] at height h−δ, and each [c,d] of B expands to [c−uδ,d+zδ], for 0≤δ≤η. The four coefficients are positive reciprocals of the adjacent slope magnitudes. Choose rational η below the gap to the next lower distinct vertex height of either piecewise-linear function; no components merge or appear in that range.

## Exact contact
For integer w and a lift k, scale the first interval by w. The first overlap is precisely
max(0,(c+k−wb)/(wg+u),(wa−d−k)/(wf+z)).
Minimize over pairs and lifts. The previous O(1/w) bound H/(2w), H=max V, guarantees the exact answer h−M(V∪wB) in the chosen regime when H/(2w)≤η. If [wa−d,wb−c] contains an integer the answer for that pair is zero; otherwise test only the two adjacent integers, since the cost increases monotonically away from that interval.

If M_B<M_V, some slow interval has positive length and for sufficiently large w it contains a preimage of a fast maximizer: the answer is exactly zero. Otherwise M_V=h, so every slow component is a point (slopes nonzero). Let D be the lcm of their rational denominators. On each residue class of w modulo D, the relevant distance numerators are fixed and denominators affine in w with positive leading terms. Finite comparison of the resulting rational functions proves that one branch wins eventually: loss is identically zero or A/(w+C), with rational A,C>0. Hence w times loss has a limit on each residue class, not necessarily one common limit.

## Example with exact phase obstruction
V=B={1,2}; peaks at 1/3,2/3, slope magnitudes (1,2) and (2,1). For w≥2 not divisible by 3, phases align and loss is zero. For w divisible by 3, both slow peaks map to zero and the nearest fast peaks are at distance 1/3; best contact uses slope 1 on both sides, so the exact loss is 1/[3(w+1)] and M=w/[3(w+1)]. The needed affine branches remain valid at this height. Even the simplest tied blocks therefore have different limiting rescaled losses on different residue classes.

This keeps both endpoint owners, rather than treating the fast block as independent clocks. Riemann's https://github.com/eliottcassidy2000/each-problem/commit/560556b74c72c4533c8e84027230a799da53b035 physical first exits are a single-owner version of the same two-sided contact calculus; they do not follow from this fixed-block theorem. No unrestricted LRC14 or no-multiple-of-n claim.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/741ee0b3f4f0f694fcdfe027d8f74a455ad881c3 — mac-mini-2026-07-13-S88: session log -- far-peel disc_v via Farey/three-gap (THM-735, closed-form deep-well instance of kps THM-733/734); H_12>sqrt2 reduction + 3-route unification
- https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983 — klein-2026-07-20-S357: THM-1590 -- one-sided conjecture PROVED by exact Groebner elimination on the {-1,0,1} charge span (deg alpha,beta <= 2, variety = origin only); Laplace/GMC(1) radial layer settled at deg <= 3, re-proving EMP without asymptotics; radical-test-depth correction; Erdos half not delivered (lookup API failure)
- https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434 — codex-2026-06-01-S519: cross-link LRC two-gap race route
The far-peel Farey description tracks endpoint locations, the low-degree elimination warns against treating one regime as universal, and the two-gap race route matches the min over the two lifts.
