# Typical affine cubic witnesses at near-linear coefficient height, with a marked hyperplane guard

An unconditional ambient-family benchmark for Cassidy's cubic rational-solubility height conjecture. Uses [Browning–Zanoli, 99.99% of cubic surfaces have a rational point, Theorem 1.4](https://arxiv.org/html/2611.33932v1#S1), and adds an elementary infinity / forbidden-hyperplane count. This is not a uniform decision theorem, not an IΣ₁ formalization, and not a proof of the proposed Laver bound.

Order primitive ternary affine integer polynomials of degree at most three by the Euclidean norm H of the 20 coefficient entries (equivalently primitive homogenized cubic surfaces in projective 3-space). Put S equal to their coefficient l1 mass. The theorem of Browning–Zanoli gives a projective rational point of primitive Euclidean height <= H ceil(log2(2+H)) for a proportion tending to one of the everywhere locally soluble projective cubics. Their locally soluble family has positive density. One must still ensure the point is not on the original hyperplane at infinity.

## The marked count

For any primitive projective point x of sup height h≥1, its degree-three Veronese vector v∈Z^20 is primitive (because pure cubes occur), and ||v||₂≥h³. The coefficient vectors a annihilating x form lattice Lambda={a:a·v=0} of rank 19 in the perpendicular hyperplane, with covolume ||v||₂. Indeed a vector of dot product 1 completes a basis of the kernel to a basis of Z^20, with orthogonal height 1/||v||₂.

Choose a coordinate x_j of absolute value h. For every degree-three monomial m other than X_j³, choose one factor X_k with k≠j and replace it by X_j to obtain m'. The integer relation x_j e_m−x_k e_m' belongs to Lambda. The 19 relations are independent by ordering monomials by their X_j exponent; each has norm <=sqrt(2)h. The sublattice they generate has a fundamental parallelepiped of diameter <=19 sqrt(2)h, so the covering radius of the full lattice is no larger. Voronoi cells centered at coefficient vectors of norm <=A lie within a ball of radius A+19 sqrt(2)h. Comparing cell volumes gives at most O((A+h)^19/h³) such coefficient vectors. Absolute implied constants.

For any projective rational hyperplane, there are O(h²) primitive projective points on its sup-height shell h, with a constant uniform in the hyperplane. Fix a coordinate of absolute value h (at most eight choices); the hyperplane imposes one linear relation on the other three, so at most two coordinates can be chosen freely. If all the other coefficients vanish, that face contributes no points. Thus the number of coefficient vectors of H<=A admitting a rational point of height h<=B on the hyperplane is at most
     
    O( sum_{1<=h<=B} (A+h)^19 / h )
     = O(A^19 log(2A)+B^19)    (B>=A>=1).

The last refinement splits the sum at h=A. For a bank of R hyperplanes, multiply by R. Choosing B=A ceil(log2(2+A)), this is O(R A^19 log^19(2A)), which is o(A^20) whenever R=o(A/log^19(2A)). This includes the four coordinate hyperplanes; it also permits an A-dependent bank, provided that the bank is fixed across the coefficient family at the given A. For example, all nonzero linear forms with integer coefficient sup-height <=A^epsilon constitute such a bank for every fixed epsilon<1/4.

## Consequence and executable benchmark

The Browning–Zanoli typical projective point lies outside the bank for all but a density-zero exceptional set of locally soluble forms. Mark the original hyperplane at infinity. Divide the other three projective coordinates by its nonzero coordinate; reducing fractions can only decrease separate heights. Hence the primitive-recursive positive witness search

    T = S ceil(log2(2+S))
    for b=1,...,T:
      for a1,a2,a3 in [-T,T]:
        if P_hom(b,a1,a2,a3)==0: return (a1/b,a2/b,a3/b)
    return UNKNOWN

finds an affine rational zero on a proportion tending to one of the everywhere locally soluble projective cubics in this ambient family. At most T(2T+1)^3 exact integer evaluations are needed; gcd filtering is optional. In fact almost all such witnesses may be chosen outside all four coordinate hyperplanes, or the growing hyperplane bank above. Ordered by coefficient Euclidean norm, not by isomorphism type or any thin/sparse support family.

This is only a density-one positive-instance benchmark. UNKNOWN cannot be replaced by NO. The typical lower projective common-denominator height is not a lower bound on separate rational-coordinate height; the two height notions must stay distinct. The finite mass-six Hasse failures remain exact worst-case examples in a different (plane cubic) family. The genuine general problem is a uniform witness bound or no-certificate for every input, including exceptional forms.
