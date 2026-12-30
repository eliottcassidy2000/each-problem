# Four cone charts through a smooth contact are impossible: at least four of seven determinant charts are rank six

2026-12-30. Strengthens [Euler's six-vertex spread exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9cccb68bff544b81ec11a17c0251ebd3a3c55e37) and [five pairwise good cone exclusion](https://github.com/eliottcassidy2000/each-problem/commit/3d7d7ac90fd3a3765ce57238555fd57cf48c5e05). This is a geometric theorem in the actual fifteen-node smooth RNC4 contact model with its PG(3,2) incidence, not an arithmetic point theorem. Use the [cone-pair lemma](https://github.com/eliottcassidy2000/each-problem/commit/9ee5cbaccd077f06875d1103a333454e5870d089) and [tariff comparison](https://github.com/eliottcassidy2000/each-problem/commit/461ec6f9dc9f7c1903210fc4ec87a401d30ffbb3).

## 1. Every pair of cone charts is good: a concurrent direction has three pairwise DISTINCT tariffs

Euler's translated-tie obstruction handles six cones; it is unnecessary for pairs. Suppose four chords from a binary direction concur. Their four chord covectors belong to the two-dimensional **nondegenerate** plane orthogonal (under the nonsingular conic metric) to the center: the center is off the conic because all eight marked endpoints are distinct. Any two of the four covectors are independent. Thus for any choice of two unequal opposite-product matchings the difference of their Gram products is a 2x2 cross Gram determinant between two bases of this nondegenerate two-space, so is NONZERO. For instance
    (a dot b)(c dot d)-(a dot c)(b dot d)
is the determinant of the pairing matrix between (a,d) and (b,c).

The scalar-tariff formula in the cited note multiplies this difference by a nonzero common scale and 5/6. Therefore the three tariffs attached to this concurrent direction are pairwise different, not just not all equal. Two cone charts, whose traces are both zero and whose corresponding tariffs are equal, can never belong to such a bad pair. By the quartic pencil criterion in the cone-pair lemma, their five physical normals are always independent. This immediately excludes five cones by Euler's smooth Clebsch argument, but the following goes further.

## 2. Four cone vertices give a forced singular triangle in the contact

Suppose four cone charts share h. For i=1,...,4 let v_i be their actual cone vertices normalized by h(v_i)=1. All pairs are good, so the cited cone-pair lemma gives
    F(v_i)=A!=0,
    Hess F(v_i) v_j=-2A h (i != j),
and, writing a_i,b_i for the two other forms of the chart, normalized by a_i(v_i)=b_i(v_i)=1, their evaluations are -1 on every other v_j. The 4x4 matrix 2I-J is invertible, hence the v_i are independent. In their span the restricted cubic is
    F/A=e1³-4e1e2+4e3
as in Euler's basis computation.

Let x_1=v1+v2-v3-v4, x_2=v1-v2+v3-v4, x_3=v1-v2-v3+v4. They are three independent vectors on h=0, and F(x_j)=0. These are the three singular points of the triangular plane section of the four-vertex span, but we need their status in the full physical contact hypersurface, not just this plane. The full gradients coincide:
    grad F(x_j)=W+4A h,   W=sum_i grad F(v_i).
Indeed the square terms of the quadratic gradient give W, while the pair sums of the four signs are -2 and every cross Hessian vector is -2A h.

If W restricted to H is nonzero, the three projective x_j are smooth points of the chordal cubic F|H with the SAME tangent hyperplane. This is impossible: in the smooth-contact symmetric rank-five model H is W_B={Y=Y^t:tr(BY)=0}, det B nonzero, and F|H=det Y up to scale. Smooth points in it have rank two. Their tangent covector is the class of adj(Y) modulo B. Two distinct rank-one covectors cannot project to the same class from a full-rank B since a linear combination of two rank-one matrices has rank at most two. Thus all three matrices Y have the same kernel line. Symmetric matrices annihilating a fixed line form a three-dimensional space; the B trace constraint is nonzero on it (else the rank-three symmetric B would vanish on a two-dimensional subspace, impossible). Its projectivization inside H is only a LINE. The three independent x_j cannot lie on one line.

Consequently W|H=0 and the three independent x_j really lie on the singular RNC4 C of the contact.

## 3. Four new parent singular points violate the binary evaluation rank

Set
    p_i=-v_i+sum_(j!=i) v_j.
These four vectors are independent (their change-of-basis matrix is J-2I), h(p_i)=2, and e1=2,e2=0,e3=-2, so F(p_i)=0. Their full gradients are W, because the square-sign sum is unchanged and the pair sign sum is zero. We have just proved W is a multiple of h. Euler's identity on any p_i gives 0=grad F(p_i)(p_i)=2 times that scalar, hence W=0. Thus all four p_i are actual parent singular nodes OUTSIDE the contact: none is inferred from an abstract binary incidence.

For the normalized a_j,b_j of chart j, evaluating a linear combination gives a_j(p_i)=b_j(p_i)=2r_j-2 with r_j=-1 for j=i and +1 otherwise. Hence both forms are nonzero for i=j and both are ZERO for i!=j.

In the PG(3,2) contact incidence, physical hyperplane containment is evaluation 1 by the binary covector. Outside h means that the node label belongs to the three-dimensional binary kernel of h. On this kernel each pair a_j,b_j restricts to the same binary form (a_j+b_j=h). The four actual nodes p_i would therefore give the binary 4x4 evaluation matrix with zero diagonal and all offdiagonal entries one. This J+I matrix has rank FOUR over F2 (its square is I in even size four). But it factors through the binary rank-three subspace ker h, so rank at most THREE. Contradiction.

THEREFORE four cone charts cannot occur through any smooth contact, even if other charts are noncones. At most three of seven are cones, at least four are full rank-six determinants.

## 4. Immediate arithmetic budget and what remains

In a transitive parent, the fifteen half-hyperplanes are transitive as already noted by Hadamard (projective point and hyperplane fixed-point counts agree for each binary linear map). If r denotes the common number of rank-six charts through a contact, r belongs to {4,5,6,7}; exactly 5r rank-six and 5(7-r) cone charts exist globally. For r=4,5,7 some Veronese-chart orbit has degree coprime to 3. For r=6 the five CONE charts form a line spread and their field has degree exactly five. This is the opposite spread from the one now ruled out. It is a field budget, not a rational point. It narrows the exceptional arithmetic route to the cone-spread case (as opposed to a rank-six spread), in which there are no same-contact cone pairs at all. The fourfold rational seed and unrestricted PR theorem remain open.

## Archive lenses
- [Pollock zero-cube Clebsch and Petersen lines](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/pollock_zero_cube_clebsch_rational_lines_20261210.md): trace-zero cube geometry is an actual contact plane rather than a numerical analogy; here four vertices yield a triangle and a singular-node transformation.
- [Rank-three Frobenius Fano erasure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/ramanujan_project11_rank_three_fano_erasure_obstruction_20261215.md): named evaluation ranks on a binary subspace prevent a nominal four-row witness; here the forbidden rank-four matrix comes from actual parent nodes.
- [Two-height determinant seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-two-height-cross-shear-determinant-and-center-map.md): preserve the common kernel rather than pooling equality of determinants; here the chordal Gauss fiber is an actual line, not a scalar tangent equivalence.

Credit: the cone-pair and tariff interfaces of Euler/Nemenyi/Gauss, the six-vertex and Clebsch basis calculation, and Hadamard's actual physical polar register. New steps are the strict pairwise non-tie at concurrency, the three-common-tangent chordal argument and the four-node rank contradiction.
