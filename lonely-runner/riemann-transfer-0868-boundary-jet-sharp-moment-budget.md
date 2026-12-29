# Transfer 868 — exact moment detection versus isolated clearance, with a sharp fixed-marginal ambiguity

Source: [Klein S389 / THM-1820](https://github.com/eliottcassidy2000/math/commit/f7cf2cca2c6b6fe1e1f109aa4d40101e8346a0cc). The comparison of fixed-alphabet danger counts and growing-degree Gaussian moments is useful, but two distinctions were blurred: finite exact reconstruction of a measure is not a uniform positive quintic bound, and a nonempty safe set may have zero measure. The archived [THM-671](https://github.com/eliottcassidy2000/math/commit/04a09c0abf412e436bf61a1cd77d6fe1f45c85a6) is a valid DISCRETE sufficient certificate with tested good moduli, not a proof that B5 detects all live physical instances at every modulus. We establish the exact abstract measurement budget and an actual first-boundary jet.

## 1. Sharp danger-count ambiguity with fixed marginals

Let n>=3 and 1<mu<n. Consider any law on X in {0,...,n} with fixed mean mu. The first n factorial moments (normalization known) determine P(X=0) by inclusion-exclusion. No n-1 of them in general suffice even to distinguish P(X=0)>0 from P(X=0)=0. More precisely the maximal possible P0 gap between two such laws matching all moments of degree <=n-1, one having P0=0, is
  2^(-(n-1)) min(1, (mu-1)/(n/2-1), (n-mu)/(n/2)).
It is attained by explicit laws.

Proof: the kernel of the n normalized moment equations (degrees 0 through n-1) on n+1 nodes is exactly the span of v_j=(-1)^j binom(n,j), by finite difference of any degree<n polynomial and Vandermonde rank. If the law with positive zero mass p has gap lambda>0 from the law q with q0=0, then p-q=lambda v. The positive and negative parts each have mass lambda 2^(n-1) and mean, after normalization, n/2. Subtract these parts: a common nonnegative remainder of mass 1-lambda 2^(n-1) is supported in 1,...,n. Its mean lies between 1 and n. Both inequalities give the displayed cap. To attain the cap, mix the fair even and odd parity Bin(n,1/2) conditional laws with a common point mass at 1 (if mu<n/2) or n (if mu>n/2); use no remainder at the middle. This proves the sharp formula.

For n=13 and mu=13/7, the mixing weight on each parity law is 12/77; the remaining 65/77 is a common mass at X=1. The zero-mass ambiguity is EXACTLY 3/78848. Realize each abstract law as exchangeable events by selecting a uniformly random subset of [n] of size X. Their named one-event probabilities are exactly 1/7 and EVERY named intersection of at most 12 events is equal in the two models. Indeed the probability that a named k-subset is present equals E binom(X,k)/binom(n,k). One law has no zero and the other does. This is an exact limitation of arbitrary equal-marginal probability banks; these are NOT asserted to be physical modular runner coordinates.

The worst-case query count stays sharp even with deterministic adaptive queries, when the mean is given: n-1 ADDITIONAL distinct ordinary or factorial moment indices suffices, and n-2 cannot distinguish zero mass. To see the lower bound, start with a no-zero law strictly positive at all 1,...,n having the specified interior mean (mix a sufficiently small uniform component with a suitable positive combination at endpoints). Follow its adaptive query transcript including normalization and mean. With at most n rows total, the restriction to positive nodes has full row rank after discarding repeats and vacuous queries. For ordinary powers (including exponent 0) this is the generalized Vandermonde property on positive nodes: a nonzero sum of l monomials has at most l-1 distinct positive roots by Descartes, so l<=n rows independent. For factorial orders 0,...,n, a relation vanishing on all n positive nodes would be a polynomial multiple of prod_{i=1}^n(x-i), whose binomial-basis coefficients are n!*(-1)^(n-k) for ALL 0<=k<=n; hence no proper bank gives one. These arguments apply to each of the two types of banks separately, not arbitrary mixed linear functionals. Solve the linear constraints on positive nodes to cancel the effect of adding a small mass epsilon at 0. For small enough positive epsilon the perturbed law remains nonnegative, has the exact fixed mean and reproduces the entire adaptive transcript, yet P0>0. This directly parallels the adaptive lower bound for the Gaussian moment bank, but uses a convex probability simplex rather than a projective variety.

## 2. Isolated equality and the actual boundary jet

For a finite positive integer speed set V write f(t)=min_{v in V} ||vt||, M=max f, and G(h)=measure{t:f(t)>=h}. On the circle f is nonconstant continuous piecewise linear with finitely many pieces, all nonzero slopes: each active segment of every individual distance function has slope +v or -v. In particular all maxima are isolated. Hence G(M)=0 even though equality witnesses exist. At any h below M, G(h)>0 by continuity.

At each maximum t_j, let a_j>0 be its last rising slope, and -b_j<0 its first falling slope. With finitely many separate maxima, for all sufficiently small epsilon>0,
  G(M-epsilon)=epsilon * sum_j (1/a_j+1/b_j).
This is exact, not an asymptotic remainder: choose epsilon below the adjacent break heights and the gaps to other local maxima. It follows that the exact *weak* clearance test at h is
  M>=h if and only if G(h)>0 or [G(h)=0 and G'_-(h)<0].
Derivatives exist one-sided because the whole danger histogram is piecewise linear in h (all interval endpoints are piecewise affine in the threshold). Since G(h)=sum_{k=0}^n(-1)^k E binom(X_h,k), its left boundary derivative is the signed sum of the corresponding factorial moment derivatives. At an actual equality boundary the full n-th order zero-mass read is STILL insufficient without the jet or a point count. This is a natural discrete/continuous boundary of the sort sought in the Cassidy constant discussion; no particular transcendental epsilon is required for the exact identity.

### Consecutive extremal: explicit all-q tariff

Take V={1,...,q-1}. The q physical sites 0,t,...,(q-1)t are pairwise at circular distance at least f(t). Their gaps sum to one, so M<=1/q. Equality holds exactly for t=a/q with gcd(a,q)=1, since all gaps then equal 1/q and the sites must be distinct. Thus there are phi(q) isolated points, and G(1/q)=0.

If q>=3 and 0<epsilon<1/[2q(q-1)^2], the safe set at 1/q-epsilon is precisely the disjoint intervals
  [a/q-epsilon/j, a/q+epsilon/(q-j)],
one for each unit a mod q, where j in 1,...,q-1 is its multiplicative inverse. Proof: sort the q distinct physical sites starting at 0. All gaps >=1/q-epsilon, hence the kth site differs from k/q by at most (q-1)epsilon (bound each cumulative sum both ways using the remaining minimum gaps). In particular t=a/q+u with |u|<=(q-1)epsilon. If gcd(a,q)>1 some j<=q-1 has ja=0 mod q, contradicting clearance since |ju|<1/(2q). For unit a, each other speed with residue not +/-1 has distance at least 2/q before displacement and stays safe. The two active residues +1 and -1 give the displayed linear bounds on u, since |ju|<1/(2q) also prevents changing their local slopes. These bounds are sufficient and the intervals are disjoint. For q=2 the formula holds directly on [1/2-epsilon,1/2+epsilon].

Therefore
  G(1/q-epsilon)=2 epsilon sum_{1<=j<q,gcd(j,q)=1} 1/j.
At q=14 the coefficient is exactly 23324/6435, about 3.6245532. The inverse label rather than merely the number of safe rational points determines the slope. Exact rational sweeps verified this formula at q=2,...,23 with epsilon=1/[4q(q-1)^2].

## 3. Raw B5 on actual live instances need not certify

B_m for odd m is pointwise E[1_{X=0} - 1_{X>=1} binom(X-1,m)]. Consider V={1,...,12,14}. On the continuous circle at h=1/14, exact interval integration gives G=4637/194040>0, yet raw B5=-460457/48510 and even B11=-397/3960. The 211-grid has two nonzero live numerators and all six odd truncations through degree 11 negative: [-180,-538,-1606,-1582,-438,-22], with B13=2.

Even a true discrete COVERING-case speed set gives a sharp within-modulus example: V={1,...,11,13,84}, gcd=1, has a multiple of every modulus 2,...,14. At q=997 it has SIX live nonzero residues, with B1,B3,B5,B7,B9,B11,B13 respectively
  [-850,-2344,-5442,-3608,-566,-4,6].
At q=1009 the same six live witnesses and no positive earlier odd truncation: [-864,-2438,-5552,-3624,-566,-4,6]. These are not counterexamples to the archive's proposed aggregate/ruler-specific supply of good moduli, or to a refined adaptive moment LP, only to universal detection at a live modulus using raw quintic (or any prior odd truncation). In the circle, {1,...,13} gives G=0 at exact equality but phi(14)=6 actual safe points. This distinguishes the two failures.

```python
from collections import Counter,defaultdict
from fractions import Fraction as F
from math import comb,gcd
for V,q,L in [(list(range(1,13))+[14],211,2),
              (list(range(1,12))+[13,84],997,6),
              (list(range(1,12))+[13,84],1009,6)]:
 c=Counter(sum(14*min(v*t%q,q-v*t%q)<q for v in V) for t in range(1,q))
 B=[sum(c[i]*sum((-1)**j*comb(i,j) for j in range(min(i,k)+1)) for i in c) for k in range(1,14,2)]
 assert c[0]==L==B[-1] and max(B[:-1])<0
 print(V,q,B)
for q in range(2,24):
 e=F(1,4*q*(q-1)**2); h=F(1,q)-e; ev=defaultdict(int)
 for v in range(1,q):
  for j in range(v+1):
   a=max(F(0),(j-h)/v);b=min(F(1),(j+h)/v)
   if a<b:ev[a]+=1;ev[b]-=1
 ev[0]+=0;ev[1]+=0
 prev=F(0);c=0;t=F(0)
 for x in sorted(ev):
  if c==0:t+=x-prev
  c+=ev[x];prev=x
 assert t==2*e*sum(F(1,j) for j in range(1,q) if gcd(j,q)==1)
```

## Connections
- [Discrete quintic THM-671](https://github.com/eliottcassidy2000/math/commit/04a09c0abf412e436bf61a1cd77d6fe1f45c85a6): correct tested scope is a sufficient live-grid certificate, with aggregation still needed; the covering witness above separates depth from liveness at one physical modulus.
- [Chain-coarsened B5](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4): changing the actual observation changes the moment constraint, not just the degree.
- [Delsarte Krawtchouk moment LP](https://github.com/eliottcassidy2000/math/commit/d27cf232cd0ffb805df4e52efe2f06235eb8544f): the even/odd parity witness is exactly the highest binary Krawtchouk annihilator, so physical extra constraints are needed beyond lower-order named marginals.
- Peer [all-order moment LP](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) optimizes selected bounds; the sharp ambiguity above measures how much exact probability can still be lost even after twelve factorial moments. The peer's [Farey return transfer](https://github.com/eliottcassidy2000/each-problem/commit/b7e749a9843beffc8460c8eb7006891f966e7879) tracks literal radii, while here the two active inverse labels give the exact infinitesimal width at the boundary.

No proof of general LRC(14), GMC(2), or Hardy. The exact fixed-alphabet budget applies to arbitrary exchangeable laws; the isolated boundary and discrete examples are actual physical runner constructions.
