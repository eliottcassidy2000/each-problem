# Quaternion direction tournaments: full-rank sign covariance from a rank-three geometric observer

Related [golden spectral projection](https://github.com/eliottcassidy2000/each-problem/commit/0c15e6f03924ad29e2c37f72982f65589fdf9d90) and [quaternion simplex](https://github.com/eliottcassidy2000/each-problem/commit/903a5c271d9605a4954091a433f054db78136263). Let q_0,...,q_4 be the five signed unit-quaternion simplex vertices, with q_i dot q_j=-1/4 for i!=j and sum q_i=0. Orient the ten edges i<j by the sign of U dot n_ij, n_ij=normalized Im(q_i^{-1}q_j), for a Haar-random direction U on the unit 2-sphere. This is the abstract direction prognostic, not an assertion of permitted physical HN transport.

Set a=(2/pi)asin(1/3), b=(2/pi)asin(sqrt(5)/3). The 10-dimensional covariance matrix of the ten edge signs is POSITIVE DEFINITE, with spectrum exactly
```
1-3a                       multiplicity 4
1+2a+sqrt(5)b              multiplicity 3
1+2a-sqrt(5)b              multiplicity 3.
```
Numerical values 0.35095931218, 2.62997614418, 0.23541143957. Thus even though the geometric normals lie in R^3, the nonlinear sign read restores all ten linear covariance directions, with no null direction. The split is the cut four-space plus the two golden three-spaces.

## Proof

Orient the incidence matrix D of K5 using i<j, and set J=D^t D-2I. The shared-endpoint entries of the normal Gram G are -J/3: indeed q_i^{-1}q_j has real part -1/4 and imaginary squared length 15/16. For two outgoing edges at the same vertex, the imaginary dot product is -1/4-1/16=-5/16; normalized this is -1/3. Reversing an edge reverses its normal. For disjoint edges, quaternion multiplication (or the two Hodge projections of the simplex wedge) gives absolute dot sqrt(5)/3. For clarity, the direct identity is the real four-dimensional simplex Gram determinant: the dot product of the two imaginary vectors equals (q_i·q_k)(q_j·q_l)-(q_i·q_l)(q_j·q_k), plus or minus the oriented determinant det(q_i,q_j,q_k,q_l). The first two terms cancel for distinct vertices; the determinant squared is (5/4)^3*(1/4)=125/256. Divide its absolute value by 15/16 to obtain sqrt(5)/3.

Thus G=I-J/3+(sqrt(5)/3)K, where K is the signed disjoint-edge matrix (zero on the diagonal and shared edges). The sum of outward normals at every vertex is zero because sum q_i=0, so G vanishes on the four-dimensional cut space im D^t, where J=3I; this forces K=0 there. On the six-dimensional cycle space ker D, J=-2I. G is the Gram of the ten dodecahedral axes forming a tight frame in R^3; G has nonzero eigenvalue 10/3 with multiplicity three (by the cube corners plus golden coordinate vertices, or irreducibility of the rotation representation). Its remaining three cycle eigenvalues are zero. Therefore K has eigenvalues ±sqrt(5) on those spaces, and in particular the two golden eigenspaces are literal spectral modules of the normal Gram.

For any two unit normals with angle theta, their sign disagreements occupy two opposite spherical lunes of total area 4theta. Therefore E[sign(U·n_i)sign(U·n_j)]=1-2theta/pi=(2/pi)asin(n_i·n_j). The signs are individually mean-zero by antipodes. Apply this entrywise to the three kinds of Gram entries to obtain covariance C=I-aJ+bK. The diagonal is one, and substitution of the three exact simultaneous eigenspaces gives the asserted spectrum.

Positivity also follows independently without numerical trig bounds: all 92 open sign chambers are realized and the ten distinct hyperplanes have a relative-open patch disjoint from the other nine. Crossing such a patch changes exactly one coordinate, so differences of support sign vectors span the ten coordinate axes. A nonzero linear functional on sign vectors cannot be constant on all chambers. Each chamber has positive Haar area, hence every nonzero linear functional has positive variance. This argument proves nonsingularity for any collection of distinct central hyperplanes on the sphere, even with many linear dependencies among their normals.

The result distinguishes linear coordinate independence of the covariance from probabilistic independence of sign bits; the support has only 92 of the 1024 possible masks even though the covariance is invertible. It is a precise marked observer analogue of weak-independence tests, and complements rather than replaces the three-type chamber-area census.
