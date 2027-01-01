# Transfer 2224: directed residue-group collars close every consecutive four-window exception

Actual [mac-mini S2b THM-528](https://github.com/eliottcassidy2000/math/blob/6bbb2afa8b866d0d5635bf6b0cdf6e2265bb6ab5/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md) read. Its four fixed rational windows at 0,1/2,1/3,2/3 are valid conservative certificates for the via-max gap threshold θ=2/7. But the later actual THM-530 refutes the broad anti-correlation conclusion for arbitrary offset shapes. Here directed residue-group drift improves the four windows enough to close all consecutive exceptions directly, with exact floor 1/84 and no gap enumeration. This is scoped to the consecutive bank application, not a revival of the false arbitrary-shape floor.

Let E⊂[0,D] be a finite integer offset bank, min E=0, D>0. For any t0 and signed displacement δ, an empty circular gap of length G at t0 retains an empty subarc of length at least G−D|δ| (if positive). Indeed for δ>=0 every point drifts clockwise by an amount between 0 and Dδ; trim only the clockwise-intrusion end of the former gap, not both ends. For δ<=0 trim the opposite end. The case D|δ|>=G is vacuous. Reversing t0 and t0+δ gives global D-Lipschitz gap maximum (source used a 2D loss at q=2,3). Constant D is sharp already for E={0,D} near 0.

## Asymmetric residue-group collar

At t0=a/q reduced, sort the occupied q-grid slots cyclically, and denote by A,B the actual offset groups at consecutive slots with clockwise gap g, allowing the wrap-around and, if only one slot, the same group at both ends. If |δ|<1/(qD), neighboring groups stay in cyclic order: their relative drifts differ by at most D|δ|<1/q. For δ>=0 their separating gap has length exactly
    g + δ(min B − max A);
for δ<=0, writing s=−δ>=0, it is
    g + s(min A − max B).
These are literal extreme drift rates among the coincident phases. The bounds are valid on the stated open collar and a conservative endpoint can be taken by closure for non-strict thresholds. For each direction and g>θ one gets a certified open radius min(1/(qD), (g−θ)/C) when the corresponding decrease coefficient C=max A−min B or max B−min A is positive; omit the second cutoff if C<=0. Maximize over the marked consecutive pairs. In using several rational centers, take the UNION of these intervals, not a naive sum if they overlap; intersect with the actual core safe set.

## Complete consecutive four-window check

For k=3,...,13, E={0,...,k−1}, P⊆{1,...,13}, |P|=13−k, θ=2/7, h=1/14, use only the four rational centers 0,1/2,1/3,2/3:

- Independent exact replay of the source's symmetric 2D-loss collars (and its sharper q=1 collar) reproduces precisely the four zero-intersection cases k=9,P={1,2,12,13}; k=9,P={1,4,12,13}; k=10,P={1,6,13}; k=11,P={1,6}.
- Merely replacing 2D by D eliminates the last three but leaves the first.
- The actual directed residue-group extrema eliminate **ALL four**. Across all 8,100 admissible (P,k) pairs, the certified lower bound on meas(G_P∩Good_E^{2/7}) is positive, minimum exactly **1/84** at k=9,P={1,2,3,12}, matching the historical full exact density minimum.

For the final old exception k=9,P={1,2,12,13}, the q=3 collar at t=1/3 has right radius 1/105 and left radius 1/84 (the q=3 group extrema differ in the two directions); the slow obstruction from 12 near 1/3 has radius 1/168. Therefore a nonzero certified interval survives, no full gap sweep needed. For q=2 at k=9 the two radii are both 3/98; for q=1 both are 5/56.

## Exact replay method
For each k and center, compute the residue groups by integers (d*a mod q). For each occupied gap read its two directed endpoint extrema, compute its rational radii, take the maximum over pairs. Use common denominator lcm(all center/radius denominators, 14*lcm(P)), merge the four circular collars, and intersect with the slow intervals [(14j+1)/(14p),(14j+13)/(14p)]. Repeat for the original symmetric radii, the simplified D radii, and the directed group formula. This yields 8,100 exact three-method comparisons; all endpoints and measures are rational. No sample-based claim of arbitrary-shape positivity. For a consecutive bank at large size, [transfer 2222's Farey formula](https://github.com/eliottcassidy2000/each-problem/commit/bb2831b71b6716dc7c884141ab2b6383531b92ba) independently exposes the same endpoint asymmetries.

Three archive lenses: [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The arbitrary-shape 2/7 floor nevertheless fails, and the preceding [low-grid classification](https://github.com/eliottcassidy2000/each-problem/commit/d9e807024244c7d982887b3b16d3895c8114a9d7) uses the correct global 1/7 threshold. Neither result proves unrestricted LRC.
