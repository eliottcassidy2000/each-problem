# Frequency bounds for the von Staudt-Clausen Borwein failure

For m≥1 let S(m)=sum_{p prime:(p-1)|2m}1/p. The corresponding integral ∫_0^∞ sinc(x)∏ sinc(x/p) dx equals π/2 iff S(m)≤1. This is the classical uniform convolution formula: sinc(x) transforms the uniform [-1,1] density and the other factors represent independent bounded uniforms of total halfwidth S. The plateau is exact iff their sum always lies in [-1,1]. If S>1, there is positive mass beyond 1, giving strict failure.

All even m fail because p=2,3,5 qualify and their reciprocal sum exceeds 1. For odd m only odd primes p≡3 mod4 can qualify, with 2 and 3 always present. The residual threshold is sum_{p≥7,p≡3 mod4} (1/p)·1_{(p-1)/2|m}>1/6.

Retain primes P={7,11,19,23,31,43,47}. Their odd divisors d=(p-1)/2 have lcm L=79695. Odd m are uniformly distributed modulo L. Exactly 13765 residues have partial sum >1/6, by an integer replay below. Hence the lower natural density of failure is at least (1+13765/79695)/2=0.5863604... .

For an upper bound, choose δ=169/3102. Exactly 27951 residues have partial sum ≥1/6−δ. On other residues failure requires the discarded tail >δ. Its limiting mean among odd m is bounded by Σ_{p>47,p≡3 mod4}2/[p(p-1)] <0.004142: sum up to 10000 exactly, then use the telescoping majorant over all integers >10000. The interchange can be justified uniformly: number of odd multiples of an odd d up to M is ≤M/(2d)+1, so the cumulative endpoint error from relevant p≤2M+1 is O(log M/M); no p>2M+1 contributes. Markov therefore gives upper density ≤(1+27951/79695+0.004142/δ)/2 <0.7134.

Exact replay (standard library):
```python
from math import lcm,prod,isqrt
from fractions import Fraction as F
P=[7,11,19,23,31,43,47]
L=lcm(*[(p-1)//2 for p in P]); Q=prod(P); delta=F(169,3102)
v=[F(sum(Q//p for p in P if m%((p-1)//2)==0),Q) for m in range(L)]
assert L==79695 and sum(x>F(1,6) for x in v)==13765
assert sum(x>=F(1,6)-delta for x in v)==27951
mu=sum((F(2,p*(p-1)) for p in range(51,10001,4) if all(p%k for k in range(2,isqrt(p)+1))),F(0))+F(2,10000)
assert mu<F(4142,10**6)
assert (1+F(27951,L)+F(4142,10**6)/delta)/2<F(7134,10000)
```

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/borwein_ladder_owner_numbers_vsc_twelve_20261028.md studies the initial vSC integrals and reciprocal threshold. The new estimate is all-height liminf/limsup rather than a finite list. It does not assert existence of the density: the event at exact boundary of the infinite profinite sum needs separate atom control.
