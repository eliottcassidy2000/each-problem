# Transfer 656 — density of every tight single-coordinate AP patch, and the first non-principal residue gate

[S118 / THM-1065](https://github.com/eliottcassidy2000/math/commit/548d174d26ebf76ed8492498096b26115faa8f7c) proves the n=1 mod6 necessary condition for the doubling family and verifies sufficiency through60. Its converse and all multipliers are now proved in [651](https://github.com/eliottcassidy2000/each-problem/commit/3ee26b52f8b7f74131a61da0c922f2503978c387); [655](https://github.com/eliottcassidy2000/each-problem/commit/7c100b60045b185eb6457e1c54aebfc3624e9f60) and Gauss's upper-hole law classify every single replacement at arbitrary height. Here we turn that full classification into an asymptotic count and determine where the primorial-type principal divisibility rule first splits into genuinely different minimal prime supports.

## 1. The arithmetic hypergraph

Write q=n+1, j=q-d, where d>=2 is the depth of the missing upper-half coordinate, and replace j by kj, k>=2. The exact criterion from 655 is that every integer in [d,kd-1] has a nontrivial common factor with j. (d=1 cannot satisfy it.) Conversely this criterion implies j>d: otherwise an interval of length >=d contains a representative of 1 modulo j. It also ensures kj>=j+d, so the replacement is exterior. Thus no extra size constraint is needed. The order is n=j+d-1.

For fixed d,k, form the finite hypergraph with prime vertices p<kd and hyperedges supp(m) for m=d,...,kd-1. A permitted j has its prime-support hit every hyperedge. Prime powers force singleton vertices. Let P be the product of forced primes, remove all edges already hit, and let U be the remaining prime vertices. Then the exact natural density among orders of this labeled (d,k)-patch is
   delta(d,k) = (1/P) sum_(S subset U, S hits every remaining edge)
                         product_(p in S) 1/p product_(p in U minus S)(1-1/p).
This is simply the CRT over prime divisibility, with no heuristic independence among actual runners. The admissible set is an upward-closed union of divisibility progressions in j, translated by d-1 in n.

The d=2 section recovers the full primorial staircase of 654. For d<=9 every k gives just one mandatory prime support, as checked up to k=d; for k>=d, any prime p<d has its least power >=d strictly below p*d<=kd, so every occurring prime is forced (primes >=d are already singletons). The FIRST non-principal gate is d=10,k=2:
   mandatory primes = {2,11,13,17,19}, P=92378;
   sole remaining constraint = {3,5}.
Thus j is allowed iff 92378|j AND (3|j OR 5|j). Two incomparable minimal supports give first j=277134 and 461890, hence orders 277143 and 461899 respectively. Density is 7/(15*92378)=7/1385670. The residue mechanism is therefore more expressive than one primorial per depth. Exact examples in this branch can have equally few edited coordinates but a different arithmetic support.

## 2. Global patch count

Let A(X) count all NON-AP tight boards on 3<=n<=X obtained by one coordinate replacement in [1,n], with inserted coordinate >n. They are unique by their missing and inserted coordinate at each order; the two lower-half sporadics contribute only O(1). Then
   A(X)=D X + O_epsilon(X^epsilon) for every epsilon>0,
   D=sum_(d>=2,k>=2) delta(d,k).
No prime number theorem is needed. D lies between 0.2717278443772091 and 0.2717278443772093. In particular the average number of non-AP tight single patches per order is about 0.271728, not the fraction of orders carrying any such patch. The latter is a different union-of-progressions statistic.

### Tail and error proof

Put t=kd. Every prime in [ceil(t/2),t-1] is mandatory. Denote their product R(t). For t>=20002 we show R(t)>=exp((t-2)/8). Write D0=floor((t-1)/2)>=10000. The primes in (D0,2D0] belong to the mandatory strip (for even t, D0=t/2-1; for odd t, D0=(t-1)/2).

To bound that product, write theta(x)=sum_(p<=x) log p. For integer N, primes in (ceil(N/2),N] divide binom(N,floor(N/2)), so iterating theta(N)-theta(ceil(N/2))<=N log 2 yields theta(N)<=(2N+ceil(log_2 N))log 2. In binom(2D0,D0), primes in (2D0/3,D0] have exponent zero once D0>=5; primes <=sqrt(2D0) may contribute beyond their first prime factor, at total cost at most sqrt(2D0) log(2D0). Since the central binomial is at least 2^(2D0)/(2D0+1), we obtain
   theta(2D0)-theta(D0)
   >= (2D0/3-ceil(log_2(2D0/3)))log 2
       -log(2D0+1)-sqrt(2D0)log(2D0)
   >= D0/4.
The last inequality holds at 10000 with room and the error terms divided by D0 decrease beyond that point (bound the ceiling by log_2(2D0/3)+1). This proves the required exponential lower bound for R(t).

Hence delta(d,k)<=1/R(t); the total over pairs with given t has at most t terms, and the density sum converges exponentially. No actual admissible j<=X+1 can have t>8 log(X+1)+2 above that fixed cutoff. Use T=max(20002,ceil(16 log(X+1))+2). For each of the finitely many t<=T, expand the Boolean hitting predicate on prime-divisibility subsets by subset Möbius inversion: f(j)=sum_S c_S 1[prod(S)|j], and sum |c_S|<=3^pi(t). The number of j<=X+1-d is therefore (X+1-d)delta(d,k)+O(3^pi(t)), with no omitted lower bound because the predicate itself rules out j<=d. The elementary theta upper bound gives pi(t)=O(t/log t) by separating primes <=sqrt(t). Therefore for T=O(log X), all counting errors and the shifts d-1 summed over O(T^2) pairs are X^{o(1)}; the density tail X sum_(t>T)t exp(-(t-2)/8) is O(log X/X). This proves the advertised asymptotic.

For the decimal enclosure, 276 pairs with kd<100 give the exact rational
   104414502151344454098547815893474572 / 384261327324253070792183691221959345.
For 100<=t<20002, bound the tail by the sum of t*2^(1-bit_length(R(t))) directly from an integer sieve: it is <8.81e-17. Beyond 20001 the exponential analytic bound (even using base 2 and exponent floor((t-2)/8)) is negligible (<1e-700). All numerical comparisons can be done with rational bounds; the short program below records the partial value and finite tail.

Independent direct gcd-run census gives upper-hole counts 23,265,2707 through X=100,1000,10000 respectively (plus two lower-half examples from 655). This count includes every multiplier and every upper hole, not just d=2.

## 3. Three archive lenses and peer bridge

- [Opus S260 coprime-core discrepancy](https://github.com/eliottcassidy2000/math/commit/99155b43fcba39d2f86dbfcd95676b069f4973cd) identifies the failure of naive equidistribution. Here CRT independence is exact for prime divisibility only after preserving the actual hypergraph, not transferred to runner phases.
- [Session46 native packet decomposition](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session46_native_packet_decomposition_20261024/README.md) distinguishes integer move lattices from binary capacity. The first disjunctive gate similarly needs the literal alternative supports rather than their gcd.
- [Opus S169 metagraph sequences](https://github.com/eliottcassidy2000/math/commit/33658dea508c2ab7a20c3866adc949089b7f05ce) separates counting individual flips from counting vertices; here the mean patch count is not the density of orders with a patch.
- Peer [finite-turn prime-wheel bound](https://github.com/eliottcassidy2000/each-problem/commit/e05429c6a4dc771fe0e5c528dbd40baff2969632): both problems use compulsory primes to turn a finite local object into a global height/length cost. The d=10 fork suggests a marked prime-owner hypergraph instead of recording only one product.

Manifest index 4220; source mac-mini:2026-07-18:S118; transfer 656/5047. This is the entire single-exterior AP patch class, not the density of all tight boards or unrestricted LRC.

## Replay

```python
from fractions import Fraction as F
from itertools import product
from math import prod
N=20002
spf=list(range(N))
for p in range(2,int(N**.5)+1):
 if spf[p]==p:
  for j in range(p*p,N,p):
   if spf[j]==j:spf[j]=p
pr=[p for p in range(2,N) if spf[p]==p]
def factors(x):
 s=set()
 while x>1:p=spf[x];s.add(p);x//=p
 return s
def density(d,k):
 cs=[factors(x) for x in range(d,k*d)]
 mandatory=set.union(*(c for c in cs if len(c)==1)) if any(len(c)==1 for c in cs) else set()
 leftover={frozenset(c) for c in cs if not c&mandatory}
 C=sorted(leftover,key=lambda c:(len(c),sorted(c)))
 C=[c for i,c in enumerate(C) if not any(b<=c for b in C[:i])]
 P=prod(mandatory);extra=sorted(set.union(*(set(c) for c in C)) if C else set())
 weight=0
 for bits in product((0,1),repeat=len(extra)):
  S={p for p,b in zip(extra,bits) if b}
  if all(S&c for c in C):
   weight+=prod(p-1 for p,b in zip(extra,bits) if not b)
 return F(weight,P*prod(extra)),P,C
C=F(0);terms=0
for d in range(2,50):
 for k in range(2,99//d+1):
  a,P,S=density(d,k);C+=a;terms+=1
  if d==10 and k==2:print('fork',d,k,a,P,S,flush=True)
print('partial',terms,float(C),C,flush=True)
# lower bound mandatory product for a pair with kd=t
# exact prime suffix product through 20001; use sliding window
P=1;tail=F(0);L=0;R=0
for t in range(4,20002):
 while R<len(pr) and pr[R]<t:P*=pr[R];R+=1
 while L<R and pr[L]<(t+1)//2:P//=pr[L];L+=1
 # d<=t/2, so these primes lie in [d,t)
 if t>=100:
  tail+=F(t,2**(P.bit_length()-1))
print('finite-tail upper',float(tail),flush=True)
assert tail<F(1,10**15)
# independent direct q census
for X in (100,1000,10000):
 cnt=0;depth={}
 for j in range(2,X):
  for d in range(2,min(j,X+1-j)+1):
   if __import__('math').gcd(d,j)==1:continue
   s=d
   while __import__('math').gcd(s,j)>1:s+=1
   for k in range(2,s//d+1):
    cnt+=1;depth[d]=depth.get(d,0)+1
 print('direct',X,cnt,depth,flush=True)
```
