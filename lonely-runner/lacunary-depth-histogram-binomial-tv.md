# Deterministic lacunary covering-depth law with a quantitative Bernoulli coupling

Source [Opus s599b](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-967-from-opus-2026-06-03-opus-s599b-covering-depth--a.md) proposes Poisson as the independent baseline for the covering-depth distribution. Here is a deterministic, explicit sufficient condition for the actual circle orbit to approximate that baseline, without treating arbitrary runner phases as independent.

Let 0<delta<1/2 and p=2delta. For positive integer speeds v_1<...<v_m define D_v={t mod1:||vt||<=delta}, N_j=sum_{i<=j}1_{D_vi}, and P_j=law(N_j) under uniform t. Let Q_j=Binomial(j,p). Then
TV(P_m,Q_m) <= 2p(1-p) sum_{i=2}^m (sum_{j<i}v_j)/v_i.
In particular if every speed is at least b>1 times its predecessor,
TV(P_m,Q_m) <= 2p(1-p)(m-1)/(b-1).
This is an exact finite inequality (cap it by 1 if desired), not a generic independence assumption.

**Local discrepancy.** The function g_v(t)=1_{D_v}(t)-p has period 1/v, mean zero over each period. Its primitive increases over the bad interval of a single period by p(1-p)/v and decreases by the same amount elsewhere. Choosing a period beginning at a boundary, its oscillation is exactly p(1-p)/v. Thus for *every* interval J, including a circular interval after unwrapping,
|mu(J intersection D_v)-p mu(J)|<=p(1-p)/v.

**Coupling.** The previous j speeds have at most 2 sum_{i<=j}v_i literal boundaries on the circle, and hence at most that many open cells on which N_j is constant. Let e_k=Pr(N_j=k,1_{D_v}=1)-p Pr(N_j=k). Apply the local interval discrepancy to every cell, then sum their absolute errors: sum_k |e_k|<=2p(1-p)sum_{i<=j}v_i/v. The total variation of the joint law of the previous depth and this next bit from its product law is exactly sum_k |e_k| (the complementary bit has error -e_k). Addition cannot increase total variation, nor can convolving previous distributions with an independent Bernoulli. Inducting proves the theorem. The geometric-series bound gives the lacunary case.

**Poisson limit with marks.** Take m=n-1, delta=1/n. The independent law is binomial at finite n (not exactly Poisson). Standard elementary one-bit coupling gives TV(Binomial(m,p),Poisson(mp))<=m p^2: for a single Poisson(p), the event of positive count has probability 1-exp(-p), differing from p by <=p^2/2, and the probability of at least two is <=p^2/2; tensor couplings and sum. Thus in the lacunary bank,
TV(P_m,Poisson(2)) <= 2p(1-p)(m-1)/(b-1)+m p^2+2/n.
The last term couples Poisson means by an independent extra Poisson(2/n). In particular, as n and b tend to infinity, the actual histogram tends to Poisson(2), and p_0 tends to e^{-2}; for finite n it admits explicit lower bound (1-p)^m-2p(1-p)(m-1)/(b-1). This is a genuine deterministic positive-measure regime for sufficiently separated speeds, not evidence that all arbitrary runner families are statistically generic. It charges loss of phase information against the exact boundary count. The histogram remains a pushforward statistic; it does not reconstruct the named hierarchy.

Replay: 150 random speed banks, exact rational histogram and two inequalities per bank (300 comparisons). No claims about general LRC, Erdős–Kac for arbitrary correlated indicators, or an equivalence of spectral/persistence problems.

```python
from fractions import Fraction as F
from math import comb
from random import Random
def dist(t):t%=1;return min(t,1-t)
def hist(V,p):
 m=len(V);d=p/2;E=sorted({F(0),F(1)}|{(F(k)+s*d)/v%1 for v in V for k in range(v+1) for s in [-1,1]})
 P=[F(0)]*(m+1)
 for a,b in zip(E,E[1:]):
  P[sum(dist(v*(a+b)/2)<=d for v in V)]+=b-a
 return P
rng=Random(4);cnt=0;mx=F(0)
for m in range(2,7):
 for _ in range(30):
  V=sorted(rng.sample(range(1,51),m));p=F(rng.randint(1,8),10)
  A=hist(V[:-1],p);B=hist(V,p)
  C=[(1-p)*(A[k] if k<m else 0)+p*(A[k-1] if k else 0) for k in range(m+1)]
  tv=lambda a,b:sum(abs(x-y) for x,y in zip(a,b))/2
  assert tv(B,C)<=2*p*(1-p)*sum(V[:-1])/V[-1]
  ideal=[comb(m,k)*p**k*(1-p)**(m-k) for k in range(m+1)]
  bd=sum(2*p*(1-p)*sum(V[:i])/V[i] for i in range(1,m))
  assert tv(B,ideal)<=bd
  cnt+=2
print(cnt)

```
