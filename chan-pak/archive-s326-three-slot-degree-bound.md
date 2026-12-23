# S326: a three-slot degree bound and the first formal blind direction

[Source: the literal two-slot collision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/NEXT_SLOT_COLLISION.md).

For two tournaments of the same order n, write D=Q_B−Q_A for their difference of full slot polynomials. If they agree at z=1,…,s, then
```
D(z) = z^δ ∏_(j=1)^s(z²−j²) · R(z²),
δ=1 for odd n, δ=2 for even n.
```
Here R is an integer polynomial; if nonzero it has degree at most (n−2−δ−2s)/2. The common empty-packing leading term cancels; remaining exponents have the parity of n and positive minimum δ. Each ±j root forces the corresponding monic quadratic factor. Factoring the minimum and the common parity proves the claim over ℤ. In particular the first s positive slot evaluations determine the entire polynomial whenever n<2s+δ+2.

At s=3 this makes H,Q₂,Q₃ sufficient at every order through eight, and the first formal blind direction occurs at n=9 as z(z²−1)(z²−4)(z²−9). One more read at 4 determines its coefficient; its size there is 4·15·12·7=5040, so any actual order-nine pair with matching first three reads must differ at the fourth by a multiple of 5040. At n=10 it is a multiple of 20160. This is an arithmetic necessary condition and a complete polynomial decoder in these orders, not evidence of a physical pair with such a difference. The archived order-eight pair demonstrates why a third read can already be needed. Uniform contexts see only the polynomial, not the identity of an actual graph with that polynomial.
