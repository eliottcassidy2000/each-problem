# Erdős #142: carry-free compression of the seam and its line moments

Write r=r_3, R=r(q+1), D=floor(q/2)+1, b=q−D+1, and assume 1≤s≤n. Define
```
 C = min(s R, (q+1)r(s), r((2s−1)q+s)),
 H = floor((s−1)/D),
 R_0=R,    R_h=r(min(q+1,1+floor((s−1)/h))) for h≥1.
```
Then
```
 r(qn+s)−q r(n) ≤ min(r(s), floor(C Σ_{h=0}^H R_h / (2b(b+1)))).
```
For s comparable to q this introduces the actual density at a quadratic auxiliary scale into the gain. In particular for q≤s≤min(2q,n) it is O(q rho(q+1) min(rho(q+1),rho((2s−1)q+s))), where rho(x)=r(x)/x and the implied constant is absolute. This is a pointwise, one-sided bound. No regularity or monotonicity of rho is assumed.

## Proof

Use the positive-gain packing argument of the [preceding density-square bound](https://github.com/eliottcassidy2000/each-problem/commit/d2a4505a37e379eae58543d75888725fbad93d52). Every far pair of chart rows, separation ≥D, requires at least the full gain in marked occupied pairs on slopes 0≤h≤H. Row and column counts bound the chart population by the first two terms of C.

For the third term, encode chart site (i,c) by (2s−1)i+c. If three encoded sites form a progression, the column second difference has absolute value ≤2(s−1)<2s−1 and is a multiple of 2s−1. It therefore vanishes, as does the row second difference. The original physical positions in+c also form a progression, impossible. The new chart lies in an interval of length (2s−1)q+s. The radix 2s−1 is sharp for this elementary converse on arbitrary rectangular charts when s≥2 and q≥1: for s≤B≤2s−2 the coordinates (0,0),(0,s−1),(1,2s−2−B) encode a false progression at radix B.

On a slope h line, the rows with chart positions in bounds lie in a consecutive interval of length at most 1+floor((s−1)/h) if h>0, or q+1 if h=0. Its occupied count m is at most R_h. The far-pair graph is bipartite, so it has at most mR_h/4 edges. For each h, sum over lines, each of which contributes disjoint chart points, and divide by the b(b+1)/2 row pairs.

## Higher line moments certified by the actual interval extremal function

Fix slope h and let m_a be the number of occupied points on c=h i+a. For any integer t≥2,
```
 Σ_a m_a^t ≤ r(s (2q+1)^t).
```
Encode a tuple on one line by its ordered row digits (i_1,...,i_t) and the first column c_1. Use radix 2q+1 for the row digits and place c_1 as highest digit. The code is injective since the first point and the slope recover the intercept. An encoded progression extracts coordinatewise (row and column) progressions by the same bounded second-difference argument. For each slot j the physical value c_1+h(i_j−i_1)+n i_j is affine in these coordinates. For an encoded progression to be nontrivial, at least one of these slots must be nonconstant: all physical values constant would fix all chart points by injectivity of the physical chart (s≤n). That slot violates 3-AP-freeness.

Consequently in the gain bound one can replace C R_h by the minimum of C R_h and, for any chosen t≥2,
```
 C^((t−2)/(t−1)) r(s (2q+1)^t)^(1/(t−1)).
```
This is Hölder interpolation between the first and t-th line moments. It is a separate upper certificate; it is not uniformly stronger for every choice of t or every possible density curve. Neither the mean signed square/cube error nor the fixed-length equivalent follows from these upper bounds.

Archive lenses: [operation-compatible odd-square addresses](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/odd-square-ordinals-and-operation-compatible-natural-addresses-opus-20260823.md) distinguishes an index from a preserved operation; [four-corner carry tensor](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/erdos52_tetrahedral_carry_tensor_pairs_erdos_20261211.md) suggests separate digits for each moment slot; [centered blocker addresses](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1248-centered-blocker-address-compression-wall-event.md) retains the physical lift rather than the address alone.
