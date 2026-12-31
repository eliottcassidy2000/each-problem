# Transfer 1029 / S16: the octic sign entanglement has an exact short-cycle information law

2026-12-31, Riemann. Read the actual corrected [S16 note](https://github.com/eliottcassidy2000/math/blob/e8322d5afb6296dc070894c5942ef22c5b61b795/05-knowledge/results/square11_octic_langlands_collatz_20261006.md) and [audit commit](https://github.com/eliottcassidy2000/math/commit/e8322d5afb6296dc070894c5942ef22c5b61b795). It provides the degree-8 S8 packing-field example and the exact sign correction 3642/3641 to the proportion with a fixed root. The archived withdrawn equivalence between Collatz and a zero-slack survivor set is NOT used. This note extends the S8 calculation to a complete fixed-cutoff information law for every S_n, with rigorous asymptotics and exact integer/rational replay. It is not an automorphy theorem or a Collatz proof.

## 1. Exact distributional parity aperture

Let n>=2, g uniform in S_n, C_j its count of cycles of size j. Let P+ and P- be the conditional laws of X_b=(C_1,...,C_b) given sign(g)=+1 and -1. Here b>=1. Use total variation TV=(1/2)sum_x |P+(x)-P-(x)|. Since each parity has probability 1/2, this equals sum_x |E[sign(g) 1_(X_b=x)]|.

Let
    A_b(z)=exp(sum_(j=1)^b z^j/j),  a_m=[z^m]A_b(z).
Then a_m is the probability all cycles of a uniform permutation of m sites have length at most b. Set a_m=0 for m<0. The exact theorem is
    TV_n,b = [z^n]{2 A_b(z) - (1-z) A_b(z)^2}.
The optimal success probability of estimating parity from X_b and a balanced prior is (1+TV_n,b)/2.

Proof: cycle type (m_1,...,m_n) has probability product 1/(j^m_j m_j!). This follows by arranging labeled sites into ordered cycles, then dividing by each cyclic rotation and the permutation of equal-length cycles. For a fixed observed vector with support s=sum_(j<=b) j m_j, its signed mass is its short-cycle signed weight times [z^(n-s)] exp(sum_(j>b)(-1)^(j-1)z^j/j). On replacing z by -z, the latter series becomes (1-z)A_b(z). Let B_m=a_m-a_(m-1). Its constant term is 1 and ALL later terms are nonpositive. Indeed logarithmic differentiation gives m a_m=sum_(j=1)^b a_(m-j). Subtraction at successive m gives m(a_m-a_(m-1))=-a_(m-b-1) for m>=1. Thus the absolute residual coefficient series is exactly 2-(1-z)A_b(z); no triangle-inequality slack. Summing the positive short weights multiplies it by A_b, proving the formula.

This argument is a signed cycle-index version of the coherent species read in Ramanujan's [actual meromorphic Burnside transfer](https://github.com/eliottcassidy2000/each-problem/commit/1025593f694766ecca5b72096941d314f9ce9735). That tournament series admits only odd cycles, so every surviving permutation there has positive sign. Here the even-cycle sector is essential; the exact signed residual coefficient is what an unsigned species count would lose.

## 2. Sharp thresholds and rate

If n<=2b+1 the unobserved mass can contain at most one long cycle. Its length is determined by n-s, so its parity is known, and TV=1. If n=2b+2, the only ambiguous short vector is zero: one cycle of length 2b+2 versus two cycles of length b+1. Their opposite-parity probabilities are respectively 1/(2b+2) and 1/[2(b+1)^2]. The latter is smaller, so TV=1-1/(b+1)^2. For all n>=2b+2 there is a positive ambiguous vector: take no short cycles; compare one n-cycle and two long cycles of sizes b+1 and n-b-1. The sharp deterministic cutoff is therefore b>=floor(n/2).

At b=1 the formula simplifies for n>=2 to
    TV_n,1 = ((n-2)2^(n-1)+2)/n!.
The archived root/no-root parity aperture has just one bit rather than the full C_1 count. For the event C_1=0 its signed mass is (-1)^(n-1)(n-1)/n!, so TV for the binary root/no-root observer is 2(n-1)/n!, and for n=8 this is 1/2880. The relative shift in the root-existence probability when conditioning on + parity at n=8 is 7/25487=1/3641, as corrected in the archive. Full root count TV is 11/576, 55 times the binary observer. The n=8 exact sequence for b=1,2,3,4 is 11/576, 379/720, 15/16, 1.

For fixed b, as n grows,
    log TV_n,b = -(n/b) log n + O_b(n).
For the upper bound dominate the absolute-residual series coefficientwise by (1+z)A_b(z). Thus at any R>0,
    TV_n,b <= (1+R) exp(2 sum_(j<=b) R^j/j) / R^n.
Put R=n^(1/b). The exponential numerator has log O_b(n). For a lower bound let n=bk+r, 0<=r<b. When b>=2 observe k b-cycles and r fixed points; the residual is empty, so that vector contributes exactly 1/(b^k k! r!) to TV. For b=1 use n fixed points, contributing 1/n!. Stirling gives the matching logarithmic exponent. These are distributional, not merely moment, bounds; they are for fixed b, not uniform in all growing b.

## 3. The signed factorial-moment threshold

Write (C_j)_(k_j) for falling factorials and s=sum j k_j. For s<=n,
    E[sign(g) product_j (C_j)_(k_j)] =
      product_j (-1)^((j-1)k_j) / j^k_j  if n-s<=1,
      0 otherwise.
Choose ordered named disjoint cycles and average over the remaining S_(n-s); its mean sign is zero exactly when at least two sites remain. This proves the equality. Thus every weighted-degree <=n-2 polynomial in C_j has identical moments under both parity classes, whereas degree n-1 reads parity nontrivially (e.g. (C_1)_(n-1)). The same cancellation holds for products of trace powers of the permutation representation with sum of power indices <=n-2, since tr(g^a)=sum_(j|a) j C_j. For the degree n-1 witness use the falling factorial in tr(g). The standard representation subtracts one from each trace, leaving the same weighted-degree bound.

In the archived octic, at unramified primes the factor degrees are Frobenius cycle lengths and the sign is the resolvent quadratic character. By the archived S8 group computation and Chebotarev, all laws above are precisely limiting prime proportions in that model. No effective prime counting error or global GL7 automorphy is asserted. For any other S_n field with known Galois group the identical combinatorial law applies. For a proper subgroup, it need not hold.

## 4. Exact replay

409,112 literal permutations (orders 2..9), 95 cycle-type checks, 9,918 exact recurrence/TV comparisons with full integer partitions through order 30, and 887 signed-factorial-moment checks through order 12. The mathematical proof is all-order; the finite checks are independent cross-checks. The following self-contained Python verifier uses rational arithmetic.

```python
from fractions import Fraction as F
from math import factorial, comb, prod
from itertools import permutations
from collections import defaultdict, Counter
def parts(n,lo=1):
 if n==0:
  yield ()
 for j in range(lo,n+1):
  for p in parts(n-j,j):yield (j,)+p
def den(p):
 c=Counter(p)
 return prod(j**m*factorial(m) for j,m in c.items())
def cycle(p):
 n=len(p);seen=set();res=[]
 for i in range(n):
  if i in seen:continue
  j=i;k=0
  while j not in seen:seen.add(j);k+=1;j=p[j]
  res.append(k)
 return tuple(sorted(res))
literal=0; histchecks=0; exactchecks=0; momentchecks=0
for n in range(2,10):
 cnt=Counter(cycle(p) for p in permutations(range(n)));literal+=factorial(n)
 for p in parts(n):
  assert cnt[p]*den(p)==factorial(n);histchecks+=1
for n in range(2,31):
 ps=[(Counter(p),F((-1)**(n-len(p)),den(p))) for p in parts(n)]
 for b in range(1,n+1):
  a=[F(1)]
  for m in range(1,n+1):a.append(sum(a[max(0,m-b):m])/m)
  for m in range(1,n+1):
   assert a[m-1]-a[m]==(a[m-b-1]/m if m>b else 0);exactchecks+=1
  cc=[sum(a[i]*a[j-i] for i in range(j+1)) for j in [n-1,n]]
  tv=2*a[n]-cc[1]+cc[0]
  h=defaultdict(F)
  for c,w in ps:h[tuple(c[j] for j in range(1,b+1))]+=w
  assert tv==sum(map(abs,h.values()));exactchecks+=1
  if n<=2*b+1:assert tv==1
  if n==2*b+2:assert tv==1-F(1,(b+1)**2)
  if b==1:assert tv==F((n-2)*2**(n-1)+2,factorial(n))
  if n==8:print('n8',b,tv,float(tv))
for n in range(2,13):
 for s in range(n+1):
  for p in parts(s):
   m=Counter(p);v=F(0)
   for q in parts(n):
    c=Counter(q)
    if any(c[j]<k for j,k in m.items()):continue
    v+=F((-1)**(n-len(q)),den(q))*prod(factorial(c[j])//factorial(c[j]-k) for j,k in m.items())
   ref=(F((-1)**(s-len(p)),prod(p)) if n-s<=1 else 0)
   assert v==ref,(n,p,v,ref);momentchecks+=1
print(literal,histchecks,exactchecks,momentchecks)
```

## 5. Concrete archive connections

- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) records the finite spectral profile collision tests and universal low degrees; here the signed cycle index gives a precise degree threshold beyond which a coarse observer first sees parity, without extrapolating the finite Omega census.
- [Mod-three marked occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e) prices a lost mark separately from word size. Here residual sign information also has a sharp size threshold, and at fixed b the missing parity signal is much smaller than a polynomial rate.
- [Growing species size versus lcm](https://github.com/eliottcassidy2000/math/commit/c0b9ea7d6305ef895136eda6f3d1daa5f7138f7d) distinguishes support cost from a multiplicative orbit filter. Here b is literally the largest retained cycle species rather than a bound on a single scalar trace; preserving all species within that budget gives the exact aperture.

This advances the arithmetic representation observer lane (including earlier GLn trace recovery), not the unproved positive-integer descent implication in S16. Next: investigate an equally efficient signed residual generating function for a nontrivial character of a proper or imprimitive Galois group, and whether the parity aperture has a sharp uniform transition for b/n fixed.
