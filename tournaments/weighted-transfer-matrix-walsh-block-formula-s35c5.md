# Weighted endpoint transfer: exact Walsh block formula and the -1 seam

Transfer of [S35c5](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416). The archive later resolved the unweighted THM-080; here is the whole polynomial deformation in the subset sign parameter.

For distinct a,b let U be the other n-2 vertices. Define M_t[a,b]=sum_{J subset U} t^|J| E_a(J+{a}) B_b((U-J)+{b}), where E_a counts directed Hamilton paths ending at a and B_b counts those beginning at b. Thus M_-1 is the archived transfer. Each term expands in edge signs with common denominator 2^(n-2).

Fix a Walsh support S. For a nonzero contribution it must be a disjoint union of paths. Treat all vertices outside the support as singleton blocks. The blocks A,B containing a,b must be distinct, with a,b endpoints of their respective blocks. Orient A to end at a and B to begin at b. Every other nontrivial path must have even edge length, otherwise reversing it cancels the coefficient for every t (it stays on the same side). Fix one traversal of each such even path. Let u=|A|,v=|B|, d=|S|, F=n-d-2 be the number of other blocks, r the number of their nontrivial paths, and l_i their sizes (all odd). Let epsilon be the product of the required edge-sign orientation factors for the forced and chosen traversals. Then
```
hat M_t[S] = epsilon 2^(r-(n-2)) t^(u-1)
            sum_{K subset [F]} |K|!(F-|K|)! t^(sum_{i in K} l_i).
```
Proof: every required path lies contiguous on one side. Assign the free blocks in K to the a side; order them before A and the rest after B, independently, with the displayed factorials. Each free nontrivial path has two equivalent orientations. The |J| exponent is exactly u-1 plus the assigned block sizes. All permutations are thus accounted for uniquely. If endpoints are on the same block or in its interior, the corresponding pair of required disjoint paths cannot contain S.

At t=-1, since every l_i odd, the sum is F! sum_{k=0}^F (-1)^k, equal to F! for F even and zero for F odd. For odd n this is exactly the odd Walsh sector of THM-080; the actual sign includes the factor (-1)^(u-1) and forced endpoint orientations. For even n the surviving parity is even, so the archive's odd-sector statement should be read at odd n.

**New derivative seam.** When F odd the zero at -1 is simple, since the derivative of the subset sum there is
```
((F+1)/2)(F-1)! sum_i l_i.
```
Indeed for each named i the sum over K containing i with signs is (F-1)! sum_{k=1}^F (-1)^(k-1) k = (F-1)!(F+1)/2. The total sizes sum to n-u-v. The outer t^(u-1) factor is nonzero at -1; thus all structurally legal supports missing only by parity cancellation become present in the first derivative. This distinguishes structural zero from a parameter-selected cancellation, extending the S35c5 proposed even/odd super-object. It does not recover forbidden support types or prove a Hamilton extremum.
