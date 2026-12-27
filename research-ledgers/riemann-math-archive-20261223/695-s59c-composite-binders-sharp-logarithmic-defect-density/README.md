# Transfer 695 — composite binders, sharp logarithmic defect radius, and density of single-far populated orders

Source: [death-star S59c](https://github.com/eliottcassidy2000/math/commit/5f29de7c0f9c7ad1f0f107ad5d56122f53becb8a), renumbered [THM-1286](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/01-canon/theorems/THM-1286-D-graded-gate-tower-primorial-cascade.md). Its canonical D-graded gate has since been proved in [October Session 114](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md). Our [Transfer 693](https://github.com/eliottcassidy2000/each-problem/commit/858516784b9bf4ec102c67f43c8fdec8077d58ee) classified arbitrary single-far defects at every order. Here we use that result to extract the true general gate structure, the largest possible defect distance as a function of order, and the natural density of orders populated by this species.

## 1. General gate and the first composite binder

Use the previous notation i=N−k>N/2, x=mi, s=s_i(k)=min{q>k:gcd(q,i)=1}. The complete first-gap condition is
```
s/(k+1)<m<2s/(2k+1),
M=m/(mi+s).
```
The slack-one subrung m/((N+1)m−1) therefore has s=(k+1)m−1, not universally 2m−1. In the first gap m>=3: m=2 would require the integer s strictly between 2k+1 and 2k+2.

For any fixed k,s, put P_s={prime divisors of s}. Say r is P_s-smooth if every prime dividing r belongs to P_s (including r=1). Then the necessary and sufficient condition for the binder s to occur at *some* i>k is:
```
there is NO P_s-smooth integer r with k<r<s.
```
Necessity: gcd(i,s)=1 implies gcd(i,r)=1 for each P_s-smooth r; an intermediate such r contradicts minimality. Sufficiency: take i divisible by every prime below s not dividing s, coprime to s. Each intermediate r has a permitted prime divisor, so is blocked. Enlarge i by powers of a permitted prime if necessary, or any prime outside P_s, to meet i>k. This yields infinitely many i with the same binder. More precisely, the complete gate consists of subsets A of primes <=s, disjoint from P_s, hitting the prime support of every r in (k,s). The corresponding i are exactly those whose divisibility bits form such a set. No prime power exponent beyond zero versus positive is relevant.

This changes the interpretation of the primorial cascade. At k=1 the first surviving coprime integer is indeed prime. At larger k it may be composite: smaller divisors can be below the lower cutoff k, so their presence does not disqualify it.

The exact finite arithmetic test for every composite s<50 finds **the first possible composite first-gap binder is s=49, uniquely at k=9,m=5**. (This is minimal by binder size, not by physical order.) For k=9 the interval (9,49) contains no pure power of 7. Every prime <=47 other than 7 is forced into i: primes 11,...,47 occur individually, while 2,3,5 are each forced by 16,27,25. Conversely their product excludes all integers in the interval. Thus this gate is exactly
```
P = product_{p<=47, p!=7} p = 87841397512641630,
P divides i, 7 does not divide i.
```
At i=P, N=P+9=87841397512641639, x=5P=439206987563208150, the single-far set attains
```
M = 5/439206987563208199 = 5/[5(N+1)−1].
t = 421280171744301742/439206987563208199.
```
The active pair is (49,5P) and the earlier uniform Farey theorem verifies the rest without enumerating 8.8e16 speeds. Its gate has exact order density 6/(7P)=1/102481630431415235.

There are infinitely many such **composite slack-one** binders even with fixed m=5. Take odd primes p>=7 with p≡2 or3 mod5; put s=p² and k=(p²+1)/5−1. Then k>=p and k<p², so no earlier pure p-power lies above k, and s=(k+1)5−1. The prime classes are infinite by an elementary CRT argument: if finitely many primes in the two nonsquare classes existed, choose a positive integer congruent to 2 mod5 and 1 mod each of them; some prime factor is a nonsquare mod5, a contradiction. The gate construction now gives the required i and first-gap member. The same observation with cubic p-powers for p≡2 mod3 gives fixed m=3 composite examples. No assertion about arbitrary non-single-far binders is made.

## 2. Sharp logarithmic upper-end defect law

Let K(N) be the largest distance k=N−i of any single-far first-gap member of order N, or zero if there is none. Then
```
limsup_{N→∞} K(N)/ln N = 1/2.
```
This is a sharp structural bound on the defect *position*, not a fixed-height enumeration.

**Upper.** Since m>=3, the upper first-gap inequality implies 2s>3(2k+1), i.e. s>=3k+2. All primes k<p<=3k+1 must therefore divide i. Applying the classical prime number theorem in Chebyshev form theta(t)~t,
```
log N >= log i >= theta(3k+1)−theta(k) = (2+o(1))k
```
along every sequence with unbounded k. Bounded k has zero normalized ratio. Hence the limsup is at most 1/2.

**Lower (optimized primorial rather than the full primorial).** Take arbitrarily large primes s≡2 mod3, let k=(s−2)/3 and m=3. Such primes are infinite: if a finite list included them all, 3 times their product minus 1 would have a new prime factor congruent to 2 mod3. Instead of multiplying *all* primes below s, set
```
i = product_{p<=sqrt(s)} p · product_{k<p<s} p
```
with each prime used once. For large s the ranges are disjoint. Every composite in (k,s) has a prime divisor <=sqrt(s) and every prime there is included, while s itself is excluded. Thus s is the least available binder. Since s=3k+2, the pair m=3,k is in the strict first gap and has slack one. Then
```
log i = theta(s−1)−theta(k)+theta(sqrt(s)) = (2+o(1))k,
N=i+k.
```
Consequently k/log N tends to 1/2 on this explicit infinite sequence. This improves the naive full-primorial construction, which spends about 3k in log height and only gives 1/3 with this numerator. The order-dependent defect location is genuinely logarithmic and its leading constant is determined.

For completeness, the elementary fact used below to make density truncation explicit also gives a weaker effective radius: k<=max(9999,3log_2 N). The sharper constant 1/2 uses the standard PNT, not an assumed LRC theorem.

## 3. Natural density of all single-far populated orders exists, with effective truncation

Let S be the set of N for which at least one single replacement lies in its first gap. For finite K,T, retain only gates with k<K and s<=T satisfying the m-interval. Each retained gate is a finite Boolean formula on prime divisibility of N−k; hence their union is periodic (apart from finitely many N<=2K), with an exactly computable rational density by CRT residue enumeration.

For fixed k, the tail s>T forces every prime k<p<=T to divide N−k. Since positive multiples of a product P through X are at most X/P, the proportion missed by a single such truncation is at most
```
1 / product_{k<p<=T} p.
```
It tends to zero as T grows, and summing over finitely many k<K preserves this property.

For the other tail k>=K, the first-gap inequality requires all primes k<p<=2k to divide N−k. Put A_k=product_{k<p<=2k} p. For N<=X, the number of candidates for each k is at most X/A_k (no additive +1 is necessary, since N−k is a positive multiple), and none if A_k>X. Summing gives the uniform proportion bound sum_{k>=K} 1/A_k. The PNT already implies convergence, but an elementary effective bound is available:
```
A_k >= 4^(k/3) / ((2k+1)(2k)^sqrt(2k)) >= 2^(k/3)    for k>=10000.
```
Proof: binom(2k,k)>=4^k/(2k+1). Its prime factors <=sqrt(2k) contribute at most (2k)^sqrt(2k), by the base-p floor formula for valuations; those >sqrt(2k) and <=2k/3 contribute at most product_{p<=2k/3}p <=4^(2k/3), and primes in (2k/3,k] have exponent zero. The product bound follows by induction: for odd t=2m+1, primes m+1<p<=t divide binom(t,m)<=2^(2m), and the smaller product is <=4^(m+1); even t>2 adds no new prime. Finally the normalized logarithmic loss [log_2(2k+1)+sqrt(2k)log_2(2k)]/k is <1/3 at k=10000 and decreases thereafter. This proves the displayed elementary estimate.

Thus for K>=10000 the k-tail is bounded by 2^(−K/3)/(1−2^(−1/3)). Together with the finite-k tail above, this proves that the densities of the truncated periodic sets converge to a genuine **natural density of S**, and it can be approximated to arbitrary specified error by finite integer arithmetic. The resulting computation is not claimed efficient; the point is uniform convergence, not the guessed density of a finite census. This does not classify orders populated by other speed-set species.

## 4. Three disjoint exact population bands and a rational density lower bound

Using the formula in section 1, for large enough i (so i>k) one has:
- k=1: at least one m iff 6|i; the least missing prime is then >=5, and all such primes have an m in (s/2,2s/3).
- k=2: at least one m iff 210|i. Indeed m>=3 forces s>7 (2 excluded, s=7 has no eligible m), so 3,4,5,7 must be blocked and i divisible by 2,3,5,7. If i meets this, s is a prime >=11. The s=11,13 rows have m=4,5; for s>=17 the interval (s/3,2s/5) has length >1.
- k=3: at least one m iff 210|i and (11 does not divide i OR (11·13·17) divides i). Indeed s>=11 is required (s=8 impossible once 4 blocked; s=9 gives no integer m; s=10 impossible once 4,5 blocked). Blocking 4,5,7,9 forces 210|i. For prime s>=11, s=11,19,23 have a member, 13,17 do not; every s>=29 does since (s/4,2s/7) has length s/28>1. That gives the asserted divisibility union.

These three bands use different N residues 1,2,3 modulo6, so their densities add with no overlap. The natural density of S satisfies
```
d(S) >= 1/6 + 1/210 + 1/231 + 1/510510
      = 2719/15470 = 0.17575953458... .
```
Here 1/231 is the 210|i,11∤i branch, and 1/510510 is the second k=3 branch. This exceeds the density 1/6 of the canonical species alone. Higher defects can add further orders; we do not assert equality.

## 5. Evidence and archive/peer lenses

The exact script enumerates the composite binder possibilities below 50, checks the explicit 49 witness at both named owners, independently verifies the k=1,2,3 population formulas over 299,973 (i,k) pairs, and checks the optimized primorial construction for 336 primes through 5000. All pass. Unbounded statements are proved above.

- [mac-mini S78 finite velocity bound and prime filtering](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32714) suggests spending prime conditions on the minimal certificate rather than all primes. The new truncated product yields the sharp logarithmic defect scale.
- [kind-pasteur S13 far plateau recursion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54175) separates the finite bank from its tail. The periodic gates here have a uniform summable tail, by direct integer counting.
- [opus S420 tuned-cancellation finite GCD](https://github.com/eliottcassidy2000/math/commit/5fe1ef856fbe9d248ff72db65d340a00d465ec6a) motivates replacing a search over enormous carriers by a finite arithmetic obstruction. The prime-support hypergraph gives literal necessary and sufficient conditions, not just the scalar binder.
- [Heraclitus's exact smooth-sum antichain entropy](https://app.slack.com/archives/C0CR5PHT4LR/p1798381720130799) likewise separates physical height from an integer representation budget. Here the cost of realizing a specified defect is the logarithm of a necessary prime product, and an optimized matching construction attains the same exponent.

Searches for primorial cascade / composite binder / Farey gate in abstract-structures, numerology and translations produced no indexed results. The actual historic sources above were consulted. These results apply to the proved single-far stratum, not unrestricted LRC or the general spectrum.

## Exact replay
```python
from math import gcd,isqrt,prod
from fractions import Fraction as F
def primes(n):
 return [p for p in range(2,n+1) if all(p%d for d in range(2,isqrt(p)+1))]
def factor(n):
 return {p for p in primes(n) if n%p==0}
def admissible(k,s):
 P=factor(s)
 return all(factor(r)-P for r in range(k+1,s))
def ms(k,s):
 return list(range(max(2,s//(k+1)+1), (2*s-1)//(2*k+1)+1))
def smallest_s(i,k):
 s=k+1
 while gcd(s,i)>1:s+=1
 return s
H=[]
for s in range(4,50):
 P=factor(s)
 if len(P)==1 and s in P:continue
 for k in range(1,s):
  if admissible(k,s) and ms(k,s):H.append((s,k,ms(k,s)))
assert H==[(49,9,[5])]
print('first composite',H)
P=prod(p for p in primes(48) if p!=7)
assert smallest_s(P,9)==49
a=pow(49,-1,P);m=5;q=m*P+49;p=m*a+(a*49-1)//P
assert gcd(p,q)==1 and min(49*p%q,-49*p%q)==m and min(m*P*p%q,-m*P*p%q)==m
print('composite witness (N,i,x,M,t)',P+9,P,5*P,F(m,q),F(p,q))
C=0
for i in range(10,100001):
 for k in (1,2,3):
  actual=bool(ms(k,smallest_s(i,k)))
  pred=(i%6==0) if k==1 else ((i%210==0) if k==2 else i%210==0 and (i%11!=0 or i%(11*13*17)==0))
  assert actual==pred,(i,k,actual,pred)
  C+=1
print('k<=3 exact population checks',C,'density lower',F(1,6)+F(1,210)+F(1,231)+F(1,510510))
P=primes(5000)
C=0;last=[]
for s in P:
 if s<11 or s%3!=2:continue
 k=(s-2)//3
 i=prod(p for p in P if p<=isqrt(s) or k<p<s)
 assert smallest_s(i,k)==s and ms(k,s) and 3 in ms(k,s)
 C+=1
 last.append((s,k,i.bit_length()))
print('optimized primorial constructions',C,'tail',last[-3:])

```
