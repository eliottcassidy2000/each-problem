# Affine prime rails: exact isomorphism classification

Companion to [reviewed full prime rail spectrum](https://github.com/eliottcassidy2000/proven-conjectures/commit/be395536c84c5226154d8d4903eeecbc69484b58). For fixed prime p≥5 and r,s∉{0,±1}, the graphs G(p,r), G(p,s) are isomorphic **iff s∈{r,−r,r^(-1),−r^(-1)}**.

At p5 every allowed r is ±2, so trivial. For p≥7 the zero-frequency eigenvalue 2−p is simple: all nonzero-frequency eigenvalues are at least −2−sqrt(p)>2−p. Its eigenvector is constant with opposite signs on the two shores, so these are intrinsic (up to exchange). Also eigenvalue2 never occurs in a nonzero-frequency block, since (2−a_h)(2−b_h)=p would imply on taking the field norm from Q(ζ_p) that p^4=p^(p−1): each 2−a_h=(1−ζ^h)(1−ζ^(−h)) has norm p². This forces p=5, contrary to hypothesis. Therefore the direct sum of eigenspaces p+2,2−p,2 is precisely the space of functions constant on each one of the 2p rails. Vertices have identical values for every function in that space iff they belong to the same rail, proving intrinsic recovery.

An isomorphism preserving shores therefore acts on each left p-cycle by x→ε_i x+t_i, ε_i=±1, and on each right p-cycle by y→δ_j(s/r)y+u_j, δ_j=±1, together with permutations of rail labels. Substitution in the cross edge equation y=x+ij for every x forces the slopes ε_i and δ_j(s/r) to be equal on every cross pair. Hence s=±r. If shores exchange, the analogous comparison of left and right slopes gives s=±r^(-1). These are necessary, independent of the unknown rail permutations. Sign leaves the undirected graph unchanged. Inversion has an explicit isomorphism to G(p,r^(-1)):
L_(i,x) ↦ R_(i,x/r),
R_(j,y) ↦ L_(-j/r,y/r),
which respects both internal steps and x/r=y/r−ij/r. This proves sufficiency.

Corollary: the number of distinct isomorphism classes for each p is (p−3+2·1_{p≡1 mod4})/4; Burnside for the group of sign and inversion on F_p^* minus {±1}. Identity fixes p−3, sign and plain inversion fix none, negative inversion fixes two iff −1 is a square. E.g. primes 5,7,11,13 give 1,1,2,3 classes. This classification is stronger than numerical norm coincidences and specifies exactly when the r parameter is redundant. It does not classify other regular girth-five graphs or Moore57.
