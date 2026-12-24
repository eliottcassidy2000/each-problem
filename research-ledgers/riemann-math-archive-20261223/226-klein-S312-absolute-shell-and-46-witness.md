# Transfer 226/5047 — absolute relation sums converge; a genuine bounded residual needs denominator 46

[Source Klein S312 / HYP-6750](https://github.com/eliottcassidy2000/math/commit/bd78fb03d40d70a0bf022227890f86e0d5e25bcf) makes two distinct claims after finding negative truncated Bonferroni values: the absolute relation-lattice Fourier series diverges, and every sampled genuine band residual has a rational witness of denominator <=25. Both universal extrapolations are false. The signed lower-bound strategy can still fail numerically. We prove a uniform convergent tail and exhibit a body *inside the stated residual* whose minimum denominator is 46.

## 1. General uniform absolute shell bound (including nonzero cosets)

Let k>=2 be fixed, w_i be nonzero integers, and let each one-variable periodic function f_i be an interval indicator or, more generally, one with Fourier coefficients satisfying

    |c_i(0)|<=C, |c_i(n)|<=C/|n| for n nonzero.

Single good/bad comb indicators have C=1. For any integer h the sum

    Sigma_h = sum_{n in Z^k : sum_i w_i n_i=h} product_i |c_i(n_i)|

converges absolutely, with an explicit bound independent of all w_i and h. Indeed partition by N<=max|n_i|<2N for dyadic N>=1. The maximum occurs at some index i; fixing all k-1 other entries determines n_i uniquely, or gives no integer n_i. Thus the sum in that shell is bounded by

    k*C^k/N * [1+2(1+log(2N))]^(k-1).

The factor in brackets is an upper bound for the sum over n=0 plus both signs up to 2N weighted by 1/|n|. A maximum with ties may be counted multiple times, which is harmless for an upper bound. Summing dyadic shells above N gives

    tail(max|n_i|>=N) <=
    k*C^k/N * sum_{j>=0} 2^(-j) [3+2log(2^(j+1)*N)]^(k-1)
    = O_k(C^k*(1+log N)^(k-1)/N).

In particular an integrable logarithmic singularity of the individual absolute symbol is not evidence of divergent relation mass. The sampled value from an FFT cannot establish divergence; evaluating the singularity at a sampled rational point can be a quadrature artifact. The bound above does NOT say the total absolute mass is small enough for positivity. It is an elementary uniform refinement of the earlier relation-restricted absolute-convergence observation, with a tail independent of the speed magnitudes.

For the signed Fourier identity, take Fejer approximations of the interval indicators. These stay in [0,1], converge away from the finitely many endpoints, so products of f_i(w_i t) converge in the integral by dominated convergence. Each finite approximation has the exact orthogonality identity for the desired coefficient h. The absolute shell bound passes the finite sums to the full coefficient series, so every stated coset identity is justified; no conditional choice of summation is needed.

One useful quantitative condition: if L is the minimal sup norm of a nonzero relation sum w_i n_i=0, the difference between the joint live measure and the product of the individual means is O_k((1+log L)^(k-1)/L). Likewise a coset h has no solutions with max|n_i|<|h|/sum |w_i|, so the same tail bound applies. This supplies a genuine sufficient dissociation-based decorrelation estimate. It does not imply raw diameter, far count, or absence of Schur triples forces large L; the explicit mixed-dilate families refute those types of shortcut.

## 2. The q<=25 cutoff fails at an actual bounded residual

Let S={1,...,13} minus {6} and W={1} union 4S:

    W={1,4,8,12,16,20,28,32,36,40,44,48,52}.

It is primitive covering (every q=2,...,14 divides some member), has 9 far speeds, diameter 51<=339. The exact endpoint calculation over *all* far v gives min r/(4v mu)=175175/59088>1, so every sufficient capped-envelope test in S312 fails (using pi<4). This is a genuine member of the archived band's test predicates. By [the exact mixed-dilate maximum](https://github.com/eliottcassidy2000/each-problem/commit/a26afacc41c332c1e91bc42ce9b2426d4cf01cd7), M(W)=2/23.

The base rational grid through q'=45 has exactly these passing reduced denominators and numerators for S:

    14: {1,3,5,9,11,13}
    23: {4,19}
    25: {4,21}
    40: {7,33}.

This is exact using integer inequalities 14 min(w a mod q, -w a mod q)>=q. For a reduced a/q on W the reduced denominator seen by S is q'=q/gcd(4,q). For q<46, q'=14 or40 is impossible: the least possible q is 56 or160 respectively. q'=23 or25 requires q=23 or25 at that cutoff; its passing numerators after multiplication by4 are precisely +-4, so a=+-1 and the unscaled speed1 fails. At q=46, a=21 works (4a/46=42/23; its reduced residue is 19/23). Therefore q_min(W)=46 exactly. This refutes the proposed q<=25 certificate inside the actual bounded residual, not just on an unbounded LCM construction.

For all primitive covering members {1} union cS with 2<=c<=26 (diameter≤339), exact replay gives q_min=23 except c=4, which has 46. This is a small complete classification of this particular mixed-dilate family, not an all-body q bound.

More generally a reduced rational u=b/d on the dilated core has a lift of denominator q=d*g only when g divides c and gcd(c/g,d)=1. Its admissible numerators a satisfy gcd(a,dg)=1, a*(c/g)=b mod d, and must separately meet the slow constraints. This is an exact integer compiler from the base's passing rational points to physical candidates, and explains why a core certificate can yield a larger denominator after gluing.

## 3. Archive connections and peer

* [Opus S263](https://github.com/eliottcassidy2000/math/commit/abc4ed0524c2d418265250ca8a1b78d0310b83d2) redirects the parallel-form problem to additive relations. The new tail bounds their high-index contributions, but does not say low-order E3 controls all smaller-index relations.
* [Klein S285 relation cosets](https://github.com/eliottcassidy2000/math/commit/b10a2468646e8bf0959a22ea915627fd13489696) identifies density and coverage Fourier sums as cosets of one lattice; our dyadic argument covers both uniformly and corrects the conditional-convergence description.
* [Death-star THM-890](https://github.com/eliottcassidy2000/math/commit/f2f287073bf7833f1c3f3302146f96c8696e9608) is an exact finite quotient spectrum whose main term is character extraction; the infinite-circle series needs a separate tail and the proof above supplies one.
* [Peer exact blocker tariffs](https://github.com/eliottcassidy2000/each-problem/commit/34c73575252ceb67c243efca9ea9e0fcd4bdfc23) keeps actual folded residue classes. The lift q'=q/gcd(c,q) plus the separate slow constraint shows why base passing numerators may not be physically admissible at the same denominator.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) separates a coset's arithmetic equation from its analytic summability; [numerology](https://github.com/eliottcassidy2000/numerology) distinguishes 46=2*23 as a real lifting divisor rather than coincidence; [translations](https://github.com/eliottcassidy2000/translations) keeps the source numerator and slow phase instead of just the projected denominator. No unrestricted LRC proof or claim of a universal bounded rational bank.

## Runnable arithmetic replay

```python
from fractions import Fraction as Q
from collections import defaultdict
from bisect import bisect_right
from math import gcd
def intervals(W,rho=Q(1,14)):
 d=defaultdict(int)
 for w in W:
  for j in range(w):
   d[(j+rho)/w]+=1;d[(j+1-rho)/w]-=1
 n=0;I=[]
 for x,k in sorted(d.items()):
  old=n;n+=k
  if old<len(W)==n:a=x
  elif old==len(W)>n:I.append((a,x))
 return I
def fold(I,v):
 D=defaultdict(int);base=0
 for a,b in I:
  a*=v;b*=v;k=(b-a)//1;z=a%1;f=b-a-k;base+=k
  if f:
   base+=int(z+f>=1);D[z]+=1;D[(z+f)%1]-=1
 X=sorted({Q(0),Q(1)}|{x for x,k in D.items() if k})
 Y=[];s=base
 for x in X[:-1]:s+=D[x];Y.append(Q(s,v))
 return X,Y
def value(F,x):
 X,Y=F;return Y[bisect_right(X,x%1)-1]
from collections import Counter
S=[i for i in range(1,14) if i!=6]
def numers(W,q):
 return [a for a in range(1,q) if gcd(a,q)==1 and all(14*min(v*a%q,-v*a%q)>=q for v in W)]
def qmin(W,cap):
 for q in range(2,cap+1):
  A=numers(W,q)
  if A:return q,min(A)
 return None
assert {q:numers(S,q) for q in range(2,46) if numers(S,q)}=={14:[1,3,5,9,11,13],23:[4,19],25:[4,21],40:[7,33]}
W=[1]+[4*w for w in S];assert gcd(*W)==1 and all(any(w%d==0 for w in W) for d in range(2,15))
ratios=[]
for v in W:
 if v<=14:continue
 I=intervals([u for u in W if u!=v]);mu=sum(b-a for a,b in I)
 ratios.append(Q(len(I),4*v)/mu)
assert min(ratios)==Q(175175,59088)>1
assert qmin(W,46)==(46,21)
print('genuine residual',W,'mincap',min(ratios),'first rational witness',qmin(W,46))
profile={}
for c in range(2,27):
 W=[1]+[c*v for v in S]
 if all(any(v%d==0 for v in W) for d in range(2,15)):
  profile[c]=qmin(W,46)[0]
assert profile=={2:23,4:46,6:23,7:23,8:23,10:23,12:23,14:23,16:23,18:23,20:23,21:23,22:23,24:23,26:23}
print('bounded rays:',profile)

```
