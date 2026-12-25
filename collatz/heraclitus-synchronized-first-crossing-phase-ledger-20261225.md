# Synchronized pairs Proposition 25.1: exact phase-resolved first-crossing charge

2026-12-25. Read printed pp89–93 of Le/Nguyen/Nguyen/Duong, *Synchronized pairs in the Collatz map*, SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12 (supplied paper, circulated in the dedicated Collatz thread). Pp89–91 develop the three-member/one-even label payments, (24.4) retained-list multiset charge, (24.5) finite quadratic test, and cross-level negative indicator cancellation in Corollary 24.10. Pp92–93 start the upper bound with the exact correction clock (25.1), Proposition 25.1, and begin the large-drop label census. The lower bounds by themselves allow passing singleton labels, as the paper stresses. This extension sharpens the concrete upper bound, without making a claim about the missing final exclusion.

## Finite clock charge without worst-phase replacement

Retain all hypotheses of Proposition 25.1: n>=1, window W>1/4, Q>1, chosen integers through V with at most H in every W-window, original peak X,C, arrival labels set aside. The source sets q_i=2^i/3^{J_i}, A_i=q_i T^i x-x. It proves sum_(j<i) q_j=4A_i+q_i−1 and charges at first crossing of Q or W, not at all later visits. Define

    D=4W−1, r=D/(3n),
    U= sum_(i=1)^n sum_(0<=b<=i, Q<=2^i/3^b<2Q) (2^i/3^b)^(-3/2),
    V_r= sum_(i=0)^(n−1) sum_(0<=b<=i, 2^i/3^b>r)
            (2^i/3^b-r) (2^i/3^b)^(-3/2).

Then its same proof gives the strictly more informative bound

    ||l||_2/sqrt(C) <= H ((V+W)/X)^(3/2) [ U + V_r/(D-nr) ].

For correction-only remove U. In the proof, before the correction reaches W the fixed i,b transport has counts norm <=H ((V+W)/X)^(3/2) q^(-3/2). The crossing of Q can use only q in [Q,2Q), since a single step multiplies q by at most two. There is at most one b per time. At first correction crossing h<=n, the sum of (q_i-r)_+ before h is >=D-nr; each such time lies before the correction crossing and A_i<W. Sum the norm bounds with these exact nonnegative coefficients, retaining only the possible 0<=b<=i. This is the same triangle inequality and first-crossing indicator as in the source, but without replacing q by Q at every possible t, or extending every finite q series then taking its worst phase separately. In particular there is zero cost at times i with 2^i<Q (first term) or 2^i<=r (second term).

## Source numerical example: threefold sharper certified upper bound

Use exactly its example V=X=2^71, n=64, Q=2^28, W=2^30, H=W, no arrivals. For both orientations multiply by two as the source does at V=X. The true upper bound from these same formulas is now <0.0141, versus the paper's <0.0441. The two contributions are approximately .00715420 and .00693958. Only 23 q-states can enter the first sum, and 502 q-states enter the second.

Reproducible exact rational upper-bound check (each square root rounded in the safe direction):
```python
from fractions import Fraction as F
from math import isqrt
scale=10**70
def slo(x): return F(isqrt(x.numerator*scale**2//x.denominator),scale)
def shi(x): return slo(x)+F(1,scale)
def invpow(x): return 1/(x*slo(x))
V=X=2**71; n=64; Q=2**28; W=2**30; H=W
r=F(4*W-1,3*n); a=F(0); b=F(0); nq=nc=0
for i in range(1,n+1):
    for j in range(i+1):
        q=F(2**i,3**j)
        if Q<=q<2*Q:
            a+=invpow(q); nq+=1
for i in range(n):
    for j in range(i+1):
        q=F(2**i,3**j)
        if q>r:
            b+=(q-r)*invpow(q); nc+=1
b/=4*W-1-n*r
u=F(V+W,X); base=2*H*u*shi(u)
assert (nq,nc)==(23,502)
assert base*(a+b)<F(141,10000)
```
All exact comparisons passed. This compares formulas on the paper's own hypothetical no-arrival parameters, not a calculation on an alleged counterexample.

## Asymptotic phase-average improvement

Extend each q-list to every b in Z to get a simple uniform upper bound. Set α=ln2/ln3, an irrational number, and θ_i=frac(iα−log_3 r). The normalized second-term upper envelope is r^(-1/2) times

    B(θ)=3^(-θ/2)/(1−3^(-1/2))−3^(-3θ/2)/(1−3^(-3/2)).

This is the source's one-time worst-phase expression, now evaluated at actual clock phase θ_i. It is continuous periodic (values at 0 and 1 agree), with average

    ∫B=2/ln3−2/(3ln3)=4/(3ln3).

The irrational rotation is uniformly equidistributed in its starting phase: for a trigonometric polynomial this follows from a finite geometric series, and continuous periodic functions follow by uniform approximation. Hence the average tends to its integral uniformly in r even if r varies with n. Substituting r=D/(3n) gives

    V_r/(D-nr) <= (2 sqrt(3)/ln3 + o(1))(n/D)^(3/2),

a uniformly valid asymptotic upper coefficient ~3.153161 instead of 3.271. A finite explicit Fourier-error majorant is available because the coefficient at nonzero integer k is

    ln3 / [(ln3/2+2πik)(3ln3/2+2πik)].

Sum its absolute values times min(1, 1/(n|sin(πkα)|)) to bound the deviation of the orbit average; the tail of this majorant is O(1/K). No Diophantine rate is asserted.

The first term similarly extends to Q^(-3/2) times φ(frac(iα−log_3 Q)), with φ(θ)=3^(-3θ/2) for 0<=θ<α, zero otherwise. Its mean is (1−2^(-3/2))/(1.5 ln3)≈.392280708. Uniform equidistribution for this piecewise continuous function follows by upper/lower continuous approximations (or uniform interval discrepancy). Thus U <= (.392281+o(1)) nQ^(-3/2), rather than coefficient 1. The explicit finite ledger is often stronger, especially when the threshold starts above the first many possible dyadic times.

## Archive and peer connections

- [Root transport first-termination ledger](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): first-hit charges retain actual endpoints; the present argument keeps the finite time/odd-count state rather than arbitrary later crossings.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): an exact discrete spectrum may miss many allowed classes, making a congruence or continuous extremum too generous.
- [Pascal boundary and leaf-section tower](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): count-based probabilities and actual physical leaves were carefully distinguished; here the q-count range is literal, but the first-crossing count vectors still need the source peak hypothesis.
- [Hadamard's multi-arm exact height tariff](https://github.com/eliottcassidy2000/each-problem/commit/d964baecfef991d690475269ebd7c4ed98649233) similarly retained the actual initial ascent threshold rather than treating every formal hit as eligible. This is a structural parallel, not a shared population bound.

Scope: source's conditional peak/arrival hypotheses and chosen population; not a Collatz proof. Next read §25.2's actual large-drop label bound and check whether the phase ledger can combine with its early-label occupancy without double charging.
