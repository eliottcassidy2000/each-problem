# S27 extension: exact maximal-isotropic avoidance of an arbitrary half-dimensional subspace
2026-12-24; Weil chronological lap210/5415 index4855. [S27 orthogonal-avoidance packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session27_repunits_lattices_20261022/session27-orthogonal/ORTHOGONAL_AVOIDANCE.md) uses full span-poset Möbius to avoid forbidden isotropic lines in a split 2r-space. Here is a closed exact class far beyond a cardinality union bound: the entire projective line bank of any half-dimensional subspace can be avoided, however many isotropic forbidden points it contains. This is a structured sufficient case, not an actual rank96 forbidden-vector count.

## Exact formula
Let V split nondegenerate symmetric bilinear space of dimension 2r over F_q, q odd. For arbitrary subspace U of dimension r, put R=rad(U), t=dim R, m=r-t and W=U/R (nondegenerate induced quadratic/bilinear space). Let L range over both families of maximal totally isotropic r-subspaces of V.
Then the exact number of transverse L (L intersect U=0) is
  q^(tm+t(t-1)/2) |O(W)|.
The full number of maximal spaces is 2 product_(j=1)^(r-1)(q^j+1), the S27 denominator. For m>0 exactly half of the transverse L lie in each maximal-isotropic family; for m=0 all transverse L belong to one family (relative intersection parity r). For any forbidden line set inside U, every transverse L is an avoidance witness. In particular ANY forbidden bank supported in a subspace of dimension at most r is avoidable; it may have many more than q^(r-1)+1 projective points, so the general source union bound is not the right resource test for this geometry.

## Constructive proof
Choose a complement W_0 to R in U; its pairing is nondegenerate (an element pairing to zero with W_0 also pairs to zero with R, hence belongs to R). Split W_0 orthogonally out of V. In its orthogonal complement extend the isotropic R to a hyperbolic summand R⊕R* using the standard Witt basis extension (pair basis of R with dual vectors and subtract half their self/cross Gram). The residual W' has dimension m, and W_0⊕W' is split of dimension2m since V was split and we removed t hyperbolic pairs. Over finite odd fields W' is anti-isometric to W_0: W_0 with its negative form is a hyperbolic direct sum via its diagonal isotropic, and nondegenerate forms of fixed dimension over F_q are classified by discriminant squareclass (or by Witt cancellation). Thus fix one anti-isometry W'→W_0. In these coordinates
V=(R⊕R*) orthogonal-sum W_0 orthogonal-sum W', U=R⊕W_0.

Every r-dimensional subspace transverse to U is uniquely the graph of linear maps f:R*⊕W'→R and g:R*⊕W'→W_0. Write f(a,z)=F a+J z, g(a,z)=G a+I z. The exact isotropy equations are:
- on W' alone: I is anti-isometry, B_W0(Iz,Iz')=-B_W'(z,z');
- mixed: pairing of a with Jz equals -B_W0(Ga,Iz), so J is uniquely determined by G,I;
- on R* alone: F+F^T=-G^T B_W0 G, so choose one symmetric half (possible q odd), then any alternating t×t matrix.

Thus I has |O(W)| choices (torsor), G arbitrary q^(tm) choices, and F q^(t(t-1)/2) choices; J uniquely determined. These graphs are all physically transverse maximal isotropics, with no overcount. If m>0 take a nonisotropic reflection in W' (identity elsewhere). It fixes U and has determinant -1, hence interchanges the two maximal-isotropic families and pairs the solutions. If m=0, all transverse to the fixed maximal U have intersection dimension0, giving the prescribed same/different-family parity criterion. This is also a direct parametrization, not only a positive Möbius sum.

## Uniform avoidance floor
Writing r=t+m, count / q^(r(r-1)/2) = |O_m(F_q)|/q^(m(m-1)/2). For m=0 this is1. For m>=1 the elementary finite orthogonal group order formulas reduce the ratio to
odd m=2a+1: 2 product_(j=1)^a(1-q^(-2j));
even m=2a: 2(1∓q^(-a)) product_(j=1)^(a-1)(1-q^(-2j)),
with split sign minus and nonsplit sign plus. For odd q>=3, every such ratio is >1: product >=1-sum_(j>=1)q^(-2j)>=7/8, and even minus prefactor>=4/3. Therefore the WORST half-dimensional U for transversality is exactly totally isotropic, with q^(r(r-1)/2) transverse spaces. Uniform avoidance probability for ANY forbidden-line bank contained in an r-space (extend smaller span arbitrarily) is at least
  1/[2 product_(j=1)^(r-1)(1+q^(-j))].
This is a lower bound for avoiding the bank, not a claim that every U-line of an anisotropic subspace is an allowed forbidden isotropic point. The worst transverse geometry gives a precise benchmark. At q=7,r=24 there is a large probability floor for half-rank confined banks, but no evidence here that the actual rank96 short-vector bank has such confinement.

## Exact finite replay
Over F3 in dimension6, enumerated all 33,880 RREF 3-spaces and exactly 80 maximal isotropic 3-spaces, their projective point bitsets. For every U count disjoint L by actual bitset intersection; 2,710,400 comparisons. Independently diagonalized the restricted Gram to get t and nonsingular discriminant. All counts match. Histogram (radical dim, discriminator squareclass represented by1 or2, number of transverse L, number of U):
(3,1,27,80); (2,1,54,520); (2,2,54,520); (1,2,36,9360); (1,1,72,2340); (0,1,48,10530); (0,2,48,10530).
For t=1 the residual binary split form has determinant nonsquare2 and O size4, nonsplit determinant1 O size8. This explicitly shows that equal span dimension and radical rank can still lose the residual Witt type. Code uses exact modular integers and BigInt line bitsets, no numerical lattice reduction.

Three archive roots: S27 full-rank orthogonal avoidance (the joint forbidden-span question), S23 tetrahedral Fano duality (different point/line carrier), S53 hyperbolic Weil divisor pairing (integral measurement debt). Euler S6156's geometric multiplicity vs embedded length and Euclid S6018's physical-mask observer both distinguish structural availability from scalar counts. Here graph parametrization gives a genuine family of physical finite-field gluing candidates but leaves the actual short-vector line set and rank96 extremality unresolved. No universal lattice-shape or absolute-shtuka claim.
