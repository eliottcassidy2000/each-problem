# One mixed ruling: exact tame Keller normal form

Work over a characteristic-zero field. Normalize the common-direction two-jet chart to
```
F=(f(x) z²+g(x,y) z+P(x,y), z²+Q(x,y), z+R(x,y)),   f nonconstant.
```
Here the lower ruling g is an arbitrary two-variable polynomial. Every Keller map in this chart is a tame polynomial automorphism. The second ruling can genuinely be mixed, and the first ruling need not be affine in R. This answers the one-mixed case of [Riemann's separated-ruling question](https://github.com/eliottcassidy2000/each-problem/commit/97fc3a11fe7b3635d55f610e7db1e1954930eaf6). It does not classify the chart when both ruling polynomials are genuinely mixed in every polynomial coordinate frame.

## Four coefficient equations in the output-height frame

Put W=z+R, H=Q+R², J=g−2Rf and K=P−Rg+R²f. Then
```
U=fW²+JW+K;   V=W²−2RW+H.
```
With the plane bracket {A,B}=A_x B_y−A_y B_x, the four determinant equations are
```
{f,R}=0;  {f,H}=2{J,R};  {J,H}=2{K,R};  {K,H}=κ ∈ field*.
```
The first forces R=R(x).

If R is constant, the second forces H=H(x). The fourth forces H' and K_y to be nonzero constants, and the third then forces J=J(x). Given V,W recover x affinely from H=V−W²+2RW, then recover y affinely from U and z=W−R. Thus this branch is triangular in the adapted order.

## Nonconstant R: complete classification

Over the rational function field in x, the second and third equations integrate in y to
```
u=f'/R',       J=j(x)−uH/2,
v=j'/R', w=u'/R',      K=k(x)−vH/2+wH²/8.
```
H has positive y-degree because otherwise the second and third equations force J,K independent of y, contradicting κ≠0. Now the fourth equation is
```
H_y [ k'−v'H/2+w'H²/8 ] = κ .
```
Both factors here are polynomials in y over the rational function field in x. Thus H has y-degree one and v'=w'=0. In particular v,w are field constants. Since K,H are genuine polynomials, the expression for k shows k is polynomial. Therefore k'H_y=κ forces both k' and H_y to be nonzero field constants, not just nonzero rational functions. The coefficient of y in J now shows u is polynomial, and the constant term gives j polynomial. Integrate with respect to x to obtain, for field constants a,b,c,d,e,t and λ,τ nonzero,
```
f=aR²+bR+c; H=λy+h(x);
J=−(aR+b/2)H+dR+e;
K=aH²/4−dH/2+τx+t; κ=λτ.
```
R and h are arbitrary univariate polynomials, subject to the stated nonconstancy. These conditions are sufficient as well by the inverse below.

## Literal elementary inverse

Put D=V−W². The above expressions reduce exactly to
```
D=H−2RW,
U=τx+t+cW²−(b/2)DW+eW+(a/4)D²−(d/2)D.
```
Recover x affinely from U holding D,W fixed, then y=(D+2R(x)W−h(x))/λ and z=W−R(x). This yields elementary substitutions in both directions (and the target shear V↔D).

For an integral-coefficient witness take R=x, H=y, a=4, τ=λ=1, and other constants zero. Then f=4x² and g=8x³−4xy, with Q=y−x² and P=x+y²+4x⁴−4x²y. Its determinant is one and U=x+(V−W²)². In particular merely allowing a mixed derivative in g does not leave the tame stratum. The same proof applies if R is a polynomial coordinate, even with both scalar rulings visibly mixed in the original variables: choose a polynomial coordinate complement to R and use {f,R}=0 to make f univariate. In the new coordinates determinant changes by a nonzero scalar.
