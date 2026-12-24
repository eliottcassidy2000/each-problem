# Two determinants recover the whole odd-cycle packing polynomial

Source: [S68](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675), which compares the Pfaffian determinant with the odd-cycle independence polynomial but loses which vertices support the cycles.

Use the rational squarefree ring R=Q[x_v:v∈V]/(x_v²), let X=diag(x_v), and let A be the zero-diagonal adjacency of a tournament. Write O and E for the sums of x_V(C) over individual odd and even simple directed cycles (modulo cyclic rotation, not reversal). Then
`det(I−XA)=exp(−O−E),   det(I+XA)=exp(O−E).`
Proof: a selected directed cycle contributes −1 to the first determinant and (−1)^(length−1) to the second. Products with overlapping vertex sets vanish in R; the factorials in the exponential just forget the order of the disjoint cycles. Thus the entire packing register is
`exp(uO) = (det(I+XA)/det(I−XA))^(u/2)`.
The right-hand expression is interpreted by finite formal log and exp in the nilpotent ideal, not by a choice of numerical square root. Evaluating each squarefree monomial to 1 by a *linear* evaluation gives the ordinary odd-cycle packing polynomial at activity u. This last operation is not a ring homomorphism: setting x_v=1 before the cancellations loses the result.

There is also an integral route: on odd vertex sets S, the coefficient of x_S in (log det(I+XA)−log det(I−XA))/2 is the integer cycle count on S. The desired u-degree-r contribution counts unordered disjoint selections of r such cycles; thus denominators in the intermediate formal operations do not depend on any field characteristic at the level of the final integer coefficients. At u=2 this is the odd-cycle-packing evaluation from the archive. Unlike the scalar determinant comparison, the paired marked determinants retain the mixed direction needed to cancel even cycles without erasing disjoint odd pairs.
