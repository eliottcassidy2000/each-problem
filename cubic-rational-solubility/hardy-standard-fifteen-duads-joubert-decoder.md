# A primitive-recursive decoder on the standard fifteen-duad cubic, and its smooth-contact obstruction

30 December 2026. Inspired by Hadamard's reciprocal PG(3,2) incidence and six-object universe, and Erdős's exact star hyperplanes. This is a special 15-node chart, not the general 15-node case. The outer S6 automorphism has a literal arithmetic role.

## 1. The standard six-coordinate model

Over an algebraically closed field of characteristic zero put P_ij=[e_i+e_j] in P^5, for the 15 unordered pairs of six labels. Write p_r=Σ_i x_i^r. The unique cubic up to scalar singular at these marked sites is

F=p_1^3−6p_1 p_2+8p_3.

Proof of uniqueness: let a_i be the coefficient of x_i^3 and b_ij that of x_i^2 x_j. The two on-support derivatives at P_ij force b_ij=−2a_i+a_j and b_ji=−2a_j+a_i. For three distinct labels i,j,k the derivative in the third direction at P_ij gives c_ijk=−b_ik−b_jk=2(a_i+a_j−a_k). The other two choices of site force a_i=a_j=a_k. Thus all a_i=a, all b_ij=−a and all c_ijk=2a, giving aF/3.

There are exactly 15 singularities and they are ordinary. The gradient entries are 3p_1²−6p_2−12p_1 x_i+24x_i², so at a singular site all entries x_i take at most two distinct values. The all-equal case gives only zero. For two values u,v with multiplicities k,6−k, subtracting derivatives gives p_1=2(u+v) and hence (k−2)u+(4−k)v=0. Swap the values to assume k≤3. If k=1 then u=3v and the derivative at v is 36v², impossible for distinct values. If k=3 then u=−v and the derivative is −12v², also impossible. If k=2 then v=0, giving exactly P_ij. At P_12 the Hessian splits into the 2×2 block with diagonal 12 and off-diagonal −12, and 4×4 block 12J−24I; its rank is five.

The physical half-hyperplane for ij has coefficients +1 at i,j and −1 elsewhere. It vanishes on exactly the eight duads sharing one label with ij. The star hyperplane for i is 2x_i=p_1. The six star forms are independent (matrix 2I−J), and each star contains exactly five nodes. These agree with the abstract symplectic duad incidence.

But a crucial obstruction: on H_ij, choose k,ℓ distinct from i,j and from one another. Then

(e_i+e_k)+(e_j+e_ℓ)=(e_i+e_ℓ)+(e_j+e_k).

Those four distinct nodes are linearly dependent. If the physical eight-node half-hyperplane actually lies on a smooth rational normal quartic, any four of them must be independent. Consequently that generic smooth-contact case cannot be this standard realization. In particular the abstract incidence plus independent stars do **not** determine a unique full geometry of the kind needed in the general proof.

## 2. Exact witness for every permutation twist of this standard chart

Let E be the degree-six étale algebra corresponding to the Galois six-set. The descended form is

F_E(x)=Tr(x)^3−6Tr(x)Tr(x²)+8Tr(x³).

Its trace-zero hyperplane section is the twisted Segre cubic. The classical Joubert identity supplies a bounded rational point, with no height search. Use [Kraft, A result of Hermite and equations of degree 5 and 6, Theorem B and section 5](https://arxiv.org/pdf/math/0403323). His integral covariant Φ=ΔΨ has degree 18 and sends standard six-coordinate permutation action to the outer S6 action. The elementary symmetric functions of its output obey s_1=s_3=0 and s_5=±32Δ^6 (Remark 7 fixes the normalization of Ψ). Thus it never vanishes on distinct inputs.

For the target six-set choose the outer-twisted six-set as input, using the inverse outer automorphism. Construct its degree-six étale algebra E' by fixed-field linear descent. An element of E' with six distinct geometric entries can be selected from a rational basis using the grid {0,...,15}^6: Δ is a nonzero degree-15 polynomial on this vector space after splitting, so it cannot vanish on the whole grid. Evaluate Φ at its six entries in a splitting field, ordering the output according to the target permutation action. Equivariance makes the tuple descend to E. Newton's identities and s_1=s_3=0 give Tr(x)=Tr(x³)=0. Nonzero s_5 supplies x≠0. This is a finite sequence of algebraic arithmetic, permutation and linear operations, hence a primitive-recursive positive witness. It does not assume an irreducible sextic or that the output is a primitive element.

If the standard duad projective chart is supplied or recognized among 15 marked nodes, one can recover the rational permutation-twisted chart with no nonlinear rational-point search. Fix the labeling and its finite Galois permutations. Over the splitting field solve the hom-space linear constraints that a matrix send each standard duad line to the corresponding actual duad line. This solution space is a single line when an invertible chart exists: an endomorphism preserving every e_i+e_j line is scalar, including if some eigenvalues are zero. Indeed each four-cycle carries the unique rectangle relation above between any three independent vectors, forcing the eigenvalues on its four edges equal. Every pair of edges lies on a four-cycle in K6. The hom-line is Galois invariant between the descended vector spaces, so a rational basis is obtained by linear descent and any nonzero map is invertible. A finite search of labelings followed by the linear constraints and determinant check recognizes this chart.

## 3. Independent finite checks of the covariant and obstruction

Use the six variables indexed 0,1,2,3,4,∞. In the following formula all finite subscripts are modulo five. Define the cubic signed squarefree polynomial
ψ=Σ_{i=0}^4 [x_(i+1)x_(i+2)x_(i+3)−x_(i+1)x_(i+2)x_(i+4)+x_∞x_i x_(i+2)−x_∞x_i x_(i+1)].
This is the orbit-sum form of Kraft's section 5, rather than a new identity. Generate the six polynomials by sign(p) times relabeling ψ, for all p∈S6, deduplicating the coefficient vectors in the 20-squarefree-monomial basis. Exactly six vectors result. All 4,320 actions (720 permutations times six vectors) preserve that bank. In all 924 strictly increasing six-tuples selected from {0,...,11}, the six ψ-values have sum and sum of cubes zero, and their fifth elementary symmetric function equals ±32Δ. Multiplying each by Δ makes the action an ordinary outer permutation action. The general identity is Kraft's theorem; these checks are independent controls.

There are 15 choices of ij and six unordered choices of k,ℓ on the four-label complement: all 90 rectangle dependencies are exact. The four vectors have rank three (any three independent). Thus the particular arithmetic success cannot be silently transferred across the smooth-contact boundary.

Archive bridges: [S6 pentad/marked symmetry](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) (keep named configuration), [Fano complement banks](https://github.com/eliottcassidy2000/math/commit/95fa88521fd1c21f923c8bab112589eb079a4074) (the physical incidence, not only rank), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) (separate the standard six-set and its outer six-set). The first archive is actually about principal self-converse paths; the connection is the named symmetry, not a claimed prior pentad theorem.

Scope: PR witness for the standard permutation twist / recognized chart; not the general smooth-contact 15-node cubic, general smooth cubic decision, or IΣ1 formalization. The supplied chart is genuinely restrictive. For the general isolated case the next target is a different descent to a trace-zero cubic section, not an assumption that all star configurations have the rectangle relations.
