# All odd inert local ambient points for equivariant physical rank two, without balance

This completes the odd residue characteristic determinant-cancellation case left by [the integral unimodular lemma](https://github.com/eliottcassidy2000/each-problem/commit/d124f275082cd452c669f561b090e4551d716029), and removes the balanced hypothesis from the [prior odd inert z=1 theorem](https://github.com/eliottcassidy2000/each-problem/commit/20a91051ae1a367d67b9c87c0dd6e23b43acb471) at the cost of choosing an adapted z. It is a local theorem; the graph norm section need not have a local point, and no global or quintic descent is asserted.

**Theorem.** Let E be a finite extension of Q_p for odd p, K/E the unramified cyclic cubic extension, and V an invertible E-equivariant 3×3 matrix in the named cubic-coordinate splitting. Let B map q to the opposite offdiagonal entries of V^T O(q)V (the unsigned complementary cofactor map), and D map q to half the diagonal entries. Suppose D is invertible and rank B=2. Then the physical parent
```
F(x,z)=N(x)+Tr(x q(z))+κ[Tr(z Bq(z))+2N(z)],
q(z)=D⁻¹(z²), κ=2/det V,
```
has a smooth E-local point. No balance, squareclass, full-spark residue, or graph-point premise is needed. In the determinant-cancellation case a native z is selected as a unit square root.

## 1. Equivariant normalization respects the actual parent

For diagonal row and column scalings V'=R V S with conjugate entries r_i,s_i from K*, put q'_i=q_i/(r_j r_k), z'_i=s_i z_i, x'_i=x_i/r_i. Then V'^T O(q')V'=S V^T O(q)V S, so the three diagonal equations match and B'q' has opposite entries s_j s_k (Bq)_i. Since det V'=N(r)N(s)det V, direct substitution yields F'(x',z')=F(x,z)/N(r). Thus these are genuine native invertible changes of coordinates, preserving rank, point existence and smoothness. In particular scale all entries by a common power of a uniformizer to make V integral with at least one unit entry. Cyclic equivariance ensures every row and column then has a unit entry: their entries are cyclic Galois shifts of each other.

If det V is a unit, the [unimodular lemma](https://github.com/eliottcassidy2000/each-problem/commit/d124f275082cd452c669f561b090e4551d716029) supplies a smooth point with z=1. We handle the remaining positive determinant valuation.

## 2. A determinant cancellation cannot leave rank two in residue

Write bars for reduction in the unramified splitting residue field k3/F_Q. Since det V nonunit and some entry unit, rank Vbar is either one or two. Suppose it is two. Factor
```
Vbar_ij = r_i · c_j
```
with r_i=(a_i,b_i), c_j=(p_j,q_j) binary row/column factors from any rank-two factorization. None of the factors is zero (each row/column has a unit entry). For complementary rows k,l define
```
R_i=(a_k a_l, a_k b_l+b_k a_l, b_k b_l);
```
define C_j similarly for complementary columns. The unsigned cofactor matrix, with transpose according to the q-coordinate convention, factors exactly as
```
Bbar = R diag(2,1,2) C^T
```
up to that harmless transpose, by expanding Vbar_km Vbar_ln+Vbar_kn Vbar_lm. The three rows of R encode the complementary products of three binary linear forms. If their three projective linear forms are distinct, these three products are linearly independent: evaluate a putative relation at the zero of each omitted form, where exactly its complementary product survives nonzero. Thus det R=0 iff two nonzero underlying projective forms are proportional. The same holds for C. Since the residue characteristic is odd, diag(2,1,2) is invertible. Rank B=2 implies det Bbar=0, so one pair of the binary row factors or one pair of column factors is proportional. By the rank-two factorization this gives proportional rows or columns of Vbar itself.

The residue cyclic Galois action simultaneously rotates the row and column labels. Applying it to a proportional pair of rows produces the other two proportionalities; all rows are nonzero. So all three are proportional, contradicting rank two. The same argument applies to columns. Hence Vbar has rank exactly one.

This proof handles vanishing entries of Vbar automatically: no normalization of a zero entry is used. At residue characteristic two the middle diagonal factor no longer invertible, so this is specifically an odd-prime separation.

## 3. Adapt the native base point to the rank-one residue

A rank-one equivariant residue matrix represents an F_Q-linear map k3→k3 of rank one. By nondegeneracy of the finite-field trace pairing it has form
```
z ↦ a Tr(bz)
```
with a,b∈k3*; in split coordinates its entries are a_i b_j (conjugates). Choose unit lifts of a,b to K and apply the equivariant row and column scaling by their reciprocals. This makes every entry of V congruent to 1. It does not change integrality or determinant valuation.

Now choose q∈O_K with Tr(q)≡1 modπ, possible because the finite-field trace is surjective (including residue characteristic three). The diagonal comparison D reduces to the all-ones matrix, because each of its entries is a product of two entries V≡1. Thus Dq≡1 in K. By odd-characteristic Hensel there is a unit z∈O_K with z≡1 and z²=Dq. As D is invertible over E, q(z)=q exactly. The cofactor map B reduces to twice the all-ones matrix, so Bq≡2. Therefore
```
Tr(z Bq)+2N(z) ≡ Tr(2)+2 = 8,
```
a unit in every odd residue characteristic. Even at residue characteristic three the equality has residue 2, nonzero. In particular c(z)=κ[Tr(zBq)+2N(z)] has valuation −v(det V).

Finally the rank-two kernel gives a valuation divisibility without any gauge assumption. Choose nonzero k∈ker B in the actual field K. Then V^T O(k)V is diagonal with three conjugate entries w_i. The determinant is nonzero since det O(k)=2N(k), so w is a nonzero native field element, and
```
N(w)=2(det V)^2 N(k).
```
Since K/E unramified cubic, valuations of norms are multiples of three, and at odd p the valuation of 2 is zero. Hence ℓ=v(det V) is divisible by three. In the remaining case ℓ=3n>0. Set x=π^(−n)y and multiply F(x,z) by π^(3n):
```
N(y)+π^(2n) Tr(yq)+π^(3n)c(z)=0.
```
The trace coefficient is divisible by π because q integral and n≥1; the constant is a unit by construction. Reduction is a prescribed nonzero norm over k3/k, hence has a smooth point by norm surjectivity and the nonzero derivative of norm at a nonzero vector (trace pairing). Hold the other two coordinates fixed and lift along a nonzero partial derivative by Hensel in the normalized equation. Undo the scaling and the unit gauges. This yields an actual smooth parent point over E.

## Scope

The proof handles **every odd unramified inert local place** of an equivariant physical rank-two chart with invertible D, including unbalanced and determinant-cancellation cases, and without needing the graph to be smooth or soluble. It constructs a native adapted z rather than requiring the z=1 slice. The balanced dyadic theorem still covers all balanced dyadic places, and the integral-unimodular lemma covers arbitrary good dyadic gauges. Unbalanced dyadic determinant cancellation and ramified cubic extensions are separate. The tame ramified counterexample already shows ambient local solubility can genuinely fail in ramified places. Even everywhere local solubility requires a distinct global point theorem and does not automatically solve the user's rational-solubility or quintic descent problem.
