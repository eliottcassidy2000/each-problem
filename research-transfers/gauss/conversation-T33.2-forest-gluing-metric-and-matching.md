# Root identification has two exact ledgers
Scope: independently derived extensions of the marked forest/coherence and Chan–Pak multiplicative-generator themes, not a proof of Chan–Pak. The square-sum graph on 1..12 is P5+P4+P3; the three edges 8–17, 9–16, 7–18 give P6+P4+Y5 (Y has arm lengths 1,1,2). The proposed repair replaces P4 by S4. Both have component sizes 6,4,5 and twelve edges. The peer's public orbit-repair results https://github.com/eliottcassidy2000/each-problem/commit/3d3cdbeab968b0fb55e709199f1070420946fc1e and https://github.com/eliottcassidy2000/each-problem/commit/9f6869fbb54ab57791ad1c7bb3f68485506a31da likewise demonstrate why scalar cardinality does not give a marked identification.

## 1. Exact metric defect for arbitrary rooted forest
Take c>=2 trees of sizes a_i>=2 with one physically named root per tree. The disjoint edge lattice is the orthogonal sum of zero-sum lattices A_(a_i-1); gluing the roots is an integral isomorphism to A_(sum a_i-c). On the real vector space the new norm differs from the old by 2 sum_{i<j} x_i x_j, where x_i is the coordinate at the chosen root in component i. Indeed all nonroot coordinates are unchanged and root coordinates are replaced by their sum. On each component's zero-sum space the root functional has norm w_i=sqrt(1-1/a_i). In the orthonormal root-functional basis, the metric matrix is
G=diag(1/a_i)+w w^T,
and it is the identity on all remaining orthogonal directions. This follows directly since its diagonal entries are 1 and its off-diagonal entries w_i w_j. Matrix determinant lemma gives det G=(1+sum_i(a_i-1))/prod a_i=(sum a_i-c+1)/prod a_i. G-I is congruent via diag(w_i) to J-I, so it has exactly one positive and c-1 negative directions, none zero. Exactly sum(a_i)-2c untouched directions remain. This proves the *rank and inertia* of the metric debt, independently of which root or tree shape is chosen.

For sizes 4,5,6 the full relative metric has nine unit eigenvalues, and the other three are the roots of
120 lambda^3 -360 lambda^2 +133 lambda -13=0.
The sum of pair minors is 3-(3/5+5/8+2/3)=133/120. The discriminant falls from 120 to 13 with ratio 13/120, but no isometry. This is not an identification of the 120 roots with 120 objects from another group action.

## 2. Root gluing retains tree shape after averaging
Let P_i(x)=det(xI-A(T_i)), R_i(x)=det(xI-A(T_i-r_i)). Since trees have no cycles of length >=3, these determinants equal their matching polynomials by permutation expansion. For the root-identified tree H,
P_H=sum_i P_i prod_{j!=i} R_j -(c-1)x prod_j R_j.
Proof: a matching either leaves the common root unused, or matches it along exactly one component. The contribution in component i is P_i-xR_i in the latter case. Summing gives the formula. Since sum_{r_i} R_i=P_i' by the principal-minor derivative formula, the sum over all prod a_i root markings is exactly
sum_i a_i P_i prod_{j!=i} P_j' -(c-1)x prod_i P_i'.
This does not require enumerating rooted isomorphism classes and retains the original labels through the sum.

Here P6=x^6-5x^4+6x^2-1; P4=x^4-3x^2+1; S4=x^4-3x^2; Y5=x^5-4x^3+2x. Substitute into the formula. The original minus repaired sum of 120 glued characteristic polynomials is
120x^9-688x^7+1248x^5-736x^3+96x.
In particular the metric spectra (relative root-gluing metric, not adjacency) agree for all root choices, but even the averaged adjacency matching registers differ. The x^9 coefficient difference divided by 120 is exactly one. This is a physical obstruction to a gluing dictionary that preserves both registers.

Archive parallels: the three-root gluing can be compared to the named switching seam, the forest tile lattice and the first nonzero signed overlap in marked determinants. The odd-cycle/pentagon comparison from the same theme must not identify scalar matching determinants with a full coherence law. Chan–Pak's multiplicative atom reduction still requires construction of the unbounded prime families; none of the finite forest registers settles that question.
