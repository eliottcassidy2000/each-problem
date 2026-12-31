# The repeated-root case of the linear-in-y mixed Keller carrier is also impossible

In the common-direction two-jet chart let R=ψ(h) with ψ nonconstant and h=A(x)y+B(x). If A is constant and nonzero, h is a polynomial coordinate and the [tame coordinate-carrier normal form](https://github.com/eliottcassidy2000/each-problem/commit/ae468e3cf9486bcbdfb6c42fd11bc29806711098) applies. If A is nonconstant, there is no Keller completion, in any degree. The [rational-mate obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7360c65f8ccd1c14053c616102c790ea8f158640) leaves only A a pure power of one linear factor of exponent d≥2. Here is the polynomial exclusion of that final branch.

Extend the ground field if needed, translate the root, and rescale y to assume A=x^d. Use the earlier bracket notation H,J,K. There are rational functions l,v,w in h with
```
K=l(h)−v(h)H/2+w(h)H²/8,
G=l'(h)H−v'(h)H²/4+w'(h)H³/24,
{h,G}=κ.
```
At fixed h write t=1/x. Since {h,G}=−x^d ∂G/∂x, this gives G=κ t^(d−1)/(d−1)+constant(h). In the rational field k(h)(t), a rational H cannot have a finite pole: the nonconstant polynomial in H giving G would inherit it. Thus H is a polynomial in t over k(h). Differentiating that composition in t shows H_t divides a nonzero monomial. Consequently
```
H=α(h)t^m+β(h), m≥1, and m·deg_H G=d−1.
```
The coefficients α,β are polynomial in h, since both H and K, on substituting y=(h−B(x))/x^d, are Laurent polynomials in x with coefficients in k[h].

If deg_H G≥2, then 2m≤d−1. Both H and K have Laurent t-degree at most 2m<d, with coefficients polynomial in h. On returning to x,y, each term involving y in any such expression is divisible by x: evaluating a polynomial coefficient at h=B(x)+x^d y instead of at B(x) introduces an x^d factor, and the maximal denominator is x^(2m). Hence H_y and K_y vanish on x=0, contrary to {K,H}=κ.

If deg_H G=1, then m=d−1 and v'=w'=0. Thus v,w are constants, and l(h) is polynomial in x,y because K,H are. Specializing x=1 (where h is affine in y) shows l itself is polynomial in h. Now {K,H}=l'(h){h,H} and {h,H}=mα(h). But x^m H=α(h)+x^mβ(h) evaluated at x=0 gives α(B(0))=0. Hence the bracket vanishes at x=0. Again impossible.

Only this linear-in-y primitive carrier is classified; no assertion is made for arbitrary mixed h or about the general Jacobian conjecture.
