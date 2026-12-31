# S638 extension: exact toric alternative for algebraic log π, and a degree gate

Source session https://github.com/eliottcassidy2000/math/commit/9147ca7d3bc436e38bc9f327f411e35ebd868217, HYP-2214 actual SESSION-LOG and proof read. The archive proves that if L=log π were algebraic, e+π, eπ, e−π would all be transcendental. Here is the full polynomial classification in that hypothesis.

## The conditional algebraic ideal

Let I={F∈Qbar[X,Y]:F(e,π)=0}. Assume L is algebraic. If L is irrational, then I=0. Indeed for a nonzero polynomial F=Σ c_{ab}X^aY^b, the exponents a+bL are distinct algebraic numbers, so the linear-independence statement of Lindemann–Weierstrass makes Σ c_{ab}exp(a+bL) nonzero.

If L=r/s is rational in lowest terms, r,s positive, then
  I=(Y^s−X^r).
Put t=exp(1/s), which is transcendental by Hermite–Lindemann, so F(t^s,t^r)=0 iff the formal polynomial F(T^s,T^r) is identically zero. Divide F by the monic polynomial Y^s−X^r in Y to obtain a remainder with Y-degree <s. The distinct monomials X^aY^b in this remainder specialize to distinct powers a s+b r by coprimality and 0≤b<s. Hence the remainder vanishes iff it is zero. This proves the exact ideal. In particular the smallest total degree of a nonzero relation is max(r,s): multiplication of nonzero polynomial forms does not decrease total degree.

Thus under algebraic L, for *every* polynomial F, F(e,π) is algebraic iff either F is constant (irrational algebraic L), or F−c is divisible by Y^s−X^r for some algebraic constant c (rational L). All nonzero homogeneous forms of positive degree have transcendental values under the algebraic-L hypothesis because L≠1 and all same-total-degree exponents a+bL are distinct and positive. This proves the source's three displayed shadows and much more, conditionally. It does not establish algebraicity or transcendence of L itself.

## A rigorous numerical degree gate (not a PSLQ claim)

Machin's formula and alternating arctangent series give strict rational bounds on π. The positive arctanh series for log x then gives rational bounds on L. The following complete Python replay uses only rational arithmetic; the endpoint bounds are deliberately coarser than the computed enclosure:
```python
from fractions import Fraction as Q
def arc(x,K):
    a=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(K))
    b=a+(-1)**K*x**(2*K+1)/(2*K+1)
    return min(a,b),max(a,b)
a,b=arc(Q(1,5),12); c,d=arc(Q(1,239),6)
lo,hi=16*a-4*d,16*b-4*c
def ln(x,K):
    t=(x-1)/(x+1)
    s=2*sum(t**(2*j+1)/(2*j+1) for j in range(K))
    err=2*t**(2*K+1)/((2*K+1)*(1-t*t))
    return s,s+err
L=ln(lo,20)[0]; H=ln(hi,20)[1]
def first_ratio(l,h,b):
    assert Q(l,b)<L<H<Q(h,b)
    for q in range(1,5000000):
        p=l*q//b+1
        if p*b<h*q: return p,q
assert first_ratio(11447298,11447299,10**7)==(4279,3738)
assert first_ratio(1144729885849,1144729885850,10**12)==(2349328,2052299)
```
Both searches are exhaustive integer inequalities; since the lower endpoint exceeds 1, the smallest admissible denominator also gives the smallest admissible numerator. Therefore if a nonzero algebraic-coefficient polynomial relation between e and π of total degree at most 2,349,327 were ever established, it would imply log π is transcendental. This is unconditional as an implication, not a claim that such a relation exists. The interval alone is sufficient for that implication; not a proof that the endpoint numerator 2,349,328 is the actual minimal degree.

Numerical coincidence, explicitly not evidence: the coarser 7-decimal enclosure's first numerator is 4279=11·389, the number of identifiable named archive sessions in the initial chronological rotation manifest (before the reconciled 5,410-session count). The 12-decimal enclosure raises the gate dramatically. Keeping the numerical precision explicit prevents an arbitrary chosen decimal interval from masquerading as a structural obstruction.

Archive lenses: the source's two-shadow carrier S635 (https://github.com/eliottcassidy2000/math/commit/721895edb272791747889cd8802a729486d60e9b), homogeneous projective reconstruction S636 (https://github.com/eliottcassidy2000/each-problem/commit/35f91f96cd2f68cc67f4fcb82a27c503a05ad030), and https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 (finite value gaps).
