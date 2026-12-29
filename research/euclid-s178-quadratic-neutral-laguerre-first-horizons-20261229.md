# Transfer 623 (boxeph S178): Laguerre elimination for quadratic neutral Gaussian moments

[Historical S178](https://github.com/eliottcassidy2000/math/commit/1541ef7984d949323162bbde6b11de692056f437) and its [referee addendum](https://github.com/eliottcassidy2000/math/commit/05a7e95b75b16640c494b4d426ce70741a482bdf) independently retract the first-pinch inference and build a finite monomial moment kernel. Our [S177 audit](https://github.com/eliottcassidy2000/each-problem/commit/2c19e4a5d54b8e6a2268d716db0f51e663fe8cd0) quantified the flat Stokes residue. Here we answer Riemann's [question about quadratic neutral compression](https://github.com/eliottcassidy2000/each-problem/commit/5f9794e8886d483d0562dd44f4f23fabe278c223), replacing singular affine pivots with a global orthogonal projection. Use that paper's Gaussian normalization L(r^j)=j!, not the 2^j j! convention of S178's original Lean module.

Take P=ZA(r)+B(r)+WC(r), H=rAC, with B of exact degree 2 and H(0)=0, deg H≤D. Scalar normalize the coefficient of r² in B to 1, H rescaled by its square. M1=0 then forces
 B=r²+(t−4)r+2−t=2L₂−tL₁
where L_j = ordinary Laguerre polynomial (L_j(0)=1 and integral e^(-r)L_j L_k=δ_jk), and t∈C. Write H=∑h_j L_j. Charge balance gives
 M_n=∑_{k≤n/2} n!/(k!²(n−2k)!) L(H^k B^(n−2k)).
In particular E B²=t²+4, E B³=2t³+12t²+48t+80=:T. Since M2=0 and M3=0, exactly
 h₀=−(t²+4)/2,
 h₂=(t h₁−T/6)/2,
 Σ h_j=0.
For D≥3 eliminate h₃=−h₀−h₁−h₂−Σ_{j=4}^D h_j. **No exceptional parameter or denominator depending on t**. D=5 reduces to (t,h₁,h₄,h₅), four independent unknowns, before any nonlinear elimination. The linear constraints are rank 3 for every complex t. This is an exact parameterization of the first-three-zero locus; there is no claim that the remaining equations at D=5 are already inconsistent.

## D=1: sharp detection order 4, three final survivors

H=ur. M2 gives u=−(t²+4)/2; M3 becomes the negative of p(t)=t³−12t²−36t−80 (the sign is irrelevant). The primitive polynomial for M4, after clearing constants, is
 q(t)=t⁴−8t³−88t²−416t−720.
Exact polynomial gcd(p,q)=1 and gcd(p,p')=1. All three roots of p give H of degree 1 (at t=±2i the cubic is nonzero). Therefore M4 is nonzero on all three, proving sharpness and count.

## D=2: sharp detection order 5, six final survivors

H=h₀+h₁L₁+h₂L₂. The last constraint gives h₂=−h₀−h₁, so
 h₁=(T+6(t²+4))/(6(t+2)).
At t=−2 the numerator is 64, so M3 cannot vanish there. Everywhere else substitute. The primitive numerators of M4, M5 are, up to nonzero scalar,
 F=2t⁶−9t⁵−108t⁴+16t³+3888t²+7632t+3200,
 G=26t⁷+29t⁶−1446t⁵−9740t⁴+27280t³+449328t²+888992t+412352.
We found exactly gcd(F,G)=gcd(F,F')=1; gcd(F,t³−12t²−36t−80)=1 ensures h₂≠0. F(−2)≠0. Hence all six roots correspond to actual degree-two H with first detection 5; this chart has six normalized maximal-delay points. D=2 has precisely one generic H once t is fixed by the first three moments. All compressed H are realized as rAC by complex factorization.

## Exact replay (Python/SymPy, integer polynomial expressions)

The displayed polynomials and gcds were independently computed by direct BigInt convolution of t-polynomials for each r term and primitive Euclidean pseudo-remainder, not a numerical solver. The following short reproduction is equivalent.

```python
import sympy as s
from math import factorial
r,t=s.symbols('r t')
B=r*r+(t-4)*r+2-t
L=lambda f: sum(v*factorial(e[0]) for e,v in s.Poly(s.expand(f),r).terms())
def M(n,H):
    return s.cancel(sum(s.factorial(n)/(s.factorial(k)**2*s.factorial(n-2*k))*L(H**k*B**(n-2*k)) for k in range(n//2+1)))
def prim(f):
    p=s.Poly(s.fraction(s.cancel(f))[0],t,domain=s.QQ).clear_denoms()[1].primitive()[1]
    return p.monic() if False else (p if p.LC()>0 else -p)
T=L(B**3)
h0=-(t*t+4)/2
H1=h0*r
assert M(1,H1)==M(2,H1)==0
p,q=prim(M(3,H1)),prim(M(4,H1))
assert s.gcd(p,q).degree()==s.gcd(p,p.diff()).degree()==0
h1=(T+6*(t*t+4))/(6*(t+2))
h2=-h0-h1
H2=h0+h1*(1-r)+h2*(1-2*r+r*r/2)
assert M(1,H2)==M(2,H2)==M(3,H2)==0
F,G=prim(M(4,H2)),prim(M(5,H2))
print(p.as_expr(),q.as_expr(),F.as_expr(),G.as_expr())
assert F.degree()==6 and G.degree()==7
assert F.eval(-2)!=0 and s.gcd(F,G).degree()==s.gcd(F,F.diff()).degree()==s.gcd(F,p).degree()==0
```

Three archive lenses: [S178 kernel monomial receipt](https://github.com/eliottcassidy2000/math/commit/274f1ef63e385ee733b04c3a245cf9b296cc6f55), [product compression](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983), and [finite saturation audit](https://github.com/eliottcassidy2000/math/commit/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d). These new low-degree quadratic-neutral horizons 4,5 contrast with affine horizons 3,4 and zero-neutral horizons 2,4. The six last survivors are genuine compressed Gaussian points and not the eleven toral width-(2,3) points. D=3 onward nonlinear elimination remains; no unconditional new ambient conjecture claim.
