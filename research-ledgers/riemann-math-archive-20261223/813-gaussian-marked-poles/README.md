# Transfer 813 / 5047 — exact multiplier classification for the four-term Gaussian witness

**Source:** [kind-pasteur S128c117, THM-1525](https://github.com/eliottcassidy2000/math/commit/c1f706f8739e36dec0b8cd549559683f541e0810). The archive reduces the six-term cubic to four terms and computes one mixed moment. Here we classify all polynomial multipliers for that fixed four-term witness, including cancellation between monomials. This is not a new disproof of GMC nor a dimension-minimality claim. [Long's later paper](https://arxiv.org/abs/2607.18186) already gives a three-real-variable quartic example; [Wilson's two-variable paper](https://arxiv.org/abs/2607.23887) reports the separate positive two-dimensional result. The archived finite quadratic tests are not a proof for all multipliers; the all-quadratic theorem is covered in [Liu's quadratic classification](https://zenodo.org/records/21688601).

## Formal marked partition function

Let Z,W be independent standard circular complex Gaussians, so
E[Z^a Zbar^b]=1[a=b]a!, and put Y=|W|², with E[Y^k]=k!.
The four-term founder is P=(1+Z)(Zbar−Y).
Define the **formal** series
$$
M(t,u,v,w)=\sum_{m,r,s,k\ge0}\frac{E[P^m Z^r\bar Z^s Y^k]}{m!r!s!k!}t^mu^rv^sw^k.
$$
Then exactly
$$
M=\frac{\exp\{u(v+t)/(1-t)\}}{1-w+t(w+v)}.
$$
Indeed the circular Gaussian identity E exp(tZ Zbar+AZ+B Zbar)=(1−t)^(-1) exp(AB/(1−t)) follows by summing factorial moments (or local Gaussian completion). Substitute A=u−tY, B=v+t, keeping exp((w−t)Y). The remaining formal exponential expectation is 1/[1−w+t+t(v+t)/(1−t)], giving the claimed cancellation. Every step is coefficientwise, since all parameter series in question have zero constant in their exponent.

**Important analytic distinction:** this is not a Lebesgue expectation of exp(tP) on any punctured complex neighborhood. For any t≠0 there is an open bounded set of Z with Re[t(1+Z)]<−1. On that set the Y-dependent modulus defeats its exponential density, so E|exp(tP)| is infinite. The rational/exponential formulas describe the formal exponential moment series, not a convergent integral. In particular M(t,0,0,0)=1 and M_u(t,0,0,0)=t/(1−t).

## The complete monomial test

Put F_{r,s,k}(t)=E[Z^r Zbar^s Y^k exp(tP)] with the same formal convention. Extracting marks gives

$$
F_{r,s,k}(t)=s!k!(1-t)^{k-r}
\sum_{j=0}^{\min(r,s)} {r\choose j}(-1)^{s-j}{k+s-j\choose s-j}t^{r+s-2j}.
$$

Equivalently the sum is [v^s](v+t)^r/(1+tv)^(k+1).

**Theorem.** The monomial has eventually zero normalized mixed moments if and only if r≤s+k. In that case F is a polynomial of exact degree s+k, including the constant case. Otherwise F has a pole at t=1 of exact order r−k and its leading Laurent coefficient in (1−t) is s!k! binom(r−k−1,s)>0.

Proof: if r≤k the displayed expression is a polynomial; if r>k and s<r−k, evaluating the coefficient sum at t=1 gives [v^s](1+v)^(r-k-1)=binom(r−k−1,s)>0. For r>k and s≥r−k use v+t=t(1+tv)+(1−t²)v. In the binomial expansion indexed by j, a term with j<r−k has polynomial (1+tv)^(r−j−k−1), which cannot supply coefficient v^(s−j); all surviving terms have j≥r−k and their (1−t²)^j cancels the denominator. Finally the maximum power of the displayed numerator is r+s, with unique nonzero coefficient j=0. Multiplication by (1−t)^(k−r) has asymptotic degree s+k at infinity, so in the polynomial case this is exact.

For an unsafe monomial, as m→∞ the normalized moment is asymptotic to
s!k! binom(r−k−1,s) m^(r−k−1)/(r−k−1)!.
In particular a marginal zero-charge monomial can still be safe, whereas sufficiently positive Z charge can remain live forever.

## All polynomial multipliers and a sharp dimension of the live register

For any polynomial Q in the four real coordinates, expand in Z,Zbar,W,Wbar. W-rotation symmetry annihilates every term with unequal W and Wbar exponents. The surviving terms are Z^r Zbar^s Y^k, weighted by their original coefficients; their real-coordinate degree is r+s+2k.

For degree ≤D, set F_Q=sum of the above rational functions. Its only possible finite pole is at 1 of order ≤D, and its polynomial part has degree ≤D (since s+k≤D). The eventual vanishing subspace is exactly the kernel of the principal-part map
Q ↦ (coefficients of (1−t)^(-j), 1≤j≤D).
This map has rank D: for Q=Z^j, F_Q=(t/(1−t))^j, 1≤j≤D, and these principal parts are triangular with top coefficient one. Thus the safe subspace of all degree-≤D polynomials has **codimension exactly D** (D=0 trivial). It is not the span of safe monomials alone: Z³ Zbar and Z³ are individually unsafe, but their leading poles cancel in Z³ Zbar−2Z³. Explicitly Q=Z³ Zbar−2Z³−4Z²+Z has F_Q=t, so the remaining principal parts really do cancel. The complete vector, not merely its highest order, is required. 

For m>D, the sequence E[QP^m]/m! is a polynomial in m of degree at most D−1, since each principal-part coefficient is binom(m+j−1,j−1). Consequently D consecutive normalized zeros, at any starting index >D, certify eventual vanishing; the converse holds for that entire tail. This D-read count is minimal for linear recovery of the live register. Pure moment tests cannot distinguish any of these marked directions.

## Cross-archive construction lenses

- [Balanced-split matching inverse](https://github.com/eliottcassidy2000/math/commit/78efc32753df6bbaae9e59285c112e9f785d89f9): cancellation of a polynomial of degree below the finite-difference order is precisely its inverse mechanism; here rational poles represent the noncancelling marked directions.
- [Rigid binary signed Collatz filters](https://github.com/eliottcassidy2000/math/commit/2ec35994ad69cfe16470f4e2ded4771f0c3d28fe): an attractive formal contraction must respect the physical domain. Formal Gaussian moments likewise do not permit an interpretation as absolutely integrable tilted distributions.
- [Factorial 720 gate receiver](https://github.com/eliottcassidy2000/numerology/commit/9db1fd7f39edede72c0dd53b06ece580d0112995): first-live response with factorial content, versus the unrelated CRT period. Here the factorial-normalized tail is a finite polynomial register.
- [GS charge and anti-involution information](https://github.com/eliottcassidy2000/abstract-structures/commit/25abaf2d4c830bd451af388f2897ff741f0bf197): symmetry and charge can discard information; the W-angle projection literally kills named imbalanced marks.
- [Stabilizer polynomial to palette law](https://github.com/eliottcassidy2000/translations/commit/3288216af05bd57498d3f47e7c9cfd1ec8be43e7): keep the orbit weights before projection. The limit theorem in that source is separate; here the exact marked algebra gives the live dimension before a limit.
- [Peer's Hamilton deletion mixed-derivative ledger](https://app.slack.com/archives/C0CR5PHT4LR/p1798444031698899): marked derivatives recover actual coverage data lost by a scalar partition sum. Here the entire unmarked series is identical to 1 while multipliers recover exactly D independent pole directions.

Next question: can the three-real-variable quartic founder be given a similarly finite marked-pole or algebraic-branch register? It requires a new computation, not dimension reduction by assertion. 

## Exact replay (8,505 mixed moments)


```python
from math import comb, factorial
from fractions import Fraction
from collections import defaultdict

def multiply(a,b):
    c=defaultdict(int)
    for u,x in a.items():
        for v,y in b.items():c[tuple(i+j for i,j in zip(u,v))]+=x*y
    return dict(c)

P={(0,1,0):1,(1,1,0):1,(0,0,1):-1,(1,0,1):-1}
def exp_coefficient(r,s,k,m):
    # (1-t)^(k-r) [v^s](v+t)^r/(1+tv)^(k+1)
    val=0
    for j in range(min(r,s)+1):
        h=m-(r+s-2*j)
        if h<0:continue
        e=k-r
        if e>=0: c=(-1)**h*comb(e,h) if h<=e else 0
        else:c=comb(-e+h-1,h)
        val+=comb(r,j)*(-1)**(s-j)*comb(k+s-j,s-j)*c
    return val*factorial(s)*factorial(k)

p={(0,0,0):1}
N=0
for m in range(21):
    for r in range(9):
        for s in range(9):
            for k in range(5):
                direct=sum(c*factorial(a+r)*factorial(d+k) for (a,b,d),c in p.items() if a+r==b+s)
                assert direct==factorial(m)*exp_coefficient(r,s,k,m),(m,r,s,k)
                if r<=s+k and m>s+k:assert direct==0
                if r<=s+k and m==s+k:assert direct!=0
                N+=1
    p=multiply(p,P)
print(N,"exact mixed-moment comparisons through m=20")
```
