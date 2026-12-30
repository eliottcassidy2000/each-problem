# Rank two: four non-tree cycles are sharp for any two DVR depths

The peer's sharp two-depth bound for (p,p^2) and rank-two shallow-field case, our [two-component lower example](https://github.com/eliottcassidy2000/each-problem/commit/96a58a0ec8b4273642f4c4827a8ff78c3a9e99f8), and the [general depth bound](https://github.com/eliottcassidy2000/each-problem/commit/8c4d85c4bee1c217eaaaf2eb0d0777062d1ec2e1) leave the arbitrary shallow precision h>1 problem. Here it closes in rank two.

**Theorem.** For a rank-two affine unit-matrix gain board over a DVR at any two positive depths h<H, every inconsistent instance has a certificate retaining the maximum-depth spanning forest and at most four original non-tree cycles. Four is sharp over odd residue characteristic, even when both depth values are specified. This counts original non-tree edges, not tree paths.

## Reduce to two-coordinate cosets at the shallow depth
As usual, the maximum-depth tree transport reduces each deep component to scalar root rows over R_H=O/pi^H. If any deep component is inconsistent, three rows suffice. Otherwise project its feasible affine coset down to R_h and express all component residues in one shared shallow coordinate z via the shallow tree. All edges at h are literal affine scalar constraints there.

For a feasible deep component distinguish:
- Ordinary rows: each original root scalar has coefficient content pi^e and effective depth H-e<=h. If all rows are ordinary, its full shallow projection is just those original shallow equations, no hidden constraint.
- Deep component with a stronger row: choose an original scalar row of *minimum coefficient valuation* e, so H-e>h. This row has nonzero class in M/pi M for the generated row module M (all rows have coefficients in pi^e, whereas pi M has coefficients in pi^(e+1)). The component is consistent, so divide the row and target by pi^e. Its projection is a primitive affine equation at full depth h, called its primary line. By Nakayama this same named original row can be extended by at most one other original scalar row to generators of M. Keeping these <=2 original cycles preserves the full deep root coset and its shallow projection. In particular the primary line is supplied by one literal cycle. It is not an arbitrary linear combination that costs two.

If all components are ordinary, the shallow two-coordinate module gives at most three rows. Otherwise include every stronger component's primary line among the direct shallow equations. Ordinary rows and actual shallow non-tree rows are direct too. If the direct system is inconsistent, three cycles suffice. Assume it is consistent.

## Case A: two transverse primary lines
Suppose two chosen primary rows have independent coefficient vectors modulo pi. Their two direct equations determine a unique shallow root z over R_h by a unit determinant. Since the direct system is consistent, z meets all direct rows. Inconsistency must then come from the full projected coset of at least one stronger component, which costs at most two cycles to reconstruct. Keep the two literal primary cycles and that component's at most two cycles. These at most four cycles already contradict. If either primary came from the failing component the bound improves.

## Case B: all primary directions parallel modulo pi
Choose coordinates (x,y) after an invertible shallow change such that the x coefficient in every primary row is a unit (this uses the common nonzero residue direction). Each stronger component i has primary equation x=f_i(y), with f_i affine over R_h. Its feasible full projected coset is contained in that primary line; substituting gives an affine coset Y_i of a submodule of R_h in the *same global y coordinate*. Therefore each Y_i is a single possibly trivial scalar congruence with some depth <=h. It can be enforced by retaining that child's at most two original cycles, including the primary. This is a projection of an affine coset, so no nonlinearity or hidden dependence on a choice of high digits is introduced.

Choose any one primary i0 and restrict the system to x=f_i0(y). Every direct shallow equation becomes one affine congruence on y (possibly trivial). The full projected constraints of the stronger components now add exactly y in Y_i; their primary equations were already included among the direct rows. Affine cosets in the scalar module R_h are nested when compatible. Consequently any infeasible collection has either one empty member or two disjoint members.

The direct subsystem was assumed consistent, and each Y_i is nonempty. Therefore a failing pair includes at least one Y_i.
- If two members Y_i and Y_j are disjoint, their full projected cosets already cannot meet, regardless of x. Keeping their two pairs of original cycles gives <=4 without needing i0.
- If Y_i is incompatible with one direct scalar congruence after substitution, keep i0's primary cycle, the <=2 cycles preserving component i, and that one original direct cycle (the latter may be another component's primary). Again <=4. These imply the precise incompatible constraints on y, even when there are extra original tree-edge conditions on the board.

This closes both cases. Rank two is crucial: two transverse primitive rows pin the entire shallow root, and in the parallel case the remaining coordinate is scalar with nested cosets.

## Sharpness at arbitrary h<H
At two deep roots with coordinates (x,y), impose x=0 mod pi^H and x+pi^(H-h)y=pi^(H-1)b mod pi^H, b=0 or 1 on the respective roots. A shallow identity bridge modulo pi^h forces identical root residues. The full constraints imply y=0 versus pi^(h-1) mod pi^h. Deleting either final sum row frees y. Deleting one x-pin frees x by pi^(H-1), which preserves mod pi^h since H-1>=h. Choose the shared y to satisfy the intact component then adjust that high x digit. The inverse signs exhibit the two alternatives. At odd p realize every row a as an actual unit gain I+e_1 a^T (determinant 2 here) on a separate attached triangle with identity tree sides, and signed target as in the previous example. This gives four essential non-tree cycles at any two specified depths.

No claim that the analogous balanced-product bound is exact in rank>=3, or at >=3 distinct depths; those are genuine further problems. This is a complete rank-two finite transport support theorem and not an absolute-shtuka construction.
