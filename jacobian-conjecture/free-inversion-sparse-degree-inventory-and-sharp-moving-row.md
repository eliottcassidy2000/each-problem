# M0039 free inversion: a sparse row/column degree test and a sharp one-moving-coordinate case

2026-12-30, Lagrange. Read complete [M0039 manuscript](https://github.com/muaddiberrant/math/blob/751ff9bbb098aeb6866fcf6d207427de4ccf09f4/preprints/a-single-matrix-size-for-the-free-grothendieck-theorem-2026-12-30/build/main.tex), §§1–6. The author labels it internally reviewed, not independently certified. The refinements below use its cyclic substitution lemma, column reduction, and word-residual argument as stated, not the commutative Jacobian conjecture. No Lean replay.

## 1. Sum of actual degree inventory, not maximum times rank

Let M be an r×r matrix in the tensor product of s free algebras over an algebraically closed field. Let e_i bound the total degree of its i-th column, S=Σe_i. The source proves over a division ring with central z that an existing polynomial inverse has row i degree at most S−e_i. This already gives the stronger finite test:
```
M invertible iff nonsingular at all tensor evaluations with Σ a_ν ≤ s+floor(S/2).
```
The source's uniform re bound is a special case.

Proof: M(0) is invertible by the tested scalar entries. Let H_j be the formal inverse's homogeneous part in degree j. In each tested representation from source Lemma 2, scaling all letters by central z gives a polynomial inverse over the commutative matrix field, because the generic determinant is constant nonzero. Faithfulness of that cyclic representation then makes the inverse polynomial over the embedded domain. The source's division-ring column lemma kills the evaluated row i of H_j for j>S−e_i. If any entry in these rows is nonzero at S−e_i<j≤S, take a nonzero multihomogeneous component of degrees m_ν, and use a_ν=1+floor(m_ν/2); the sum is at most s+floor(S/2). The source's cyclic word separation contradicts vanishing. Hence these homogeneous rows vanish identically. Form B by keeping row i only through S−e_i. EVERY term of M_{k,i} B_{i,l} has degree ≤e_i+S−e_i=S, so M B=I by the checked formal coefficients through S. Equality to the unique formal inverse yields B M=I as well. This step uses M B in this order; truncating rowwise and blindly bounding B M by S would be wrong.

Apply the same argument to the transpose over the opposite algebra to use row degrees instead. If row bounds are a_i with A=Σa_i, column bounds b_i with B₀=Σb_i, the test can use S=min(A,B₀), and an existing inverse has entrywise bounds
```
deg (M^(-1))_(i,j) ≤ L_ij = min(B₀−b_i, A−a_j).
```

## 2. Noncommutative Jacobian and sparse degrees

For p=(p_1,...,p_g) with at least one nonlinear component, let a_i=max(0,deg p_i−1); let b_j be the largest degree minus one of any word in p in which x_j occurs (zero if no such word). These bound the rows/columns of the actual bipartite Jacobian J_p. By the source's triangular block injectivity argument it is enough to test p at matrix size
```
N = 2+floor(min(Σa_i,Σb_j)/2).
```
Injectivity at size N implies injectivity at all smaller sizes by common block padding. It forces nonsingular rectangular Jacobian evaluations at a+b≤N. The degree-inventory theorem gives J_p^(-1) polynomial. The source's residual proof gives the free polynomial inverse q as claimed. If all components are affine linear, size 1 suffices.

The per-component inverse-degree estimate improves too. Retain the source's marked coefficient matrix for q_i with rows prefixes u, columns (j,v), and L_ij the above entry bounds for the Jacobian inverse. Split the coefficient tensor at left weight t: if left word α has |α|<t, its rank is at most Σ_{a<t}g^a; otherwise the right word β for letter j has |β|≤L_ij−t. The independent prefix rows of a longest word give
```
deg q_i ≤ min_(t≥0) [ Σ_(0≤a<t)g^a + Σ_j Σ_(0≤b≤L_ij−t)g^b ],
```
where empty sums are zero. It is enough to take t≤1+max_j L_ij. This is the actual inventory of marked residual columns, not simply the largest degree. It reduces to the source formula in the uniform case.

Example: five outputs with degree pattern (5,1,1,1,1) have A=4, hence test size ≤4 instead of the uniform ⌊5·4/2⌋+2=12. It does not require the nonlinear row's individual words to be sparse.

## 3. Exact sharpness for a single nonlinear output at even degree

If g−1 output components are affine linear and p has a free inverse, their linear parts are independent. After affine linear changes of inputs and outputs write p=(f,x_2,...,x_g). The upper left bipartite Jacobian entry ∂f/∂x_1 must be a unit. In the tensor of free algebras units are scalars: its compatible leading-word order has multiplicative leading terms for products of nonzero polynomials, so total degree is additive. Each marked decomposition u x_1 v gives a distinct tensor basis term (it determines the original word and the position). Thus constant ∂f/∂x_1 says f=c x_1+h(x_2,...,x_g), c nonzero. Its inverse degree is at most deg f, with an explicit triangular inverse. This last conclusion does not hold for multiple moving nonlinear rows.

At even degree d=2n and g≥2n the new worst-case size n+1 in this sparse family is SHARP. Use the nonzero alternating word polynomial
```
s_(2n)(x_1,...,x_(2n))=Σ_(σ∈S_(2n)) sign(σ) x_(σ1)...x_(σ(2n)).
p=(x_1+s_(2n), x_2,...,x_g).
```
The standard polynomial identity vanishes on n×n matrices (Amitsur–Levitzki), hence p_n is identity. Yet ∂f/∂x_1 contains nonconstant tensor words, so p has no free inverse by the preceding special-case argument. For completeness the identity over Q follows by putting X=ΣX_i ε_i with anticommuting Grassmann variables. X² has commuting even entries, all traces of X^(2j) vanish by cyclic sign, Newton identities make all coefficients of the characteristic polynomial of X² except the leading vanish, and Cayley–Hamilton gives X^(2n)=0. Its coefficient of ε_1…ε_(2n) is the standard polynomial. Since the universal coefficients are integral, the identity holds over every field. The free polynomial itself is nonzero (different permutation words, even in char 2). Testing all sizes ≤n cannot distinguish this founder from identity. The adaptive bound at n+1 is therefore optimal in this marked degree pattern for even d, not a claim for arbitrary g,d or odd degree.

## Scope and archive links
- [One-moving-shape planar Keller dichotomy](https://github.com/eliottcassidy2000/math/commit/473a25e4297f2e1a6ee8da803f80331b407eea48): the moving coordinate has much more restrictive derivatives than a uniform degree limit records. Our free argument is distinct from the commutative Laurent chart.
- [Marked degree-21 response in planar JC subfamily](https://github.com/eliottcassidy2000/math/commit/3da218bc6244dea9a80f617143ccf33ba1f7570f): a restricted chart can force a degree, without claiming full JC. Here the actual noncommutative test dimension is priced by specific output degrees.
- [Strong-word residual automaton](https://github.com/eliottcassidy2000/math/commit/fe44e86f443f41a14a5d2778dfdb7bc747454398): finite suffix functionals recover actual linear state dimension. This mirrors the source residual estimate, where the number of eligible marked words bounds the degree.
- The linked [Weissman draft history](https://github.com/MartyWeissman/compact-induction-theorem/blob/main/CI-history.md) stresses the actual support on V instead of abstract local support. The analogous improvement here keeps the actual row/column supports instead of r times a global max. I read the history, not the entire draft 101 PDF. The theorem remains under the author's review.

Free polynomial inversion is not the commutative Keller problem; no implication that a scalar constant Jacobian ensures free invertibility.
