# Homogeneous Hasse deficits form an exact implication poset

Start from [the prefix theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0741a86331bbaffe28da2f17ba04b60692915cc) and [the homogeneous cut product](https://github.com/eliottcassidy2000/each-problem/commit/2fe6cc4ba3e32c661a4b6e74d0d9124cdad228a1). Fix prime p, total degree N, order 0<=h<=N and d>=2 variables. Eligible cuts q=p^a, a>=1, have N mod q < h mod q. Let E_q mean the Smith deficit occurs, equivalently that the d exponents summing to N have zero carry at q.

For consecutive eligible cuts q<Q put r=Q/q, B=floor(N/q) mod r. Draw arrows of implication as follows:

* B=0 gives E_Q => E_q.
* Only for d=2, B=r-1 gives E_q => E_Q.
* Otherwise there is no arrow.

**Every Boolean pattern closed under these arrows occurs.** In particular there are no further constraints involving three or more marks. This is a support statement, not independence in the counting measure.

Proof. If the true carries at q,Q are c,c', the sum of the d intervening base-r blocks must be B+r c'-c. Zero outgoing carry forces c<=B, and if c=0 a positive outgoing carry requires B+r<=d(r-1). This proves necessity. For sufficiency prescribe carry 0 at every marked site and 1 at each unmarked eligible site. For transitions 0 to 0 and 1 to 1 the required block sums B and B+r-1 always fit in [0,d(r-1)]. The other two are B-1 and B+r, fitting exactly under the stated implications. Every integer in this interval splits among d digits. At the first cut the sum N mod q plus 0 or q fits since eligibility gives N mod q<=q-2. Above the last cut the required sum floor(N/Q)-c' is nonnegative since Q<=N. Choose the blocks separately and concatenate by coordinate. This proves sufficiency. With no eligible cut the empty pattern occurs.

Thus the realized mark sets are the up-sets of the path poset (ordered in the direction of implication). For at least two cuts they are nested as events precisely when the implication graph is a chain, i.e. every intervening block is zero, or, only in dimension two, every block is maximal. If not, incomparable sites each generate an up-set missing the other, providing physical witnesses. In dimension one all eligible sites are always marked. Example: p=2,N=12,h=1 has exactly cuts 2,4, nested for every d, though 12 is not a power of two. For N=6,h=1 the same cuts have opposite nesting for d=2 and are incomparable for d>=3.

There is a stronger check below: test all cuts with N mod q < q-1 together (equivalently h is not fixed and we simply record zero carries). Any desired subset of these cut positions, in particular the eligible list for one h, is also covered by the proof. 416 nonempty lists tested.

~~~python
from itertools import product
def comps(n,d):
 if d==1: yield (n,);return
 for a in range(n+1):
  for b in comps(n-a,d-1):yield (a,)+b
cases=0
for d in range(2,6):
 for n in range(1,34):
  for p in (2,3,5,7):
   q=p;cuts=[]
   while q<=n:
    if n%q<q-1:cuts.append(q)
    q*=p
   if not cuts:continue
   A=set(tuple(sum(x%q for x in row)==n%q for q in cuts) for row in comps(n,d))
   def valid(w):
    for a,b,q,Q in zip(w,w[1:],cuts,cuts[1:]):
     r=Q//q;B=(n//q)%r
     if b and not a and B==0:return False
     if a and not b and d==2 and B==r-1:return False
    return True
   B={w for w in product((False,True),repeat=len(cuts)) if valid(w)}
   assert A==B
   cases+=1
print(cases)
~~~
