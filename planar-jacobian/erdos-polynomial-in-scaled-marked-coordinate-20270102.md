# A polynomial of a scaled marked coordinate: full Keller component classification
2027-01-02. Complements Hadamard's external-coefficient separated-polynomial result and the [proper-power monic submersion stratum](https://github.com/eliottcassidy2000/each-problem/commit/8bb42d7726ef51a029f513d24c6b3ef81421b580). The variable coefficients here are internally tied by composition, not by a common outer coefficient.

Let h,Q,P in C[X], h nonzero, P nonconstant. Consider
f(x,y)=Q(x)+P(h(x)y).
If deg P>=2, f admits a polynomial Jacobian mate iff h is a nonzero constant and Q is affine nonconstant. If deg P=1, the same holds except Q can be arbitrary. This persists with P(h(x)y+r(x)) whenever r(x)=h(x)s(x)+c for polynomial s and constant c, by the triangular shear y->y+s(x) and translation of P's argument. No unrestricted planar Jacobian result.

## 1. Critical-point gate for deg P>=2
Fix a root v0 of P'. If Q'(x0)=0 and h(x0)!=0, choose y0=v0/h(x0); both partial derivatives of f vanish. If h(x0)=0 and Q'(x0)=0, choose y0=0 and again both vanish. A Keller component is a submersion, so Q' has no complex root and is a nonzero constant a. Write Q(x)=a x+b.

Let v=h(x)y. Over C(f) the rational generic-fiber field is C(f)(v): x=(f-b-P(v))/a, y=v/h(x). With Jacobian convention J(f,g)=f_x g_y-f_y g_x, one has J(f,v)=a h(x). Thus a mate would require, holding f=t constant,
dg = dv/[a h((t-b-P(v))/a)].
A rational differential with a rational primitive has zero residue at each finite pole. We show that if h is nonconstant, the displayed differential necessarily has a nonzero residue (over the algebraic closure of C(t)).

## 2. All roots and multiplicities of h handled at once
Choose a root x0 of h of multiplicity e>=1, and write h(x0+u)=u^e H(u), H(0)!=0. Choose any inverse branch V(s) of P at infinity, so P(V(s))=s. Because B=deg P>=2, it has a convergent Puiseux expansion at infinity
V(s)=A s^(1/B)+O(1), A!=0,
with powers descending in steps of 1/B. In particular for every finite j>=0,
V^(j+1)(s)=A (1/B)(1/B-1)...(1/B-j) s^(1/B-j-1)(1+o(1)),
whose leading constant is nonzero. This follows by inverting the monic-leading-root local analytic parameter at infinity, or by formal Puiseux inversion; termwise differentiable in this germ.

On the sheet near x=x0, put s=t-b-a x0 and v=V(s-au). The residue at u=0 is
(1/a) [u^(e-1)] H(u)^(-1) (-a)V'(s-au)
= -(sum_(j=0)^(e-1) Hinv_(e-1-j) (-a)^j V^(j+1)(s)/j!),
where Hinv_l is the l-th Taylor coefficient of H^-1. Choose the least j for which Hinv_(e-1-j)!=0; such a j exists because Hinv_0!=0. The associated Puiseux leading exponent 1/B-j-1 strictly exceeds every leading exponent from larger j, and its coefficient is nonzero. Hence this residue is not the zero algebraic function of t. Since P'(v)!=0 for generic t, u is an actual local uniformizer and the residue obstruction is literal, not a formal choice of a nonphysical branch. Thus no polynomial (indeed no rational generic-fiber) mate exists if h has any root. Over C this forces h constant.

Conversely if h constant and Q affine nonconstant, g=y/a has J(f,g)=1 and f is a triangular coordinate.

## 3. Linear P
Absorb constants and scale into h,Q to get f=Q(x)+h(x)y. Given a polynomial mate g of y-degree m>=1, its top coefficient h_m(x) obeys m h' h_m-h h_m'=0, since the coefficient of y^m in the bracket must vanish. Thus h_m=C h^m (divide by h^m in C(x), derivative zero). Subtract C f^m from g without changing the bracket, reducing y-degree. Iterate until g=g0(x), where J(f,g)=-h(x)g0'(x). If the bracket is 1, both factors are units and h is a nonzero constant. Conversely that case admits g=-x/h for arbitrary Q. This proof handles repeated-root h even when a rational primitive on a generic fiber might exist.

The genuine new family has several distinct y powers with x-coefficients proportional to different powers of h, rather than sharing one outer coefficient. It still leaves independently varying coefficients, and scaled coordinates with a nontrivial remainder r modulo h, outside the stated theorem.

Three archive lenses: [marked valuation tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). Exact proof by residue and coefficient reduction, not a new Lean kernel replay.
