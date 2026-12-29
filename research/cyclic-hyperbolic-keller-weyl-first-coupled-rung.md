# The first coupled cyclic Keller and Weyl rung is explicitly invertible

Let a primitive mth root, m>=3, act by (x,y) -> (zeta x,zeta^(-1)y). Suppose the complex polynomial pair (P,Q) is equivariant with respective charges +1,-1 modulo m, has degree at most m+1, and nonzero constant Jacobian. Up to interchanging the roles of x and y together with the components, it is a diagonal map or one diagonal shear, except at m=3 where there is also the two-shear form
```
Y = y + d x^2,
P = alpha x + a Y^2,  Q = g Y,
alpha*g != 0.
```
The identical classification holds for the first Weyl algebra [y,x]=1 with Bernstein degree at most m+1 and scalar nonzero [Q,P]; the coordinate interchange in that setting is signed to preserve the canonical commutator. In particular all of these pairs generate, and for m>=4 no genuine new wrap survives. This extends the [degree-at-most-m result](https://github.com/eliottcassidy2000/each-problem/commit/f1c56b78d587f598a58768864a365a0ecc958d79), not unrestricted JC2 or DC1.

## A common degree reduction

If both components have degree m+1, their leading homogeneous symbols have zero Poisson bracket. This holds classically and in the Weyl algebra by the Bernstein associated graded rule. Nonzero homogeneous forms of the same positive degree with zero bracket are proportional: Euler's identity implies the differential of their ratio is zero. But their finite cyclic characters are distinct for m>=3. Therefore at least one component has degree <=m; take it to be Q. Interchanging x and y merely inverts the cyclic generator, and signed interchange works in the Weyl case.

## Commutative calculation

Write t=xy. The degree and finite character conditions leave
```
P = x f(t) + y^(m-1) u(t) + c x^(m+1),
Q = y g(t) + d x^(m-1),
deg u <= 1.
```
If g=0 then the Jacobian is divisible by x^(m-2), impossible. The integer weight -m part of the Jacobian is y^m[u' g-(m-1)u g']. If u is nonzero, the leading coefficient of this bracket forces deg u=(m-1)deg g. Thus both are constant. Now put Y=y+(d/g)x^(m-1), so Q=gY, with g a nonzero constant. The scalar Jacobian in (x,Y) forces P=alpha x+F(Y) with alpha nonzero. Equivariance forces each exponent of F to be -1 mod m. If d=0 only the single monomial Y^(m-1) fits the degree window. If d!=0, a nonzero F would have degree in the original variables at least (m-1)^2, which is <=m+1 only at m=3; there exactly Y^2 fits. When u=0 instead, the weight-zero equation is (t f g)'=constant, giving f,g nonzero constants. The weight +m equation then gives c=0, leaving the other single shear.

## Weyl calculation

Put H=xy and use PBW in the form
```
P=x f(H)+y^(m-1)u(H)+c x^(m+1),
Q=y g(H)+d x^(m-1).
```
The same degree bounds hold. If g=0, the top y-degree term of the commutator with d x^(m-1) has coefficient divisible by x^(m-2), and cannot give a nonzero scalar. More explicitly, for P=sum p_s(x)y^s with largest s>0, the coefficient of y^(s-1) in [d x^(m-1),P] is -s d(m-1)x^(m-2)p_s(x); if s=0 the commutator is zero. Thus g is nonzero. The charge -m coefficient, in y-left normal order, is
```
g(H-(m-1))*u(H) - u(H-1)*g(H).
```
Its leading surviving term has coefficient proportional to deg u-(m-1)deg g. For u nonzero this again makes both constant. The same shear defines [Y,x]=1. In its PBW coordinates [gY,P]=constant gives P=alpha x+F(Y); the character and Bernstein degree test are the same as classically. If u=0, the charge-zero commutator is (H+1)F(H)-H F(H-1), with F(H)=g(H+1)f(H). This has degree deg F for nonzero F, with leading coefficient multiplied by deg F+1. Hence f,g are nonzero constants, and the +m term then forces c=0. The displayed shears recover x from P,F(Q/g), and then y from Q, so generation is explicit.

The exceptional m=3 form with both shear coefficients nonzero genuinely uses degree four. It is nonlinear in both coordinates but is a composition of two invertible shears, not a Keller counterexample.