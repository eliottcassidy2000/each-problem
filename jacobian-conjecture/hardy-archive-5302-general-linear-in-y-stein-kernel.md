# KPS S25: exact Stein quotient for every potential a(x)y+r(x), and repeated-root obstruction

Source [KPS S25](https://github.com/eliottcassidy2000/math/commit/920a6b615b312a08adbeb24588f2334bc577be9d), THM-5147 solves a(x)=x^(l+1). Extend to every nonzero polynomial a(x), with arbitrary r(x), by a local principal-part receiver. The general Image Conjecture already has known counterexamples; no new general conjecture or Keller counterexample claimed.

Let W=a(x)y+r(x) in C[x,y], T_x=partial_x-W_x, T_y=partial_y-W_y, M=im T_x+im T_y. Let alpha range over distinct roots of a. Then
```
C[x,y]/M ≅ direct sum_alpha C,
lambda_alpha(p(x)y^j)=j! Res_(x=alpha) p(x) e^-r(x) / a(x)^(j+1) dx.
```
In particular dimension is the number of DISTINCT roots, not total degree. For constant nonzero a the quotient is zero.

## Exact reduction
First quotient by T_y=partial_y-a(x). Define Phi(p y^j)=j! p/a^(j+1) modulo C[x], valued in C[x,a^-1]/C[x] (the direct sum of finite principal-part spaces at the roots). It kills T_y by direct differentiation. It is surjective by clearing denominators. Conversely if sum_(j<=J) p_j y^j maps to zero, multiply the rational relation by a^(J+1) and reduce modulo a: a divides p_J since J! is a unit. Use T_y(q y^J)=Jq y^(J-1)-a q y^J to reduce highest y degree, then induct (J=0 is immediate). Thus Phi has kernel precisely im T_y.

Under Phi, T_x becomes d/dx-r'(x), because the derivative of a^(-j-1) gives exactly -(j+1)a'/a^(j+2). On the principal-part component at alpha multiply by analytic unit e^-r, retaining only negative Laurent terms. This is an invertible linear map on finite principal parts (inverse e^r), and conjugates the induced operator to d/dx. The derivative's image consists of all principal parts with residue zero. Therefore the displayed residue functionals are an exact complete decoder, with no truncated polynomial search or external comparison theorem.

## Repeated-root theorem: M is NOT Mathieu-Zhao if a has any multiple root
Choose a root alpha of multiplicity d>=2 and write a=(x-alpha)^d A(x), A(alpha)!=0. Use interpolation to choose polynomial s(x) with s(alpha)=0 and
```
s(x) = r(x)-r(alpha)+log(A(x)/A(alpha)) mod (x-alpha)^d
```
where log is its finite Taylor jet (formal, only to order d-1). Also choose b(x) with b=1 mod (x-alpha)^d and vanishing at every other root of a (finite CRT). Put f=b(x)(a(x)y+s(x)), g=(x-alpha)^(d-1).

For all m>=0 the exact residue formula is
```
lambda_beta(g f^m)
 = m! Res_(x=beta) [g b^m/a * e^-r * sum_(l=0)^m s^l/l!] dx.
```
Likewise omit g for f^m. At every other root beta, b^m/a is regular for large m, so both kinds of residues vanish. At alpha, s(alpha)=0, so the finite exponential agrees with e^s modulo (x-alpha)^d for m>=d-1. The chosen jet gives e^(s-r)/a = e^-r(alpha)/A(alpha) * (x-alpha)^-d [1+O((x-alpha)^d)], and b^m preserves this jet. Its residue is zero because d>=2. Multiplication by g, however, yields residue e^-r(alpha)/A(alpha), nonzero, multiplied by m!. Hence f^m is in M for all sufficiently large m but gf^m is not. This proves the failure for every polynomial a with any repeated root, regardless of other simple roots or r.

For one simple root a linear, the change of variables (u=a(x), v=y+(r(x)-r(alpha))/a(x)) is an actual polynomial automorphism, with W=uv+r(alpha); this is the standard proved GMC(2) case. For squarefree a with multiple distinct roots, the dimension formula holds but this note does not settle Mathieu-Zhao. Repeated-factor obstruction cannot be applied by treating a simple pole as a double one.

## Named example and checks
Take a=x^2(x-1), r=x, alpha=0. Choose s=0, b=1-x^2, g=x: f=(1-x^2)x^2(x-1)y. At 0 the constant and linear Taylor terms of e^-x/(x-1) are -1 and0. Thus for every m>=1, lambda_0(f^m)=0 while lambda_0(x f^m)=-m!, and lambda_1 of both vanishes (b^m kills the simple pole). This is an explicit two-dimensional quotient counterexample, unlike the source's codimension-one monomial case. For a constant a, T_y spans the ring by triangular degree elimination; for a squarefree a, local residue basis distinguishes all roots. The proof is exact, not numerical.

## Dictionary
KPS S24 special-centre first hits ask for the correct charge/pole carrier; S247's integer gauge recovery is the parallel mechanism of quotienting first and testing remaining coordinates. S241 mixed prime phases similarly require independently owned local slots. S250's Gaussian statistic and Weil's latest named spectral anomalies are different from the exact residue functionals here. This is a primitive local-to-global CRT decomposition of a differential image, not a proof of absolute shtuka or JC(2).
