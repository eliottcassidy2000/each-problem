# Transfer 1750 — all-height single replacement of the n18 initial AP is strictly loose

Source https://github.com/eliottcassidy2000/math/commit/ec31a6642befa36c7f1458abe49d578e70e27292 (S520 n18 observer-source gate audit). Status: exact all-height proof for the literal one-outsider family, including all gate multiples, with a finite rational certificate for small outsiders. Not the arbitrary n18 problem.

For each i=1,...,17, take V_i={1,...,17}\{i}. Consider adding any integer v≥18. Then the repaired system has a positive-length interval where all speeds have distance strictly greater than 1/18; in particular none is a tight n18 system. The archived gate-only scan is replaced by an exact all-height proof.

Let L_i be the maximum width of a positive safe component for V_i at threshold1/18. Finite exact endpoint enumeration gives the following values ordered by i:
1/36, 5/408, 7/864, 13/2160, 1/180, 11/2808, 1/252, 1/352, 3/340, 8/891, 1/135, 2/357, 1/144, 2/405, 1/264, 1/351, 1/288.
A single outsider v has open bad components of width exactly 2/(18v), on the circle. If L_i>2/(18v), it cannot contain the entire open body interval in one connected bad component or even its closure, because these closures are separated by positive safe arcs. Hence there is a positive open subinterval where the outsider and body are all strictly safe. (Inside each body safe component, only finitely many isolated exact contacts can lack strictness, so remove them.) Thus only v≤floor(2/(18L_i)) need checking.

The caps in removal order 1..17 are
4,9,13,18,20,28,28,39,12,12,15,19,16,22,29,39,32.
This is only 104 residual outsiders in [18,cap_i]. Every one has a positive-length safe interval by exact rational comparison. No exception. The gate-only family v=18k requires just 12 tests, already contained in those 104. This resolves the all-height one-replacement row, including removing a nonunit or preserving all unit residue slots, not merely the easy no-gate witness.

Exact replay procedure (integer arithmetic):
For each speed v, list endpoints (18k+j)/(18v), k=0,...,v−1, j∈{1,17}; add 0,1. Reduce fractions and sort by cross products. For consecutive endpoints a/b,c/d use mediant (a+c)/(b+d). Check 18 min((v(a+c) mod (b+d)),(b+d)−same)≥b+d for every speed. Merge accepted open consecutive intervals, compute maximum width L_i for the body. For each residual v≥18 up to its cap, repeat including outsider and require at least one accepted interval. All arithmetic in the executed checks was integer exact (cross products safely below 2^53). A positive accepted interval has strictly safe points because each equality occurs only at finitely many times. This uses an actual length tariff, not merely unit-source survival.

The minimum body width is 1/352 at i=8 (i=16 nearly tied 1/351), matching the n18 hard core. The finite ceiling v=39 for those two is unrelated to any unrestricted height bound. Two or more outsiders can combine bad components; their joint cover is a new problem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e — opus-2026-03-12-S60b: session close — OCF independence crossover + Alon connection
- https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114 — opus-2026-03-13-S67h: session close — κ_trop = Cl₂(π/3)/(π·logφ), Q_k exact spectrum, 10 new hypotheses
- https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e — opus-2026-07-05-S76: HYP-4099 LRCWindowMargin13.lean SORRY-FREE kernel-pure (13-band one-window peel; rigidity consumer beta=1/12 threshold 144 = 12B meshing with the k<=11 CRT sweep; hdich window leg done) + registered + logs; corpus green 8655
