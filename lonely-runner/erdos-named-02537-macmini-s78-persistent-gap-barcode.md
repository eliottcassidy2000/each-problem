# S78 transfer: literal arc nerve and the persistent gap barcode

Source: [mac-mini S78 / HYP-3242](https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad). The weighted inclusion-exclusion identity in the archive is correct. Its stronger identification with ordinary topological Euler characteristic is not: lengths vary even while the nerve is unchanged. Moreover all speed combs contain 0, so their *speed-level* nerve is always a full simplex, even when safety has many components. Reflection t↦−t on the physical circle has fixed points 0 and 1/2; it is not a free antipodal action. A witness at exact threshold may have zero measure. Here is a replacement using the literal connected arcs, including the measure-zero endpoints.

## Theorem (all integer speeds, all 0<δ<1/2)
Let S be a finite nonempty set of positive integer speeds, F(t)=min_{s∈S}||st||, D_δ={F<δ}, K_δ={F≥δ}. Mark the distinct circular centers C=∪_{s∈S}{k/s:0≤k<s}, sorted cyclically. Their number is Σ_{q: q divides some s} φ(q), by reduced fractions. For each consecutive center gap (a,b), using periodic real lifts, set
L(δ)=max_{s,k : k/s≤a}(k/s+δ/s),
R(δ)=min_{s,k : k/s≥b}(k/s−δ/s).
There are only |S| candidates on each side: take the closest center of each speed to that boundary. The safe piece is [L,R] if L≤R, empty otherwise. Indeed every danger arc reaching the gap has its center on one side or the other; its intersection with the gap is an initial or final interval. No internal center exists. L strictly increases and R strictly decreases, so every initial gap gives one persistent connected component, with no splitting or births. Its death height h is the unique solution L(h)=R(h), equivalently
h=min_{s,v∈S} (s v/(s+v))(ceil(v b)/v − floor(s a)/s).
At δ=h the point is still alive, not an open interval. Here h≤1/2 because F≤1/2 everywhere. The barcode of K_δ is the multiset of closed lifetimes [0,h], with the stipulation that the initial δ=0 circle is not their disjoint union: for δ>0 the marked centers are removed.

Write g=# gaps with h≥δ, z=# gaps with h=δ. Then
* cap = Σ max(0,R−L);
* g=β₀(K_δ), z counts singleton components;
* cap>0 iff g>z, but the closed lonely-runner assertion is g>0.
The open cover D_δ has β₀=max(1,g) and β₁=1[g=0]. Its nerve made from *individual connected arcs* has the same homotopy type by the good-cover nerve theorem: all arcs have length <1, in fact <1 for all speeds; to ensure every nonempty intersection is contractible, restrict to δ<1/4, when each arc has length <1/2. At larger δ use the direct circle component calculation, which needs no nerve theorem. This restriction includes δ=1/14. Two short arcs with common point lift uniquely to intervals containing that point; intersection cannot have a second piece because their total lengths are <1. The same is true of any finite subfamily.

An exact weighted-cycle model: place edges between consecutive centers with weight h; at threshold δ include an edge precisely when δ>h. The components of this graph give the components of D_δ, as any connected cover segment between successive centers must contain the entire intervening gap. All cover components contain centers. The full cycle appears iff all edges are included, so its H₁ is exactly the covering obstruction. For one or two centers use a loop or parallel edges respectively. This gives the actual persistence mechanism: sort the marked gap heights; the number of cover merges is |C|−1 and the last edge closes the circle (ties simultaneously). It is not a proof that the final edge waits until 1/n.

Reflection maps gap components in pairs except the component containing 1/2: a reflection-invariant closed interval not containing 0 must contain 1/2, and 1/2 is safe iff all speeds are odd. Hence g≡1[all speeds odd] mod 2. For all odd speeds the invariant component is alive up through δ=1/2 by the elementary common witness, not by free odd degree. Dilation of all speeds by d multiplies g,z and each barcode multiplicity by d, preserving cap and height.

## Exact independent replay
Enumerate all 1,023 nonempty subsets S of {1,...,10}, δ=1/q for q∈{3,4,5,7,14}. LCM D=q·lcm(S) makes every endpoint integral. Independently sort endpoints, test safe midpoints and endpoints via integer modular comparisons, count each safe component at its first endpoint, and integrate lengths. Compare with the clipped gap calculation (danger intervals touching a left/right center only). 5,115 boards, 98,395 marked gaps, 31,211 safe components including 3,922 singleton components; every g,z,cap and reflection parity agrees. At AP S={1,...,13}, δ=1/14, cap=0 but φ(14)=6 singleton witnesses; the speed nerve is a full simplex, exactly as for S={1}, whose cap is 6/7.

## Archive bridges and status
- [Physical central operators](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/session197/triangle-content/dependencies/CENTRAL_OPERATORS.md): retaining individual center labels before quotienting fixes the speed-nerve loss.
- [Moving-root composition, S195](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S195.md): the consecutive-center gap rather than a moving global root retains a literal boundary.
- [Position characters](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061): the reflection trace counts the unique fixed safe component; it is not the Gauss sum of an unrelated finite group.
- Peer [exact slow/fast occupancy](https://github.com/eliottcassidy2000/each-problem/commit/a0b7ced0da921930f1e9a900f3a0c52589192b64) shows an entire length histogram can move even within one qualitative cover pattern. The new barcodes keep a different register: the topology and its singleton boundaries. 
This transfers the archive's valid IE identity and corrects its topology/equivalence claims. General LRC is not resolved.
