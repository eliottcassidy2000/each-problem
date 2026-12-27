# Transfer 658 — source attribution audit and exact first orders for 1–5 simultaneous GW doubling holes

Source [mac-mini S120](https://github.com/eliottcassidy2000/math/commit/8d85443f18d3a629b9bfd2019e4ccf1a4fb772c5) correctly retracts novelty of the mod-6 doubling criterion. We have now checked the original literature directly, and use its general multiple-acceleration theorem to turn the CRT union of 657 into an exact minimum-order compiler.

## Attribution correction for the July archive and transfers 651,653–657

- [Goddyn & Wong, Tight Instances of the Lonely Runner, Integers 6 (2006), A38, Theorems 2.3 and 3.1, Corollary 3.3, Table 1](https://www.sfu.ca/~goddyn/Papers/063tight_lonely_runner.pdf). The individual gcd-cover criterion is their theorem, including the mod-six special case and the n=31 triple-multiplier witness. Their Table 1 explicitly lists both minimal prime covers at d=10,k=2 (277134 and 461890). Thus the first fork in 656 is an independent recovery of their published table, not a discovery of that gate. The density and counting deductions in 654,656,657 use their arithmetic predicate and must be described as extensions. Their Theorem 3.1 and Corollary 3.3 already prove simultaneous arbitrary eligible accelerations, including a nested congruence construction; 657's nested primorial argument is a special case, not new. The paper gives total-runner order 74 as a double-double example and notes the large inefficiency of its general construction.
- [Yuhan Zhang, Tight instances of the Lonely Runner Conjecture: one-entry modifications and the growth of speeds, arXiv:2608.13599v3 (October 2026)](https://arxiv.org/abs/2608.13599v3) already establishes the complete single-entry replacement classification (the two Wills exceptions plus GW type) and superlinear maximum speed growth within that class. Transfer 655 gives an independent two-mark proof, not a new classification of that class. Zhang also handles particular two-entry exclusions. The uniform linear height conjecture contradicted in 651 was a historical archive conjecture, not an extant claim of the literature.

The new result here is an exact CRT minimization across different eligible depths, rather than the underlying existence/classification. We do not claim priority for an unsearched result.

## 1. Exact minimal moving-runner counts

Let E_d be the event that depth d>=2 admits a GW double (here n moving speeds, q=n+1, j=q-d). Write
   R_r = min {n : at least r distinct E_d hold at n}.
The exact first five values are

 r | R_r | witnessing depths
---|---|---
1 | 7 | 2
2 | 73 | 2,4
3 | 23173 | 2,4,8
4 | 148431433 | 2,4,8,14
5 | 47454550308721137374208497853625003 | 2,4,8,14,74

The same exact bank excludes any six simultaneously eligible doubling depths through 10^120. This is NOT a lower bound for all possible tight six-coordinate changes: it concerns the sufficient individual GW gcd conditions, whose full converse for multiple accelerations is separate.

All listed witnesses were independently checked by gcd(j,m)>1 for every m in [d,2d-1] at each indicated d. By the published Theorem 3.1, all subsets of these named doublings can be applied simultaneously, retaining tightness, at their corresponding orders. They are distinct sets: each accelerated j exceeds half q (so 2j is exterior), and doubling different j gives different inserted speeds. Therefore at R_r one obtains at least 2^r tight boards including AP, from these r named holes alone. For r=2 this matches the historical n=74 TOTAL runner example (73 moving), while the higher minima are finite certification results.

## 2. Complete finite cutoff and search

For each d, let H be an inclusion-minimal prime hitting set of supp(m), m=d,...,2d-1. Its product P gives the progression n=d-1 mod P, with n>=d (ensuring j positive). Every admissible j has at least one such H, and every progression satisfying the bound is valid. These are exactly the minimal tight triples of Goddyn–Wong for multiplier 2.

For a proposed global cap X<2^2500, d>=10001 is impossible because 656's proved compulsory-prime bound R(2d)>=exp((2d-2)/8)>=exp(2500)>X. For each 2<=d<=10000 compute the product of primes in [d,2d). If this exceeds X, discard d, since it must divide j. Enumerate the full antichain of minimal covers by adding one prime from each as-yet-unhit support; minimize under inclusion after every step. Discard a progression only if P+d-1>X, which rules out its very first positive-j representative. This gives a provably complete finite bank of all eligible depths for any X in the range.

Recurse over strictly increasing d, choosing a minimal support P per depth. CRT intersection merges two compatible progressions; incompatible ones are discarded exactly. A system with residue a mod M after its final depth d has least possible order a+M*max(0,ceil((d-a)/M)), so prune if this exceeds X. Since any extension only restricts the allowed n and increases depth, no later branch can undo a failed minimum. Record the minimum at each reached number of distinct d. This searches simultaneous progression feasibility, not orders or possible speeds. Multiple covers for the same d cannot inflate the count because the recursion explicitly advances the depth index.

Exact bank and recursion totals:

 X | distinct depths | cylinders | max depth in bank | visited nodes
---|---:|---:|---:|---:
10^6 |12|13|14|23
10^12 |25|29|26|58
10^24 |50|88|51|200
10^40 |85|174|86|445
10^80 |177|513|183|1096
10^120 |272|860|284|1810

At 10^40 all five exact minima occur, and the larger replay checks the no-six bound. The minima require much less than the nested prime product construction for the first few depths. The leap in R5 reflects compatibility of physical prime supports and shift residues, not a simple growth extrapolation.

## 3. Three archive lenses and peer connection

- [Oracle S1b simplex-cuboid duality](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5) splits independent labeled information into literal compartments; here the simultaneous named holes give a Boolean cube of distinct tight sets.
- [Codex S196b residual capacitor cuts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70629-L70639) tests the first failed cut, like exact pairwise CRT incompatibility before composing a whole branch.
- [Opus S90az forbidden triple {2,3,7}](https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456) notices distinct small-prime gates; here their role is completely arithmetic: the d2 and d4 supports overlap at 2 while the d8 gate also names 3,11,13; compatibility depends on actual residues, not a numerical echo.
- Peer [Gauss's six-tail closure](https://github.com/eliottcassidy2000/each-problem/commit/37d368b28500703d208dc14a54ad2e04985ebabf) similarly uses a complete finite branch certificate at arbitrary exterior heights, rather than a fixed tested box. The present exact minima use the published GW sufficient class, not arbitrary six-tail configurations.

Manifest index 4222; source mac-mini:2026-07-18:S120; transfer 658/5047. Source attribution corrected, no unrestricted LRC or global tight-locus claim.

## Self-contained replay

```python
from math import gcd,prod
from bisect import bisect_left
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
N=20002;flag=bytearray(b'\x01')*N;flag[0]=flag[1]=0
for p in range(2,int(N**.5)+1):
 if flag[p]:flag[p*p:N:p]=b'\0'*((N-1-p*p)//p+1)
pr=[p for p in range(2,N) if flag[p]]
def minimal(a,m,bound):
 return a+max(0,(bound-a+m-1)//m)*m
def run(X):
 # d>=10001 excluded by exp((2d-2)/8) from 656, for X<2^2500
 assert X<2**2500
 bank=[]
 for d in range(2,10001):
  lo=bisect_left(pr,d);hi=bisect_left(pr,2*d)
  M=prod(pr[lo:hi])
  if M>X:continue
  ms=[m for m in covers(d) if m+d-1<=X]
  if ms:bank.append((d,ms))
 print('bank',X,len(bank),sum(len(ms) for d,ms in bank),bank[-1][0],flush=True)
 best={};nodes=0
 def rec(pos,r,M,ds):
  nonlocal nodes
  nodes+=1
  for i in range(pos,len(bank)):
   d,ms=bank[i]
   for m in ms:
    z=CRT(r,M,(d-1)%m,m)
    if z is None:continue
    v,P=z;n=minimal(v,P,d)
    if n>X:continue
    dd=ds+(d,);k=len(dd)
    if k not in best or n<best[k][0]:
     best[k]=(n,dd)
     print('new',k,n,dd,flush=True)
    rec(i+1,v,P,dd)
 rec(0,0,1,())
 print('FINAL',X,nodes,best,flush=True)
for X in (10**6,10**12,10**24,10**40,10**80,10**120):
 run(X)
```
