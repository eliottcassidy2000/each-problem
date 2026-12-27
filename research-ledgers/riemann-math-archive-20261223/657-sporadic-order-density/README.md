# Transfer 657 — distinct-order density of all tight single AP patches, and unbounded simultaneous holes

[S119 / THM-1065](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe) supplies the historical unconditional Farey proof of the doubling class n=1 mod6. It is credited independently of our general upper-hole formula. [655](https://github.com/eliottcassidy2000/each-problem/commit/7c100b60045b185eb6457e1c54aebfc3624e9f60) classifies all one-coordinate AP replacements; [656](https://github.com/eliottcassidy2000/each-problem/commit/40fb007c4261adf6c972e517d0caf4394f43c907) counts their boards per order. Here we count DISTINCT orders and show arbitrarily many different holes can coexist at one order.

## 1. Exactly which congruence events are counted?

For n speeds, q=n+1, hole j=q-d, upper-hole patch j->kj is tight iff every m in [d,kd-1] has gcd(m,j)>1. Thus an order admits a non-AP upper-hole patch at depth d iff it admits the DOUBLE k=2. Higher multipliers cannot add new orders, though they add boards. There are just two lower-hole exceptions n=4,5; these do not affect density.

For each d>=2 take the prime-support hypergraph of d,...,2d-1. Enumerate its inclusion-minimal hitting sets H. Each H gives a named congruence cylinder
   n = d-1 (mod P_H),  P_H=product_(p in H) p.
The union over H is exactly the depth-d event E_d. This condition itself enforces j>d (an interval of length d contains a residue 1 modulo every j<=d), so every positive multiple j=P_H h with h>=1 gives a valid upper-hole board at n=j+d-1. We count positive orders n, ignoring the one irrelevant small representative n=d-1 of a cylinder until appropriate.

Overlaps of E_d are essential: for d2 (n=1 mod6) and d3 (n=2 mod30), the intersection is empty; for d2 and d4 (n=3 mod70), the intersection is n=73 mod210. At n=73 these are actual two different missing coordinates, not just extra multipliers. Thus summing per-depth densities would overcount as early as depth4.

## 2. Exact density and power-saving error

Let S(X) count n<=X admitting at least one non-AP tight one-coordinate replacement of [1,n] by a speed >n. Then
   S(X)=C X+O(X^(15/16)),
   0.2166818517729546 < C < 0.2166818517729549.
Compare the board count per order about 0.271727844377209 from 656: the difference is real simultaneous-patch multiplicity.

For any finite cutoff D, recursively merge cylinders as signed indicators: when adding C0, replace f by f+1_C0-f 1_C0. The product of two cylinders n=a mod M and n=b mod N is zero if gcd(M,N) does not divide b-a; otherwise it is their unique CRT cylinder mod lcm(M,N). Merge identical cylinders and drop zero coefficients. The density is the resulting sum of signed reciprocal moduli. Cylinders contained in a previously admitted cylinder can be skipped. This is exact integer arithmetic; no sampling and no exponential period expansion.

For D=49 the compiler needs just 76 admitted cylinders and 187 final signed terms. The union density is the rational
  5877349833130774216327784580894563 / 27124328987594334408860025262726542.
All d>=50 are bounded by the same tail certificate proved in 656: set t=2d and R(t)=product_(ceil(t/2)<=p<t) p, which divides every admissible j. The total density of these omitted events is at most sum_(t>=100) t/R(t)<8.81e-17+1e-700. Consequently the displayed decimal interval is rigorous, not a fit. Exact finite order counts through X=100,1000,10000,1000000 are respectively 21,216,2164,216678 including the two lower-hole exceptions. For these X the omitted depths cannot contribute at all: R(t)>X for every t>=100 by the same positive tail bound, together with the elementary exponential bound beyond t=20001. The replay gives the upper counts before adding the two exceptions.

For the asymptotic error, let D=floor((log X)/4). For all sufficiently large d, R(2d)>=exp((d-1)/4) by 656's elementary central binomial estimate. Thus the total number of orders with a hole d>D is bounded above by sum_(d>D) floor(X/R(2d))=O(X exp(-D/4))=O(X^(15/16)); same bound applies to X times the omitted density. For d<=D all residue events have period dividing P=product_(p<=2D)p. The elementary dyadic theta upper bound of 656 gives P<=exp((4D+ceil(log_2(2D)))log 2)=O(X^log 2 log X). A union of residue classes of a common period has counting error <=P. Small n=d-1 may be included by the cylinder test with j=0; this affects at most D orders and must be removed, as are any n<3. The finite cutoff error is therefore also O(X^(15/16)). Combining proves the asymptotic without a prime number theorem.

## 3. Arbitrarily many named holes at once

This is compatible with the small density. Construct a nested sequence of congruences for q:
- choose d1=2 and q=d1 mod L1, where L1=product_(p<2d1)p=6;
- given q=d_i mod L_i, choose d_(i+1)>d_i with d_(i+1)=d_i mod L_i;
- set L_(i+1)=product_(p<2d_(i+1))p and impose q=d_(i+1) mod L_(i+1).
Since L_i divides L_(i+1), every new constraint preserves all old ones. For q sufficiently large in this final progression, each j_i=q-d_i is positive and divisible by L_i. Every integer in [d_i,2d_i-1] has a prime factor in L_i, so each named hole admits a distinct tight doubling. Therefore for every r there are infinitely many orders, indeed a positive-density arithmetic progression, admitting at least r DISTINCT single-hole doubling patches. E.g. the first two choices d=2,8 give L2=30030 and n=7 mod30030, starting with n=30037.

On the other hand, >=r distinct depths implies one d>=r+1, so the density of such orders is O(exp(-r/4)) by the same omitted-event bound. The full limiting distribution of the number of distinct eligible depths exists: the finite-depth counts are periodic distributions, and the probability of differing from the infinite count is bounded by the exponentially vanishing omitted tail. Thus the hidden multiplicity is unbounded, with finite moments of every order.

## 4. Three archive interactions and peer connection

- [Session207 degree-three metagraph incidence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session207_degree_three_metagraph_20261106/README.md) separates source counts from edge multiplicities. Here the named depth and multiplier counts differ from the number of orders.
- [Klein S54 multi-metric witness sheaf](https://github.com/eliottcassidy2000/math/commit/5a0cb59c611a0d56ea340b4b5845bdb18961c69c) treats pointwise modulus witnesses; the CRT union now keeps the point of intersection rather than summing independent local measures.
- [Opus S7 bandlimiting threshold](https://github.com/eliottcassidy2000/math/commit/de27ae86b4f966c82859f1af38f44a82e2cf6b60) distinguishes truncation with a certified tail from a finite numerical heuristic. The compulsory-prime tail is the exact counterpart.
- Peer [fixed-H SCC factorization count](https://github.com/eliottcassidy2000/each-problem/commit/6af61e30ecec59a1b0d68fecb97c6b976403009f) differentiates multiplicities from realizable values. Here the new density is for realized orders, while the previous density counted actual patches; the nesting argument proves no fixed multiplicity bound exists.

Manifest index 4221; source mac-mini:2026-07-18:S119; transfer 657/5047. No claim about all tight sets or unrestricted LRC.

## Exact replay

```python
from math import gcd,prod
from fractions import Fraction as F
from collections import defaultdict
def factors(x):
 s=set();p=2
 while p*p<=x:
  if x%p==0:
   s.add(p)
   while x%p==0:x//=p
  p+=1
 if x>1:s.add(x)
 return s
def covers(d):
 cs=[factors(x) for x in range(d,2*d)]
 mand=set().union(*(c for c in cs if len(c)==1))
 cs=[c for c in cs if not c&mand]
 H={frozenset()}
 for c in cs:
  K={s if s&c else s|{p} for s in H for p in c}
  H={s for s in K if not any(t<s for t in K)}
 return sorted(prod(mand|s) for s in H)
def CRT(a,m,b,n):
 g=gcd(m,n)
 if (b-a)%g:return None
 N=n//g;M=m*N
 return ((a+m*((b-a)//g*pow(m//g,-1,N)%N))%M,M) if N>1 else (a,M)
def union(D):
 C={};rlist=[];last=0
 for d in range(2,D+1):
  ins=0
  for m in covers(d):
   a=(d-1)%m
   if any(m%n==0 and a%n==b for b,n in rlist):continue
   rlist.append((a,m));ins+=1
   delta=defaultdict(int);delta[a,m]+=1
   for (b,n),c in C.items():
    z=CRT(b,n,a,m)
    if z is not None:delta[z]-=c
   for z,c in delta.items():
    if c:
     C[z]=C.get(z,0)+c
     if not C[z]:del C[z]
  if ins:print(d,ins,len(rlist),len(C),flush=True)
 return sum((F(c,m) for (a,m),c in C.items()),F(0)),len(rlist),len(C)
if __name__=='__main__':
 D=49
 val,n,m=union(D)
 print('DENSITY',D,n,m,val,float(val),flush=True)
if __name__=='__main__':
 lo=F('0.2166818517729546');hi=F('0.2166818517729549')
 assert lo<val and val+F('8.81e-17')+F(1,10**700)<hi
 B=[(d-1,m) for d in range(2,50) for m in covers(d)]
 for X in (100,1000,10000,1000000):
  mask=bytearray(X+1)
  for a,m in B:
   # j positive; n=j+d-1
   for n in range(a+m,X+1,m):mask[n]=1
  print('order-count',X,sum(mask),flush=True)
```
