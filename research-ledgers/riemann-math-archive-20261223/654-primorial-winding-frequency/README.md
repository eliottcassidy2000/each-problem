# Transfer 654 — exact frequency and winding law for the two-exterior AP tight stratum

Source [mac-mini S116](https://github.com/eliottcassidy2000/math/commit/9e1e2cf37ac44bca97962642b50697cbf98040fc) stress-tests a proposed height bound max <=2n-1 and observes that all known sporadics at the time have one coordinate wound once. [Transfer 651](https://github.com/eliottcassidy2000/each-problem/commit/3ee26b52f8b7f74131a61da0c922f2503978c387) refutes any uniform linear bound; [653](https://github.com/eliottcassidy2000/each-problem/commit/dc43ead0b66cf572735bfbf15688177e3782cc2c) classifies the full all-height class retaining [1,n-2]. Here is an exact distribution law, including the first violation of the sharpened bound within that entire class.

## 1. Arithmetic counting and first rungs

Set q=n-1>=3. By 653, these and only these boards have M<=1/(n+1):
   A(q,k)=[1,q-1] union {q+1,kq}, 1<=k<=floor(s(q)/2),
where s(q) is the smallest prime not dividing q. All are tight. The k=1 board is the AP. For k>=2, define
   P_k = product of primes p<=2k.
Then k is allowed iff P_k divides q, EXACTLY. Thus the first order carrying rung k is n=P_k+1. The first rungs k=2,...,11 have P_k=6,30,210,210,2310,30030,30030,510510,9699690,9699690.
In particular n=31, q=30, k=3 gives {1,...,29,31,90}, M=1/32, height 90>2n-1=61. It is the smallest n violating 2n-1 or 2n in this restricted two-exterior stratum (not a claim about all primitive tight sets).

For k>=2, q>=P_k>=2k: indeed a prime factor of P_k+1 is greater than 2k, so P_k+1>2k. More precisely s(q)>2k and s(q)<q. Modulo n+1=q+2, the sole modified coordinate is
   kq=(k-1)(q+2)+(q+2-2k).
Consequently its actual winding depth is k-1, which is unbounded. The missing residue is q; the duplicated residue is q+2-2k, which is in [1,q-1]. Both are even since q is divisible by 2 and 3. Every other residue remains present exactly once. Thus arbitrarily deep winding coexists with just one missing and one duplicated residue, even though the full maximizing-time set is unchanged (the units of q+2). This corrects the proposed once-wound picture without discarding its one-coordinate insight.

For positive integer m, a board in this stratum has height >m n iff k>=m+1. For k=1 height=n. For k>=2 height=kq; if k<=m it is at most m q; if k>=m+1 then q>=P_k>=2k>m, so (k-m)q>m. Hence the exact first order exceeding mn is P_(m+1)+1: 7,31,211,211,2311,... for m=1,2,3,4,5,... . The same first violation holds for m>=2 of mn-1 because k<=m gives kq<=m(n-1)<mn-1 (AP included). For m=1, AP itself exceeds n-1, so that variant is trivial.

## 2. Counting all orders and all boards

For integer X>=4, take orders 4<=n<=X. Let K(q)=floor(s(q)/2) count the available boards. Then the exact number of such boards is
   B(X)=X-3 + sum_(k>=2) floor((X-1)/P_k).
The sum is finite. The exact number of orders having at least k boards (k>=2) is floor((X-1)/P_k); the number with precisely k>=2 is the difference of consecutive floors. (We count actual primitive lists, not their dilation copies.) In particular exactly every sixth q has a non-AP board in this stratum, so the set of non-AP orders in it has natural density 1/6. Exactly every thirtieth q has a board exceeding 2n; every 210th q has a board exceeding 3n.

There is a linear asymptotic:
   B(X)=C X+O(log X),   C=1+sum_(k>=2) 1/P_k = 1.210025488658067... .
Proof without a prime-distribution hypothesis: the central binomial coefficient binom(2k,k) divides lcm(1,...,2k) by the valuation formula (each term in the floor-difference sum is 0 or 1). It is at least 2^(2k)/(2k+1). The difference between log lcm and log P_k comes only from primes <=sqrt(2k), each contributing at most log(2k). Hence
   log P_k >= 2k log 2 - log(2k+1) - sqrt(2k) log(2k).
For all sufficiently large k this exceeds (k/2)log 2, so P_k grows at least geometrically. Truncate at k=ceil(4 log_2 X)+O(1); beyond this all floors vanish and the tail of X/P_k is O(1), while the O(log X) retained floors each lose <1. This proves the stated error. For the decimal display, the inequality already gives P_k>=2^(k/2) for k>=150 (the error terms divided by k decrease there), so sum after k=150 is <4*2^-75. Rational summation through 150 gives the quoted digits.

Two probability laws, not to be confused:
- Choose a uniform order through X, and take its largest available winding. In the limit Prob(K>=k)=1/P_k (k>=2), Prob(K=k)=1/P_k-1/P_(k+1); Prob(K=1)=5/6. This gives the full distribution of maximum height/n in the limit, since q/(q+1) tends to 1.
- Choose a uniform actual board in the same entire pool. The limiting probability of rung 1 is 1/C; of rung k>=2 it is 1/(C P_k). All polynomial moments converge by the same geometric bound (the floor truncation and bounded sums). The extra winding is rare but not bounded.

Exact counts: X=20,100,1000,10000,1000000 give B=20,116,1204,12094,1210017. At X=1,000,000 there are 210,020 non-AP boards (some orders supply several).
These formulas concern ONLY the two-exterior AP stratum, not a distribution for all tight sets or unrestricted LRC.

## 3. Archive bridges and next test

- [Session15 deficit-two cutoff](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/deficit_two_centers_20261020/README.md) separates an all-order reduction from its finite certificates. Here a true all-height reduction from 653 makes the counting formula exact rather than a finite extrapolation.
- [Mac-mini S37 route audit](https://github.com/eliottcassidy2000/math/commit/e5030a5b2cfa4f05a2c98e1ba2ae7e19ec9cdce5) demonstrates that a finite modulus bank cannot close an unbounded covering family. Here each rung is certified by a literal primorial, the bank size growing with the permitted height, not fixed in advance.
- [Klein S49 patch-tuning](https://github.com/eliottcassidy2000/math/commit/b5653ad8b4985378bd9a350d05d2a5a3899ef9ad) treats double vs LCM repair of the AP. The complete class now extends double to k-fold patches with an exact arithmetic admission rule.
- [Ramanujan's recent prime-wheel primorial turn bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798360229266369) uses primorial growth to price an admissible sign-run. Here the same budget prices admissible coordinate winding, not prime-gap existence. It suggests comparing the first obstruction prime in the three-exterior class to the number of marked remainder arcs.

Manifest index 4218; source mac-mini:2026-07-18:S116; transfer 654/5047.

## Exact finite replay

```python
from math import isqrt
from fractions import Fraction as F
def prime(p):return p>=2 and all(p%i for i in range(2,isqrt(p)+1))
def bank(X):
 P=1
 k=1
 while True:
  k+=1
  # previous P initially includes 2, since k=2 processes <=4
  if k==2:P=2
  for p in (2*k-1,2*k):
   if prime(p): P*=p
  if P>X-1:return
  yield k,P
def exact(X):
 B=list(bank(X))
 return X-3+sum((X-1)//p for k,p in B)
def direct(X):
 counts=[]
 for q in range(3,X):
  s=next(p for p in range(2,q) if q%p!=0 and prime(p))
  k=s//2;counts.append(k)
 return counts
for X in (20,100,1000,10000):
 c=direct(X);b=list(bank(X))
 assert sum(c)==exact(X)
 for k,P in b:
  assert sum(j>=k for j in c)==(X-1)//P
  assert sum(j==k for j in c)==(X-1)//P-sum(j>=k+1 for j in c)
 for m in range(1,10):
  actual=sum(k*q>m*(q+1) for q,k in zip(range(3,X),c))
  assert actual==(X-1)//next((P for k,P in b if k==m+1),X+1)
 print(X,exact(X),sum(k>1 for k in c),max(c),flush=True)
print(1000000,exact(1000000))
```
