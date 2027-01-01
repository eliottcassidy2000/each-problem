# Which named Hasse jets are mandatory? A finite language and nonaxial witnesses

Motivation: [minimal banks on complementary digits](https://github.com/eliottcassidy2000/each-problem/commit/c402c274fc63d3ba9aebfea9cc78b1383ebce6b0). Fix d variables, total monomial degree N and total jet order h<=N. Call a derivative multi-index R, sum h, forced at p if deleting that single index from the complete named bank changes the local Smith spectrum. This is equivalent to some input column having R as its **unique** minimum, since deletion only increases column valuations and outputs for different input monomials are disjoint. Forced integrally means forced for some p. It suffices to test primes <=N and one larger prime (above N all nonzero entries are units).

## Exact decision, logarithmic digit depth for fixed d,p

There is no congruence restriction on N-h. The [prefix theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0741a86331bbaffe28da2f17ba04b60692915cc) means minimum valuations require and suffice for attaining every cut minimum individually. By the [homogeneous law](https://github.com/eliottcassidy2000/each-problem/commit/2fe6cc4ba3e32c661a4b6e74d0d9124cdad228a1), at cut q this is one borrow if N mod q < h mod q and the input sum carry is zero; otherwise no borrows.

Read digits of N,h,R from low to high. Guess the d input digits at each step. Check digit addition against N with carry k, including zero terminal carry. Keep the lower-prefix comparison bit for N<h (the newest unequal digit decides). Therefore the required borrow count at the next cut is known. A candidate derivative prefix needs just **2d** possible boundary states:

* no borrows and derivative sum carry c=0,...,d-1;
* one named borrow and c=0.

Indeed if one borrow is optimal then the sum of low input residues is strictly less than h mod q. The sum of low derivative residues is at most that input sum plus q, hence strictly below (h mod q)+q. Its carry must be zero. Update each borrow by ordinary digit subtraction, and c by adding the derivative digits with incoming carry and checking the corresponding digit of h.

Track the state s of R and a **set** U of states reached by different derivative prefixes for this same guessed input prefix. Initially s is zero and U empty. Extend s by the actual R digits; extend U by every possible derivative digit vector, and add all transitions out of s using a vector different from the actual one. Retain only the required cut minima. Kill the path if s has no continuation on this digit, or its new state lies in the competitor set: the competitor could copy its whole remaining suffix. At the end require s=0 and k=0. Any remaining competitor with terminal state zero would already have killed this path. Thus existence of an accepted input word is exactly forcedness. The number of live configurations is at most 2 d (2d) 2^(2d) including the comparison bit. Merge identical configurations between digit layers; the algorithm does not enumerate all input monomials. As usual the promised sum of R can instead be checked by an additional input-validation pass. This is not a claim that all forced jets together form a sufficient bank.

## Nonaxial family

For p odd, let h have digits <=(p-1)/2. Assign each nonzero digit wholly to one chosen coordinate to form R. Set N=2h and take input i=2R. No doubling carry occurs. A unit jet must fit inside i digit by digit. Since even the total capacities at each position are <p, there is no derivative addition carry; the digits of h can be supplied only by the unique designated coordinate. Thus R is forced, giving at least d^(number of nonzero digits) forced jets even though N-h=h has no divisor >h for h>0.

In particular h=p^a+1, a>=1, R=(p^a,1,0,...) is forced, yet **no** witness of the form R+(N-h)e_j works: the order vector h e_j is always a different unit jet there by Lucas. The residual degree really can need several named coordinates.

## Replay

3,444 mandatory/nonmandatory decisions checked against literal binomial products, including nonunit minima.

~~~python
from functools import lru_cache
from itertools import product
from math import comb
@lru_cache(None)
def comps(n,d):
 if d==1:return [(n,)]
 return [(a,)+b for a in range(n+1) for b in comps(n-a,d-1)]
def forced(n,h,p,R):
 d=len(R)
 digits=list(product(range(p),repeat=d))
 root=(0,(0,)*d)
 states={(0,root,frozenset())}
 less=False
 while n:
  less=(n%p<h%p) or (n%p==h%p and less)
  fresh=set(); r=tuple(x%p for x in R)
  for k,s,U in states:
   for a in digits:
    z=k+sum(a)
    if z%p!=n%p:continue
    g=z//p
    mark=int(not g and less)
    def trans(s,t):
     c,b=s
     v=c+sum(t)
     if v%p!=h%p:return None
     y=tuple(int(l+j>i) for i,l,j in zip(a,t,b))
     if sum(y)==mark and not (mark and v>=p):return v//p,y
    w=trans(s,r)
    if w is None:continue
    V={o for j in (s,*U) for t in digits if j!=s or t!=r if (o:=trans(j,t)) is not None}
    if w not in V:fresh.add((g,w,frozenset(V)))
  states=fresh; R=tuple(x//p for x in R);n//=p;h//=p
 return any(k==0 and s==root for k,s,U in states)
def run():
 tests=0
 for d,p,lim in [(2,2,17),(3,2,10),(2,3,15),(3,3,7),(2,5,9)]:
  for n in range(1,lim+1):
   for h in range(1,n+1):
    F=set()
    for a in comps(n,d):
     cand=[]
     for r in comps(h,d):
      z=1
      for i,j in zip(a,r):z*=comb(i,j)
      if not z:continue
      v=0
      while z%p==0:v+=1;z//=p
      cand.append((v,r))
     cand.sort()
     if len(cand)==1 or cand[0][0]<cand[1][0]:F.add(cand[0][1])
    for r in comps(h,d):
     assert forced(n,h,p,r)==(r in F),(n,h,p,r)
     tests+=1
 print(tests)
run()
~~~
