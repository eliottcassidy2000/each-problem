# S89b transfer: Rédei–Berge packing identity with a general low-rank complementary seam

Pinned [archive S89b](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59) treats H(T)=sum over disjoint odd directed cycle packings 2^number as a conjectural discovery. It is classical in this specialization; see Grinberg and Stanley, [The Rédei–Berge symmetric function of a directed graph](https://arxiv.org/abs/2307.05569). What follows is an independent division-free determinant proof and a generalization to low-rank weighted complement seams with named endpoint determinants. No literature-priority claim for the generalization.

## 1. Squarefree cycle factorization, valid over every coefficient ring

Let A be a loopless weighted adjacency matrix over a commutative ring, X=diag(x_i) in the squarefree algebra x_i²=0. For each simple directed cycle C of length at least two, taken modulo cyclic rotation, write c_C for its arc-weight product and x_C for its vertex monomial. Then the determinant permutation expansion directly gives
 det(I−AX)=prod_C(1−c_C x_C),
 det(I+AX)=prod_C(1+(−1)^(|C|−1)c_C x_C).
Indeed repeated vertex supports vanish and disjoint cycles have independent permutation signs. All these factors are units. Even cycle factors cancel in the ratio; each odd factor yields (1+c x)/(1−c x)=1+2c x because x²=0. Hence
 det(I+AX)/det(I−AX)=prod_(C odd)(1+2c_C x_C).
This is the full marked odd-cycle packing generating function, integrally, without using a formal logarithm or any division by cycle length.

## 2. General low-rank seam

Suppose A+A^T=UV^T−D, where U,V are n×r matrices and D is diagonal with entries d_i=U_i·V_i. The matrix UV^T is necessarily symmetric because the left side and D are symmetric. No positivity, orthogonality or invertibility assumptions on U,V are needed.

Transpose and use det(I+PQ)=det(I+QP):
 det(I+AX)=det(I+A^TX)
 =det(I−AX−DX+UV^TX).
Now I−AX−DX=(I−AX)(I−DX), since XDX=0. Apply the rectangular determinant lemma and X(I−DX)^−1=X to obtain
 det(I+AX)/det(I−AX)
 =prod_i(1−d_i x_i) det(I_r+V^TX(I−AX)^−1 U).
Rearranging with Section 1 gives the central identity
 **det(I_r+V^TX(I−AX)^−1U) = prod_i(1+d_i x_i) prod_(C odd)(1+2 c_C x_C).**

The resolvent is a finite sum since every term of degree >n vanishes. Its r×r bank consists of all nonempty simple directed paths P, with weight a_P (product of arc weights), vertex monomial x_P, and rank-one coefficient V_(start P)^T U_(end P). For paths of one vertex the weight is 1. Apply the determinant expansion for a sum of rank-one matrices, by Cauchy–Binet. The coefficient of any subset W is
 sum_(unordered spanning directed-path covers of W with k<=r paths)
   product_P a_P · det( [ U_(end P_i) · V_(start P_j) ]_(i,j=1..k) ).
On the right it is
 sum_(vertex-disjoint odd directed cycles inside W)
   2^#cycles product_C c_C product_(i in W not in any cycle) d_i.
The cover's ordering makes no difference: simultaneously permuting rows and columns of its endpoint determinant preserves it. Empty cover uses determinant one. Again repeated paths or vertex overlaps vanish in squarefree arithmetic.

Thus a rank-r complementary seam has an exact path-cover expression truncated at r, with the correct marked *joint endpoint determinant* rather than independent products of scalar port counts. This is valid in every characteristic, since all identities use determinant/permutation polynomials and inverses of elements with constant term one.

## 3. Special cases and sharp scope

* Ordinary tournament: A+A^T=J−I, U=V=1, D=I. Then only one path slot contributes. This gives exactly H(T)=the odd-cycle *conflict* graph independence polynomial at 2. If one calls the graph a disjointness graph instead, these are cliques, not independent sets. It holds for any complementary weights A_ij+A_ji=1, even outside 0/1; probabilistically it is the weighted expectation law for independent arcs.
* Rank one with d_i=u_i² and offdiagonal sum A_ij+A_ji=u_i u_j: each spanning path carries endpoint factor u_start u_end, and unused vertices on the packing side carry u_i².
* Rank two with U=V, rows (1,t_i): complementary sum 1+t_i t_j. The two-path determinant becomes (t_end2−t_end1)(t_start2−t_start1). A scalar single-path formula is insufficient, but the signed two-slot term is exactly the exterior product of the two endpoint reads. This factorization generalizes to r through exterior powers. Positivity is not guaranteed for the path-cover terms individually. Rank r alone is not a proof of a computational lower bound or a theorem on arbitrary unconstrained tournaments.

The archive's modulo-4 consequence H=1+2c_odd mod4 is correct. The claim that H mod6 determines the total odd-cycle count mod3 (or is determined by it) fails already at six sites, the first size allowing two disjoint nontrivial odd cycles. Two explicit row-mask tournaments are [8,9,3,52,7,23] with 11 odd cycles, no disjoint pair, H=23≡5 mod6; and [32,9,3,5,15,30] with 11 odd cycles, one disjoint pair, H=27≡3 mod6. The true mod6 read includes disjoint packing terms, not only the single-cycle count. No all-order sublevel connectivity or regular-only local maximum claim follows from the packing formula.

## 4. Exact small weighted check

For n=1..6, r=1..3, 12 independently seeded integer examples per (n,r), with U=V entries in {−1,0,1}, pick A_ij in {−2,−1,0,1,2}, define A_ji=(U_i·U_j)−A_ij. Independently enumerate all simple directed paths and odd cycles, then unordered path covers of at most r paths by least uncovered vertex, and disjoint odd-cycle packings by either leaving the least uncovered vertex unused or including it in an odd cycle. Compare the two coefficient expressions on every subset W. **4,536 exact subset checks** pass; negative weights and rank-deficient U were included.

Three archive lenses: [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), and [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342). Weil's [shared-endpoint rank-four seam](https://github.com/eliottcassidy2000/each-problem/commit/7654b2120640f257d2cdc23c76c243eac9f663b9) keeps a joint endpoint cover count; this result provides a separate exact determinant algebra for a weighted complement-rank seam. How the physical seam rank (as a transfer Hankel rank) relates to this algebraic r is an open question, not an identification. No Hardy, Chan–Pak, or Collatz resolution is asserted.
