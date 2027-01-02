# Exact Eisenstein-ideal interval separation, with endpoint ties excluded

2027-01-02. Full personal reading of manuscript §§1–3 (pp1–9, Figures1 and2 inspected), together with Appendix B terminology and all reference entries [1]–[48] (reading bibliography is not claiming those underlying papers read). This note extends the actual geometric construction in Proposition 3.1, not the manuscript's lower bound.

Let omega=e^(2pi i/3), s=sqrt(3)/2, Lambda=s Z[omega], and color each point by its closest lattice point modulo the ideal sublattice alpha Lambda, breaking ties by lexicographic real/imaginary order exactly as in the manuscript. For nonzero alpha=a+b omega, there are M=Norm(alpha)=a²-ab+b² colors. Assume M>=3. By rotating/reflection for distance calculation, choose integer a,b with 0<=2b<=a (angle in [0,30 degrees] relative to a facet normal); ideal index unchanged. Denote the ordinary closed zero hexagon by H (circumradius 1/2, inradius s/2), its assigned half-open cell by H*.

Every same-cell distance is <1: equality would require opposite vertices, and the tie rule excludes at least one of any antipodal boundary pair. More generally H*−H* lies in the INTERIOR of 2H. If an offset difference lies on any supporting facet of 2H then both offsets lie on the corresponding opposite facets of H. For these two facets the ties compare 0 with complementary adjacent lattice points w and -w. One entire facet loses the lexicographic tie to its corresponding neighboring center. Thus both offsets cannot belong to H*. This proves the stronger interior assertion even for a supporting edge rather than a vertex.

For distinct same-color cells the infimal distance is delta= min_(v in alpha Lambda nonzero) dist(v,2H). This infimum is approached because the open interiors of H are assigned to their unique lattice center, and is never attained since a positive nearest distance to the closed hexagon is attained on its boundary, which is excluded from H*−H*.

The shortest lattice displacements form the six rotations of v=s alpha of length R=s sqrt(M); the next shell has length at least sqrt(3)R (Eisenstein norm is 0 or1 modulo3). Since R>=3/2, sqrt(3)R-1>R, while dist(v,2H)<=R. Therefore only the shortest displacements determine delta.

Orient the relevant facet of 2H with normal along the real axis. The facet is x=s, |y|<=1/2, and v=(s(a-b/2),3b/4). For b=0 its orthogonal projection lies in the facet, giving delta=s(a-1). For b>=1 the orthogonal projection has tangential coordinate >=3/4 and lies beyond the facet. The nearest vertex is p=(s,1/2): the perpendicular-support condition at that vertex follows from angle(v)<=30 degrees. Explicitly v_y-1/2 <= (v_x-s)/sqrt(3) is equivalent to 2b<=a, and v_x>=s. Therefore

delta² = |v-p|² = 3M/4 + 1 - 3a/2  (b>=1).

For axial b=0, delta²=3(a-1)²/4. These are exact integer-quadratic separation formulas. Since the lexicographic tie is translation invariant and removes one of each opposite supporting facets, the positive distance is NOT attained even if the symmetry used for the distance computation does not preserve the lexicographic direction itself.

Consequently whenever delta>=1, this Borel M-coloring avoids the entire closed interval [1,delta]. For M=7, reduce alpha to a=3,b=1; delta=sqrt(7)/2, exactly the manuscript. Other examples: M=9 (3,0) gives sqrt3; M=12 (4,2) gives 2; M=13 (4,1) gives sqrt19/2. For M=4 (2,0), delta=sqrt3/2<1, so this construction does not give a unit-distance coloring. For fixed M among nonaxial ideals, smaller canonical a means larger interval, by the displayed formula. This is an explicit angle-sensitive discrete/continuous geometry link, not an optimized bound over all possible M-colorings.

The product extension is also literal: a metric factor of diameter h with Euclidean product metric admits this M-coloring pulled back from the plane for forbidden interval [c,d] whenever h<c and d/sqrt(c²-h²)<=delta, by scaling the planar coloring to sqrt(c²-h²). Only the manuscript's M=7 range has the matching lower bound from theorem 1.1; for other M this is an upper bound, not a new chromatic-number equality.

No numerical coincidence with Cassidy's constant, Fermat primes or tournament angles is asserted as an identity. The exact surviving feature is an ideal norm PLUS a marked fundamental-sector coordinate, rather than the norm alone.
