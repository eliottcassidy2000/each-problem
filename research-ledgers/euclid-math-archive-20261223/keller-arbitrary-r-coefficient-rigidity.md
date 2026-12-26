# An arbitrary polynomial coefficient of r is automatically constant in characteristic zero

This answers the [next step after the normalized Keller classification](https://github.com/eliottcassidy2000/each-problem/commit/a9924cc017d76f59204f436e12909501141d42f0). Fix m≥2, s=xy, r=x^m z, and
`F=(z A(s)+y^m B(s), y g_1(s)+x^(m−1) z G(s), x(h_0(s)−D(s)r))`.
Over characteristic zero, if det JF is a nonzero constant, then either D=0 and F is a polynomial automorphism of the triangular type described below, or D is a nonzero constant. In the latter case the normalized result gives m=2 and its stated left-right equivalence after scaling the r coefficient. This is only this weighted z-affine family.

Work over an algebraic closure for valuations. Put U=s g_1, V=s^m B, h=h_0−D r; the normalized quotient coordinates are P=h(U+rG), Q=h^m(V+rA). On x≠0 the coordinate change (x,y,z)→(x,s,r) has determinant x^(m+1); (a,b,c)→(c,bc,ac^m) has determinant −c^(m+1). Thus J_(s,r)(P,Q)=−K h^m, where K=det JF. Equivalently, with u=U+rG and v=V+rA,
`h J(u,v)+u J(h,v)+m v J(u,h)=−K`. At the origin A(0), g_1(0), h_0(0) are nonzero by K≠0.

## 1. The case D=0

Here the coefficient of r is h(G' A−G A')+(1−m)h'AG, so G=γ A h^(m−1) for a constant γ (including G=0). The constant coefficient is then `A[(hU)'−γ(h^m V)']=−K`. Hence A is constant, and hU−γ h^m V is a nonzero scalar multiple of s. Since h(0)≠0 and h divides s, h is constant. It follows that g_1(s)=C+γ h^(m−1)s^(m−1) B(s) with C≠0. Indeed the output b−γ h^(m−1) x^(m−1) a equals C y, where x=c/h is already known, and then z=(a−y^m B(xy))/A. Thus these maps are automorphisms.

## 2. Rational b-system for D nonzero

Use coordinates (s,h) over the function field and define
`a=A/D, g=G/D, φ=U+h_0 g, ψ=V+h_0 a`.
(The lowercase a here is the quotient coefficient, not the first output.) Then P=h(φ−hg), Q=h^m(ψ−ha). Since the coordinate determinant r→h is −D, the normalized equations become
```
 φ ψ'−m φ'ψ=−K/D,
 (m+1)a φ'−φ a'+m ψ g'−2g ψ'=0,
 2g a'−(m+1)a g'=0.
```
If G=0, the second equation gives a'/a=(m+1)U'/U. At s=0, U has a simple zero while a has order at most zero, contradiction. So G≠0.

## 3. What a zero of D would look like

Take α with D(α)=0 of order d. Writing A,G orders A_ord,G_ord, the last equation gives
`2(A_ord−d)=(m+1)(G_ord−d)`.
At least one of A,G is nonzero at α: otherwise the direct quotient identity at r=0 vanishes, since D=0. Thus both a and g have poles, of orders k_a=(m+1)k_g/2 and k_g>0, with one pole of order d.

If h_0(α)≠0, then φ,ψ have these same poles and the first equation has leading coefficient proportional to m k_g−k_a≠0. The pole order on its left is k_a+k_g+1>d, impossible. In particular D(0)≠0. If h_0(α)=0, specialize the direct quotient identity at s=α:
```
 (h_0'(α)−D'(α)r) [(UA−mVG)(α)+(1−m)(AG)(α)r] = −K.
```
Both factors must be nonzero constants in r. So h_0 has a simple zero, d≥2, and AG=0 at α. The valuation relation excludes G being a unit there (it would force A_ord<0), so A is a unit. Put k=k_g=2d/(m+1). If k>2, the poles of φ,ψ are k−1,d−1, and their Wronskian has leading coefficient proportional to m(k−1)−(d−1)=(m−1)(k/2−1)≠0. Its pole d+k−1>d is impossible. Thus k=1 or 2.

## 4. A new exact invariant eliminates the remaining root cases

Put F_0=φ/g and V_0=ψ/a, and J=(m+1)F_0−2V_0. Dividing the middle equation by ag and using the last equation gives
`J'+(g'/2g)J=0`, hence **g J² is a constant**.
At s=0, G(0)≠0 by the valuation relation and D(0)≠0, and F_0(0)=V_0(0)=h_0(0). Thus J(0)=(m−1)h_0(0)≠0, so the constant is nonzero. At a root of D, both F_0=h_0+U/g and V_0=h_0+V/a vanish. The option k=1 makes gJ² vanish, impossible. Every root of D would therefore have k=2, d=m+1, a pole of order one in u_0=1/J, and h_0 a simple zero.

Write g=γu_0², a=α_0 u_0^(m+1), t=u_0 F_0. Then u_0 V_0=((m+1)t−1)/2. The first equation simplifies exactly to
`[m−(m²−1)t] t' = C/A`, with C≠0.
At roots of D, t is regular because u_0 has only a simple pole and F_0 vanishes. At any root of A, coprime to D, let q≥1 be the zero order of u_0. Since t=h_0 u_0+U/(γu_0), its pole order b is at most q, and the displayed identity forces 2b+1=(m+1)q. For m>2 this is impossible. With no roots of A and no finite poles of t, the same identity would equate the derivative of a nonconstant quadratic in a polynomial t to a constant; impossible (constant t is impossible too).

For m=2 every root of A has q=b=1. Let Q be their number. If Q=0 the preceding polynomial contradiction still applies. As 1/A decays like s^(−3Q), t must have a finite limit t_inf at infinity. If t−t_inf has vanishing order j, then j≤Q (the sum of its simple finite pole orders); the left side has decay order either j+1 or 2j+1. Therefore 3Q≤2Q+1, so Q=1 and t is Möbius of the form t_inf+c/(s−β), c≠0. At any root of D, U=γu_0(t−u_0 h_0) and V=α_0u_0^m(((m+1)t−1)/2−u_0 h_0) are regular. Their brackets must vanish there, requiring t=1/(m−1)=1. But U(0)=V(0)=0 and u_0(0)≠0 also force t(0)=1. A nonconstant Möbius function takes this value at only one point, and 0 is not a root of D. Contradiction. Thus D has no roots and is constant. This finishes the characteristic-zero classification.

## Positive characteristic sanity check

The conclusion depends on characteristic zero. In characteristic p>0 choose d≥1 with p | (m+1+d); take D=s^d and F=(z,y,Hx−x^(m+1+d)y^d z) with H≠0. This fits the ansatz with A=1,g_1=1,B=G=0,h_0=H, and its determinant is the constant −H because the high x exponent is divisible by p. Its generic degree m+1+d is separable. This is a simple Frobenius escape; not a characteristic-zero counterexample or a claim about unrestricted Keller maps.
