# Corpus32: Petersen spoke law explained by a general inverse-Laplacian condition

Source: user-supplied convo.md passage32 lines14609–15034 (Petersen prescribed-spoke tree surgery, Z(S)=25|S|, 2000=16×125, and the sixteen-address symmetry). There is a precise all-order mechanism for that law, and a new obstruction to the natural dihedral tree code.

## General weighted two-rail theorem

Take two connected weighted undirected graphs G,H on the same q labeled addresses, represented as disjoint rails. Add a spoke between corresponding addresses i, with independent weight w_i. Let τ_G,τ_H be weighted spanning-tree counts and P=I−J/q. Suppose their Laplacian pseudoinverses satisfy

L_G^+ + L_H^+ = κP.

Then the full weighted spanning-tree polynomial is
**Z(w)=τ_Gτ_H Σ_i w_i ∏_(j≠i)(1+κw_j).**
Equivalently, the coefficient of ∏_(i∈S)w_i for any nonempty prescribed spoke set S is
τ_Gτ_H |S| κ^(|S|−1).

Proof: choose reference spoke a and keep only that spoke initially, with a positive weight w_a. Its base tree count is τ_Gτ_H w_a. For an added spoke i let b_i=e_(Li)−e_(Ri). To send unit current between these endpoints in the base graph it must cross spoke a once. The current distributions within the rails are exactly between i and a. Hence the transfer impedance between spokes i,j distinct from a is
b_i^T L_base^+ b_j = 1/w_a+(e_i−e_a)^T(L_G^++L_H^+)(e_j−e_a)
=κδ_ij+κ+1/w_a.
Using the matrix determinant lemma on a reduced Laplacian with the added rank-one contributions w_i b_i b_i^T gives
Z=τ_Gτ_H w_a ∏_(i≠a)(1+κ w_i) [1+(κ+1/w_a) Σ_(i≠a)w_i/(1+κ w_i)].
Expansion is exactly the displayed symmetric polynomial. All arguments may start with positive real weights; polynomial identity then extends to all weights. The transfer identity follows equally from energy polarization, so no arbitrary grounding choice enters.

Converse: assuming the coefficient of every pair of distinct spokes is 2κτ_Gτ_H, the same base-spoke argument (only add one other spoke) gives pair coefficient τ_Gτ_H[R_G(i,j)+R_H(i,j)], where R is effective resistance. Hence the combined resistance matrix has every off-diagonal entry2κ and diagonal zero. Double-center it: L_G^++L_H^+=−(1/2)P(R_G+R_H)P=κP. Thus the uniform two-spoke law alone forces the entire polynomial.

On the centered space the condition is equivalent to κL_G L_H=L_G+L_H, and hence the rail Laplacians commute. Eigenvalues are linked mode by mode by μ=λ/(κλ−1); positivity requires κλ>1. This gives a constructive characterization even for noncomplementary weighted rails: for any connected weighted G, choose κ>q/λ_2(L_G), and set
L_H=κ^(-1)P+κ^(-1)(κL_G−P)^+.
It has positive centered eigenvalues and strictly negative off-diagonal entries, since the magnitude of the correction off diagonal is bounded by κ^(-1)(1−1/q)/(κλ_2−1)<1/(κq). It is the unique partner for given κ and G, and is a connected complete weighted graph. The simple unweighted classification is not inferred.

Example G=P3 with unit edges, κ=4, H has weights h12=h23=1/11,h13=4/33. The formula gives Z(1,2,3)=382/33; an independent exact scaled reduced determinant agrees.

## Exact probability law and complementary Paley specialization

For weighted random spanning trees, choose a distinguished spoke index i with probability proportional to w_i/(1+κw_i), then include each other spoke j independently with probability κw_j/(1+κw_j). The resulting random subset has exactly the true spanning-tree spoke-set law, by the polynomial. In the uniform case, the distinguished index is uniform, and #spokes=1+Bin(q−1, κ/(1+κ)). This samples the spoke set only; choosing a tree conditional on that set is separate.

Take q≡1 mod4 a prime power, and let G be the Paley undirected graph, H its complement. Then L_G+L_H=qP, product q(q−1)P/4 (the two centered eigenvalues (q±sqrt(q))/2 from the Paley quadratic-character sum), so κ=4/(q−1). Each weighted tree count with unit rail edges is q^(-1)[q(q−1)/4]^((q−1)/2), by eigenvalues and matrix-tree theorem. Thus the whole matched pair of rails has

**τ(q)=q^(q−2)((q+3)/4)^(q−1)**

spanning trees, and its exact spoke count has law 1+Bin(q−1,4/(q+3)). At q5 G,H are the complementing pentagons of Petersen, so κ=1, τ_Gτ_H=25, prescribed spoke set count25|S|, total5³·2⁴=2000. At q9 (Paley F9) inclusion of other eight spokes is exactly probability1/3, total3²²; for q13 probability1/4. Independent weighted integer Bareiss reduced cofactors:
q=5: actual 2000, formula 2000, all 31 nonempty S coefficients verified 25|S|
q=9: actual 31381059609, formula 31381059609
q=13: actual 30067462037403860992, formula 30067462037403860992
This explains precisely when the independent-bits spoke selector generalizes, without assuming independent cuts on the rails.

## A new symmetry obstruction for the proposed Petersen code

Consider the Petersen's common D5 (pentagon rotation/reflection on both rails). A natural code for the factorization uses (S,a∈S,q1,q2∈F5), with D5 acting on each address label by its usual rotation or reflection. This is a set of 2000 codes respecting spoke-set count, but it cannot be D5-equivariantly bijective to the trees.

Take reflection i→−i. There are two fixed vertices L0,R0. A fixed tree contains the fixed path between them pointwise, hence the spoke0 (the induced fixed-vertex graph is just that edge). An invariant tree with a fixed vertex cannot contain an edge with its endpoints swapped: the midpoint would be fixed and the path to the fixed vertex would force the swapped endpoints fixed. Delete those reflected internal edges. Contract spoke0 and quotient by reflection, leaving root and paired rail vertices L1,L2,R1,R2. The rail paths are root−L1−L2 and root−R2−R1. The chosen invariant spoke set consists of the fixed spoke0 and j of the two paired-spoke groups, j=0,1,2. Quotient retained edges must form a tree (and lift uniquely along reflection pairs): if j=0 one tree; if j=1 the sole 4-cycle requires deleting one of three non-spoke edges; if j=2 contracting both mandatory cross edges leaves two parallel edges plus a root edge to each vertex, with five spanning trees. Thus exactly 1,3,5 fixed trees respectively, equal to |S| on invariant S containing0; otherwise none. A literal enumeration of all 2000 nine-edge trees confirmed reflection fixed counts by S-mask: 1:1; 12:0; 13:3; 18:0; 19:3; 30:0; 31:5. Total fixed trees12.

In contrast a fixed code needs a=0 and q1=q2=0, with S any invariant set containing0: exactly four codes. Nontrivial rotations fix neither tree nor code (a tree has fixed center vertex or edge, impossible for a free order-five rotation of the vertices; a code's mark is moved). Thus actual tree D5 orbit count is (2000+5·12)/10=206, versus natural code count (2000+5·4)/10=202. An equivariant bijection is impossible, even without requiring it preserve the spoke set. The cyclic rotation action alone is free on both, allowing an abstract C5-equivariant set matching; this by itself is not the desired local canonical decoder. The distinction also explains why the 5³ Prüfer count of spanning trees with all spokes present does not supply an equivariant label-permutation code under reflection.

Three archive lenses: [27/125 spectral carries](https://github.com/eliottcassidy2000/math/blob/main/research/weil-moore-27-125-spectral-carries-and-pollock-fermat-fibres.md), [Petersen eigenspace gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md), [Moore prime rail products](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md). This complements the earlier [actual Petersen critical-group factors](https://github.com/eliottcassidy2000/proven-conjectures/commit/cd068fa6378b9c6d0a18badf774bf6b7e2b574b6): equal state counts preserve neither the full S5 module nor the natural D5 tree action. No Fermat or Moore57 proof.
