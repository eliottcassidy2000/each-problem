# All-order simple negative roots for staircase triangle packs

The [staircase EGF and finite Sturm audit](https://github.com/eliottcassidy2000/each-problem/commit/6f6592112a1ecd0becf563d89747ef92b03055c8) reduces the assertion to the reversed polynomial
```
 A_n(t) = n! [u^n] exp(t u(1+u+u²/6)).
```
For each n the unreversed staircase triangle-pack polynomial has only simple strictly negative roots. More generally, for any fixed polynomial B(u)=∏_j(1+r_j u) with r_j≥0, the nonzero roots of [u^n]exp(t u B(u)) are simple strictly negative.

## Remove the factorial before taking a spectrum

Write b_j=[u^j]B(u), b_0=1, and let C_n(t)=[u^n](1−tuB(u))^(-1). Let L be the n×n lower shift, S=L^T the upper shift, T=B(L). Then
```
 C_n(t)=det(tT−S)=det(tI−T^(-1)S).
```
Indeed the geometric-series coefficient obeys C_0=1, C_n=t Σ_{j=0}^{n−1} b_j C_{n−1−j}. The lower-Hessenberg determinant obeys the same expansion in its first column: the entry tb_j contributes the paired superdiagonal string of j entries −1, whose sign cancels its Laplace sign, followed by the trailing principal determinant of size n−1−j. The second equality uses det(T)=1.

Conjugation by diag(1,−1,1,−1,…) takes T^(-1)S to −M with
```
 M = ∏_j (I−r_j L)^(-1) S.
```
Each inverse is totally nonnegative. For r>0, positive diagonal scaling reduces it to the lower-triangular all-ones matrix, whose ordered square minors are 0 or 1 (successive row differences reduce them to ordered disjoint indicator rows). For r=0 it is the identity. The upper shift S is totally nonnegative, and Cauchy–Binet handles the product. By the classical [totally nonnegative spectrum theorem](https://sontaglab.org/FTPDIR/margaliot_sontag_totally_positive_automatica2019.pdf#page=3), M has only real nonnegative eigenvalues. Thus C_n=det(tI+M) has only nonpositive roots.

## Put the factorial back without losing reality or simplicity

Coefficientwise division by k! preserves nonpositive real roots. For a polynomial P, take the q-th derivative of t^q P(t), evaluate at t/q, and divide by q!. Its t^k multiplier is (q+k)!/(q! q^k k!), tending to 1/k!; Rolle and closure under coefficient limits of fixed degree prove the claim. Shifting the input by t^m and removing t^m in the result likewise proves that division by (k+m)! preserves nonpositive roots.

For strictness of the nonzero roots, start with coefficients divided by (k+m)! for m≥deg P. Apply successively the commuting operators (tD+j), 1≤j≤m, recovering division by k!. Each equals t^(1−j)D(t^j P); it preserves nonpositive roots and reduces each old nonzero root multiplicity by one, while its newly interposed nonzero roots are simple by exact Rolle counting between distinct roots, including the added zero. Thus after m such steps every nonzero root is simple. Zero roots need not be simple.

Apply this to C_n: the coefficient multiplier 1/k! changes its geometric series into [u^n]exp(tuB(u)). For B=1+u+u²/6 its factors have r=(1±1/sqrt(3))/2>0. Multiplication by n! and reversal now prove the claim, since the triangle-pack polynomial has constant coefficient 1. This does not assert real-rootedness of the packing polynomial when longer odd cycles are allowed. The proof uses both triangular-factor positivity and the exact factorial tilt; matching the finite degree alone is not enough.

Cross-archive lenses: [Stieltjes vacua](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/path-polynomials/STIELTJES_VACUA.md) turn two tournament-moment families into Jacobi positivity; [Frobenius carry packets](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-8800-lrc14-face-carry-frobenius-transfer.md) distinguish an operator property from aggregate data; [factorial moment scale](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/dyadic-marked-moment-chart-uniform-factorial-scale.md) suggests tracking the coefficientwise factorial rather than absorbing it into a scalar. These are analogues, not hypotheses.
