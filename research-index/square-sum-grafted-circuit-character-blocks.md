# Grafted square-sum circuits: hidden character blocks and one-mark trace

Extend the [bare finite-field circuit trace](https://github.com/eliottcassidy2000/each-problem/commit/3620502ac1149a2f62be29b873f83574e9242765). For odd p let t=1/p, h=(p−1)/2, K(x,y)=p^(-1)# {u:u²=x+y} except K(0,0)=0. A rooted tree attached to a circuit vertex produces the diagonal weight D=diag(z,s,n) by zero/square/nonsquare class. The trace of D_1 K ... D_r K counts the normalized primitive finite-field configurations on a cycle with these grafts. The weight does not change the cycle closure rule.

Let H be the group of nonzero squares acting by simultaneous dilation. K and every graft weight commute with H. Its trivial summand gives the usual three-state block. Each nontrivial multiplicative character of H occurs twice, once on each nonzero square class; on that two-dimensional space,
```
K_χ = [[a_χ,b_χ],[conj(b_χ),−a_χ]],  a_χ real,
a_χ²+|b_χ|²=t,
D_i = diag(s_i,n_i).
```
Indeed K is symmetric; multiplication by a fixed nonsquare exchanges the two classes and complements the within-class kernel to the constant matrix with entries 2t (also when the sum is zero). Hence the two diagonals sum to zero off the trivial character. The rank-one zero-edge deletion disappears there. Q²=tI+(1−t)Π for the unconstrained matrix Q, by counting (u−v)(u+v); therefore K_χ²=tI. Rephase each character block once to take b_χ≥0. Thus *arbitrary* graft weights on a fixed circuit need only one real number a_χ per hidden character, rather than an independent phase per graft. In particular a repeated graft uses the quadratic λ²−a_χ(s−n)λ−tsn, by taking trace and determinant of DK_χ.

## One graft, exact difference from the three-state trace

Write ε=(2/p), the Legendre symbol. With only one marked vertex of weight (z,s,n), hidden contribution is
```
r even: t^(r/2) (h−1)(s+n);
r odd:  t^((r+1)/2) (s−n)(1+h ε).
```
For even r use K_χ^r=t^(r/2)I. For odd r sum tr(DK_χ)=a_χ(s−n). The full square-to-square block has trace ht(1+ε), since each diagonal entry tests 2x at a square x. Its trivial Fourier term has row sum t(h−1): this follows from the three-state transition, or from counting u²−y=1 with y a nonzero square via (u−v)(u+v)=1 and excluding v=0. Therefore the hidden sum of a_χ is t(1+hε). Checked against full integer matrices and the three-state quotient in 1,620 cases (ten primes through 31, lengths 1 through 9, 18 diagonal weights).

A length-two pendant path has s−n=−2t². It already makes the odd hidden trace nonzero for every p≥5 and gives the sign −(2/p). Directly attached leaves have s=n, and any number of such leaves at arbitrary vertices still leave odd hidden traces zero. No assertion is made about integer-cycle asymptotics.

## Three archive lenses

- [Cyclic voltage lift](https://github.com/eliottcassidy2000/math/commit/82cbba7857355729633a1439b2285814eff64ea3): use the symmetry character of a closed return, not open walk multiplicities.
- [Paley trace-row erasure](https://github.com/eliottcassidy2000/math/commit/19121b25b78d3273e07dcd012cac430e89f2b7d5): a named diagonal trace reads otherwise hidden data; the one-graft mark does exactly that here.
- [No-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): quotient preservation is distinct from losing an orthogonal mode.
