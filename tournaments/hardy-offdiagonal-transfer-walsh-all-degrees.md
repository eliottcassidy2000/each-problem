# Off-diagonal transfer Walsh amplitude at every degree

Source [THM-080](https://github.com/eliottcassidy2000/math/blob/8bc7f50f4e7ee650575a8066ca83067f6897a416/01-canon/theorems/THM-080-transfer-matrix-odd-walsh.md) explicitly leaves the all-degree amplitude open. Define M[a,b] as in the archive: split vertices other than a,b into disjoint L,R, with sign (−1)^|L|, and count pairs of Hamilton paths L ending at a and R starting at b. Use skew edge signs +1 if the smaller named endpoint beats the larger, so every unweighted directed edge factor is (1±sign)/2.

For a Walsh edge set S of degree d, the coefficient vanishes unless:
1. S is a linear forest; a and b lie in distinct components (allow singleton components), each of degree ≤1 in S.
2. Every component containing neither marked endpoint has even edge length.
3. B=n−d is even.

On this bank let L_a be the length of a's component, r the number of nontrivial unmarked components, and epsilon the traversal sign on S obtained by orienting a's component toward a and b's away from b, with arbitrary orientation of each unmarked component. Then
**M[a,b]_hat(S)=epsilon (−1)^L_a 2^r (B−2)! / 2^(n−2).**

Proof: each selected path component is contiguous inside one of the two lists, cannot cross the separating cut, and a,b must be endpoints of their respective components. Reversing an unmarked odd-length component cancels its sign without changing the split size. All even components have orientation-independent traversal sign and odd cardinality. Contract to B blocks; the two marked blocks have forced orientation and position. For j of the B−2 unmarked blocks assigned to the left, orders have multiplicity binom(B−2,j)j!(B−2−j)! = (B−2)!, independent of j. Their split sign is (−1)^(L_a+j). The alternating sum over j=0,..,B−2 is 1 precisely when B even, 0 otherwise. Each unmarked nontrivial block supplies two orientations, and both lists together use n−2 edge factors. This proves necessity and sufficiency including n=2.

Consequences: for odd n only odd Walsh degrees survive, while for even n only even degrees survive (the archived statement has implicit odd n). Swapping a,b reverses the marked path orientations; their total length has parity d, since other components are even. Its sign change cancels the change in the split sign (−1)^(L_b−L_a). Thus M[a,b]=M[b,a] coefficientwise. Same proof for uniform c-tournament weights: replace 2^(−n+2) by the corresponding common symmetric factor on each unselected edge and the skew scaling on selected ones. This recovers [THM-030](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/01-canon/theorems/THM-030-transfer-matrix-symmetry.md) for all common r; not relying on a recurrence.

At degree one and odd n, the only valid selected edges meet exactly one endpoint, and amplitude is (n−3)!/2^(n−2), giving 1/4 at n=5. At n=7 amplitude is 3/4. For even n degree zero gives (n−2)!/2^(n−2). This generalizes the exact archive case. Parity alone distinguishes labeled converse signs, not necessarily self-converse isomorphism classes; cancellation of every odd coordinate is not a classification of chirality.

The [diagonal multi-mark formula](https://github.com/eliottcassidy2000/each-problem/commit/348ba397b44ff706ce7faaf7e0aa0a7016a6c0c2) uses a rank alternation on all blocks; here a literal separating cut produces the single alternating sum.

Replay: 33866 exact unnormalized Walsh coefficient comparisons, all masks at n=2..6 for named pair (0,1), by split permutation expansion; zero discrepancies.
