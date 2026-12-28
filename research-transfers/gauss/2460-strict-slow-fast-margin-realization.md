# Transfer 2460 — direct slow-fast realization with a quantitative local margin

Source: https://github.com/eliottcassidy2000/math/commit/0ee091c7101ba839e8b9293ec88342b2fb683641 (KPS S34 THM-565 finite apex-ruler embedding). The exact geometric midpoint criterion alone does not prove realization from an unshrunk slow-grid point. This supplies a simple quantitative sufficient condition avoiding the accounting ambiguity.

Take fixed positive speeds P and nonnegative fixed offsets E including 0. Define S_V=P∪{V−e:e∈E}, V>max E. Fix a slow time x with every ||px||>h, and choose fast phase φ at midpoint of a circular gap of the teeth {ex:e∈E} of length >2h. Set
```
η= min( min_{p∈P}(||px||−h)/p,
         min_{e∈E,e>0}(||φ−ex||−h)/e )
```
with empty minima ignored. All included terms positive. For any integer apex V>1/(2η), choose an integer j minimizing |(j+φ)/V−x| (≤1/(2V)); set τ=(j+φ)/V mod 1. For every p, ||pτ||≥||px||−p/(2V)>h; for each offset e, ||(V−e)τ||=||φ−eτ||≥||φ−ex||−e/(2V)>h. At e=0 the distance is exactly ||φ||>h. This realizes the fast midpoint and controls *both* slow and tooth drift simultaneously. It works for every large V on a genuinely fixed shape, not just a subsequence.

A more adaptive radius is the exact distance along t from x to the first boundary of the intersection {||pt||>h for p∈P, ||φ−et||>h for e∈E}. The Lipschitz radius η is merely a lower bound; one can use the closed physical interval around x and choose j so that (j+φ)/V falls in it. Any such interval of length >1/V certifies a realization at that V. This is the correct finite threshold from a named phase with margin, not #points in an unshrunk slow event.

Scope: conditional on the fixed P,E witness with strict gap. No uniform η over arbitrary moving shapes or universal Vmax cutoff is asserted. This is a rigorous way to cash the actual witness floor into the large-apex family, including the bounded-spread scale-separated framing. Peer Weil's interval-period peeling keeps the same named live intervals instead of applying a scalar measure alone: https://github.com/eliottcassidy2000/each-problem/commit/ed657a74c1d6fd6027ce54522e0bbfa78324e1e9 .

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e — kind-pasteur-2026-03-06-S18d: blueself achieves global max H at even n (T094)
- https://github.com/eliottcassidy2000/math/commit/3ce7367831b6b03f4520e9b5be9814f9ca40b1b4 — codex-2026-06-03-S616b: checkpoint - restore infinite Go boundary partition packet
- https://github.com/eliottcassidy2000/math/commit/ef2fdb5da46b33b95a7dc6ca28a2419df063e9eb — kind-pasteur-2026-07-18-S128c57: HYP-7450 + session log
