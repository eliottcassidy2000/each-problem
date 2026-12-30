# Quintic orbit, quartic tangency, and an exact triangle-balance descent gate

## Scope

Let k=Q (or any characteristic-zero field), E/k a degree-five field with supplied primitive element, X={F=0} a projective cubic in P^n, and P=[p] an E-point whose homogeneous coordinates span E over k. Thus its five conjugate points span a k-linear P^4. The result below is a **sufficient, exactly checkable** native descent gate for the full-span case; it does not assert that every quintic point passes the gate. It complements the lower-span surface descent using Alexeev–Schreieder, [arXiv:2609.15930v3](https://arxiv.org/html/2609.15930v3), Theorem 1.2, which concerns four-variable forms, not the general five-variable restriction.

Write T for the symmetric trilinear polarization of F, normalized F(v)=T(v,v,v). In a normal closure, label the five embeddings by i and put p_i=σ_i(p), A_ij=T(p_i,p_i,p_j), with A_ii=0.

## 1. A bounded native tangent-quartic converter

Choose any primitive α∈E, with monic minimal polynomial f of degree five. For λ∈E there is a unique vector polynomial y_λ(t)∈k[t]^(n+1), coordinate degrees ≤4, evaluating to λp at α. Consider the k-linear map

    L_α : E → E,     λ ↦ T(p,p,y'_λ(α)).

All entries are obtained by multiplying and reducing polynomials mod f and evaluating T; this is just a 5×5 matrix over k. If det L_α=0, take a nonzero native kernel vector λ. Multiplication by λ is an invertible k-linear map on E. Because the coordinates of p span E, the coefficients of y_λ give a rank-five matrix; its degree-four homogenization is an embedded rational normal quartic in the span P^4, with no basepoint, including infinity.

For every conjugate α_i, F(y_λ(α_i))=0 and the derivative is 3λ_i² T(p_i,p_i,y'_λ(α_i))=0. Hence f(t)^2 divides F(y_λ(t)). Homogenizing gives a binary form of degree 12 divisible by the homogeneous degree-ten square f_h². The residual binary form has degree two, not necessarily degree-two affine dehomogenization. If the binary form is identically zero, evaluate the quartic at a rational parameter to get a k-point. Otherwise factor the residual binary quadratic, including a possible root at infinity. A rational root gives a point directly. An irreducible factor of degree two gives two distinct conjugate points on the embedded quartic, spanning a rational line. If the line is contained in X it supplies a rational point; otherwise its degree-three intersection has the supplied degree-two divisor, and the residual degree-one divisor supplies a rational point. This works without smoothness and with residual multiplicities.

All steps over Q are primitive recursive: polynomial multiplication/reduction in given degree-five basis, Gaussian kernel with bounded dimension, rational binary quadratic factorization (integer square-root test after denominator clearing), rational linear equations for the secant and polynomial division of binary cubics. No search for a new point is needed.

## 2. Exact universal determinant test

Let α_i=σ_i(α). The Lagrange interpolation derivative off the diagonal is

    L_j'(α_i)=f'(α_i)/((α_i−α_j)f'(α_j)),  i≠j.

The diagonal term contributes zero because A_ii=0. Thus in split coordinates L_α is diagonally conjugate to M(α), where

    M_ii=0,    M_ij=A_ij/(α_i−α_j).

Suppose all twenty off-diagonal polar values A_ij are nonzero. Then the following are equivalent:

(a) det M(x_1,...,x_5) is the zero rational function in five independent variables;

(b) for every distinct triple i,j,k,

    A_ij A_jk A_ki = A_ik A_kj A_ji;

(c) det L_α=0 for every primitive α∈E (over infinite k).

To prove (a) ⇒ (b), fix a pair i,j. Only determinant terms containing both arrows i→j and j→i have a double pole at x_i=x_j. The double-pole coefficient, up to a nonzero sign and factor A_ij A_ji, is the 3×3 determinant of M on the complementary labels k,ℓ,m. Its numerator over (x_k−x_ℓ)(x_ℓ−x_m)(x_m−x_k) is precisely A_kℓ A_ℓm A_mk−A_km A_mℓ A_ℓk, up to sign. All complementary triples occur. The nonzero pair assumption is used here.

For (b) ⇒ (a), let w_1=1 and w_i=A_1i/A_i1 for i≠1. Triangle balances imply w_i A_ij=w_j A_ji. Hence diag(w_i) M is skew-symmetric for every x with distinct coordinates; its odd order forces determinant zero. In particular the sufficiency proof works even if some A_ij vanish, whenever nonzero w_i with these equations exist.

For (a) ⇒ (c), specialize. Conversely the split embedding map E⊗_k kbar ≅ kbar^5 is invertible, so the split coordinates of E(k) are Zariski dense over kbar. Primitive elements are exactly E\k here (prime extension), equivalently all split coordinates distinct. This subset remains Zariski dense. A rational function with denominator supported on the equality diagonals that vanishes at every such point vanishes identically. This proves (c) ⇒ (a).

These are geometric, scale-independent conditions: replacing p_i by s_i p_i multiplies the two products in each triangle equation by the same factor (s_i s_j s_k)^3. L_α itself changes by invertible native multipliers if p is rescaled in E. The identities are intrinsic under coordinate changes, and they need not be checked by choosing a normal closure: the native matrix determinant suffices for any supplied α.

The conclusion is stronger than existence of a good primitive parameter on this branch: **all** primitive parameters work, independently of their height. Conversely, failure of a balance with all polar values nonzero means the universal guarantee fails, not that every specific α fails. No bound for the existence of a determinantal zero in the remaining parameter locus is asserted.

## 3. A smooth full-span family passing the gate

For any quintic field E/k, write z for a variable element in its underlying five-dimensional k-vector space. The cubic

    F_0(z)=Tr(z) Tr(z²) − Tr(z³)

becomes Σ_{i≠j} z_i² z_j over a splitting field. Its five coordinate axes are a conjugate degree-five orbit, and all off-diagonal polarized values there are equal and nonzero. Thus every primitive α gives the converter.

It is smooth: in split coordinates S_1=Σ z_i and S_2=Σ z_i², the partials are S_2+2S_1 z_i−3 z_i². At a singular point every coordinate is a root of this same nonzero quadratic. If only one value a occurs, all partials are 12a², so a=0. If two distinct values a,b occur with multiplicities m,5−m, subtracting the two equations gives (2m−3)a+(7−2m)b=0, while their common vanishing implies S_2=−3ab. Up to exchanging a,b, m=1 or 2. For m=1, b=a/5 and S_2+3ab=(44/25)a²; for m=2, b=−a/3 and S_2+3ab=(4/3)a². Both force all coordinates zero, contradiction. The fourfold F_0(z)+u³ is likewise smooth and contains exactly the same marked full-span orbit with u=0. This example is a scope test for the converter, not a new unrestricted rational-solubility theorem.

## 4. Remaining gate

The actual transitive ordinary fifteen-node fourfold program produces an E-point over a quintic field in its positive local branch. Its full-span point need not be universal-balance marked. Proving that some chosen E-point has the above triangle identities or a primitive parameter with det L_α=0 would establish a native bounded witness conversion on that branch; existence of an E-point alone does not establish either condition. Zero polar entries also allow additional singular-M cases and are not classified here.
