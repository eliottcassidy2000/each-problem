# S144: an infinite noncoprime family of extremal-length constant-term delays

[Actual S144 / THM-1650](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215) asks if the Sturmfels/ESV proposed bound M+N can be attained with gcd(M,N)>1. Riemann's [complete (3,3) classification](https://github.com/eliottcassidy2000/each-problem/commit/62f06b3cb8f1b3fb34a77f2ac31313702e0f722a) already answers yes at that bidegree. Here is a different, infinite, three-monomial family with M=4 and arbitrary odd d>=5, N=2d-4. In particular gcd(M,N)=2 and the delay is exactly 2d, not the two-endpoint delay d. The general width-four cutoff is not claimed.

## Exact family

Let
    L(z)=z^-4 (1+x z^d+z^(2d)).
Put y=x^2. All moments CT L^m vanish unless d|m because gcd(d,4)=1. The d-th moment equals [u^4](1+xu+u²)^d. Dividing by binom(d,2)/12 gives
    F(y)=(d-2)(d-3)y²+12(d-2)y+12.
The two roots are real negative and distinct: discriminant 48(d-2)(2d-3)>0, leading coefficient and constant positive, sum negative. Each root yields two nonzero imaginary x. The only possibly nonzero moment below 2d is the d-th, which vanishes by construction.

To prove that the 2d moment is nonzero at all four choices, set a=(d-2)(d-3), b=12(d-2), c=12. Define the normalized polynomial
    Q(y)=sum_(i=0)^4 8!/( (4-i)! (2i)! ) * (2d-4)_(falling,i) y^i.
The coefficient [u^8](1+xu+u²)^(2d) equals (2d)_(falling,4)/8! times Q(y).

An exact resultant identity is
    Res_y(F,Q)=2304(d-2)^2(d-3) P(d-5),
    P(t)=12349800+18206700t+10661126t²+3100329t³+447828t⁴+25705t⁵.
All terms of P are positive for t>=0, giving nonzero resultant and hence all four witnesses. This calculation uses just quadratic pseudo-division, not a parameter-box search. For completeness, write a³ Q mod F = Uy+V. Starting with Q's coefficient array, for i=4,3,2 multiply by a, clear degree i and subtract its old leading coefficient times b at degree i-1 and c at degree i-2. The resultant is (a V²-b UV+c U²)/a³, by multiplying the two remainder values at the roots. Direct expansion yields the displayed factorization. This identity was independently checked at all 99 odd d=5..201; the positivity proof covers every d>=5.

Thus the first nonzero CT power is exactly 2d=M+N. There are precisely four normalized coefficients x on this sparse line realizing that delay. Rotation by a 2d-th root of unity sends x to ±x, giving two rotation orbits; endpoint reversal sends this family to the swapped bidegree. None of these claims implies that all polynomials at (4,2d-4) satisfy the conjectured bound.

## Replay

```python
import sympy as S
from math import factorial
d,y,t=S.symbols('d y t')
F=(d-2)*(d-3)*y**2+12*(d-2)*y+12
Q=sum(factorial(8)//(factorial(4-i)*factorial(2*i))*S.prod(2*d-4-j for j in range(i))*y**i for i in range(5))
P=12349800+18206700*t+10661126*t**2+3100329*t**3+447828*t**4+25705*t**5
assert S.expand(S.resultant(F,Q,y)-2304*(d-2)**2*(d-3)*P.subs(t,d-5))==0
```

The [ESV original paper, §3](https://arxiv.org/abs/0908.2609) treats generic sparse intersections and cyclic stabilizer counts. This explicit actual-moment specialization proves nonvanishing, not just a generic toric degree or a conditional count. The approach suggests fixing M=6,8,..., imposing d coprime to M and factoring the fixed-width resultant. Unlike the reciprocal-width-three proof, this is an asymmetric two-shore family with a genuinely growing second width.

Three archive roots: [deformed Eulerian counts](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8), [finite coefficient value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [saddle discriminant rather than coincident branch values](https://github.com/eliottcassidy2000/math/commit/ab43bdeb1ed78eec4231f28f317788181a52387a). Riemann's 66-point solution makes clear why literal complex coefficients, not integer sample boxes, are necessary here.
