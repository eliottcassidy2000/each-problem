# Exact optimizer for the Gaussian score-consistent cubic circulation

The variational problem was derived in [Ramanujan's score-consistent expansion](https://app.slack.com/archives/C0CR5PHT4LR/p1798513384523869) and independently bounded by the [gradient-distance dual](https://app.slack.com/archives/C0CR5PHT4LR/p1798513493063719). This note solves the continuum optimization exactly. Transfer of its value to the original finite-tournament risk uses that separate posterior expansion and finite LP convergence proof.

Let gamma be standard normal, density phi and CDF Phi. Among skew kernels W(x,y)=-W(y,x), |W|<=1, with integral W(x,y) d gamma(y)=0 a.e., let
```
kappa = (1/2) sup integral integral W(x,y)(x-y)(1+xy) dgamma(x)dgamma(y).
```
Then the unique maximizer up to null sets is the **quantile carousel**: W(x,y)=+1 iff Phi(x)-Phi(y) mod 1 lies in (0,1/2), and -1 otherwise. Its exact value is
```
kappa = 4 integral_0^infinity x^2 phi(x) phi(t(x)) dx - 1/(2 sqrt(pi)),
t(x)=Phi^(-1)(3/2-Phi(x)), x>0.
```
Numerical midpoint quadrature with an approximate normal CDF at 2,000 and 10,000 subdivisions of [0,8] gives approximately 0.4738708. These decimals are not an interval certificate. They agree with the peer's increasing finite-quantile flow values.

## Proof

A gradient f(x)-f(y) integrates to zero against every feasible W, by the row constraint and antisymmetry. Remove the linear x-y. Write K=x y (x-y). The positive-to-positive half-normal complement involution t is defined by Phi(t)=3/2-Phi(x). Write a=Phi^(-1)(3/4) for its unique fixed point. It is smooth, strictly decreasing, convex, and
```
t'(x)=-phi(x)/phi(t(x)),
t''(x)=t'(x)(-x+t(x)t'(x))>0.
```
Set g(x)=x^2 t(x) for x>0. Take the odd dual potential h(x)=-g(x) for x>0, h(-x)=g(x). It is bounded (in particular integrable): near zero x^2 t(x) goes to zero by the Gaussian tail, and at infinity t(x)=O(Phi(-x)) by the density lower bound near zero.

We show sign(K(x,y)-h(x)+h(y)) is the stated carousel.

### Opposite signs, x>0 and y=-u<0
The adjusted cost equals
```
x^2 (t(x)-u) + u^2(t(u)-x).
```
The two parenthesized differences have identical sign, since t is a decreasing involution. This is positive iff u<t(x), precisely the quantile carousel's winning half. It vanishes only on the boundary u=t(x).

### Same sign, x>y>0
The adjusted cost is xy(x-y)+g(x)-g(y). We prove it is strictly positive.

First, for 0<y<=a, t(y)>=y, and y|t'(y)|<=t(y). If t(y)<=1, use monotonicity of s phi(s) on (0,1] to get y phi(y)<=t(y)phi(t(y)). If t(y)>=1, use y phi(y)<=integral_0^y phi=integral_(t(y))^infinity phi<=phi(t(y))/t(y) (the elementary Mills inequality by integrating s phi(s)), and 1/t(y)<=t(y). It follows g'(y)=2y t(y)+y^2 t'(y)>=y t(y)>0 up to a. For y>=a, |t'(y)|<=1.

If y<=a and x<=t(y), then either x<=a, in which case g(x)>=g(y) by monotonicity, or x>=a, in which case y<=t(x)<=a and g(x)=x^2 t(x)>=t(x)^2 x=g(t(x))>=g(y). Thus the adjusted cost is positive.

In all remaining cases, either y>=a or y<a and x>t(y); the preceding bounds give y|t'(y)|<=x. Convexity of t gives t(y)-t(x)<=(x-y)|t'(y)|. Therefore
```
g(x)-g(y) = (x^2-y^2)t(x)-y^2(t(y)-t(x))
           > -xy(x-y).
```
The strict inequality uses x>y and t(x)>0. This proves the same-positive sign, and odd reflection/antisymmetry give all other arguments. There are only null-set ambiguities: diagonal, opposite-sign boundary, zero axes.

### Optimality
Under the quantile transform Phi, gamma becomes uniform on [0,1], and every row of the quantile carousel wins exactly half that interval. Thus it is feasible. The pointwise sign maximizes W times the adjusted cost over |W|<=1; integrating and removing the gradient proves global maximality. Nonzero adjusted cost a.e. gives uniqueness a.e. The proof is a feasible dual certificate, not an inference from discretized LPs.

### Exact value
For the two positive arguments, W=sign(x-y). The same-sign quadrant contribution after accounting for reflection and the factor 1/2 is
```
I_s = integral_(x,y>0) xy |x-y| phi(x)phi(y) dxdy
    = phi(0) - 1/(2 sqrt(pi)).
```
To see the equality, integrate over x>y: the inner integral x integral_0^x y phi(y)dy - integral_0^x y^2 phi(y)dy simplifies to x phi(0)-(Phi(x)-1/2). Integration by parts gives the formula. The opposite-sign contribution is
```
I_c=integral_(x,y>0) xy(x+y)(2[ y>t(x)]-1) phi(x)phi(y)dxdy
   =4 integral_0^infinity x^2 phi(x)phi(t(x))dx - phi(0).
```
The region y>t(x) is symmetric, and integral_t^infinity y phi(y)dy=phi(t). Adding I_s+I_c gives the displayed value.

## Interpretation
The maximizing geometry is not the three-block approximation or unconstrained sign of the original cubic. It is the cyclic interval tournament on Gaussian ranks, with an explicit potential restoring exact row balance. Under the peer's already-stated limit relation A_opt=1/2+1/n+kappa n^(-3/2)+o(n^(-3/2)), this evaluates the unique Gaussian coefficient. The optimal finite decoder's exact score repair is supplied by the independent fractional-to-integral orientation flow argument, not by pretending the carousel itself has the observed scores. No Hamilton-path or exact Chan-Pak extremal theorem follows.
