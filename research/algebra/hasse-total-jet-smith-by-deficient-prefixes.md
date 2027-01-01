# The Smith exponent of an arbitrary total-order jet is the number of deficient prefixes

This extends the [homogeneous jet gcd](https://github.com/eliottcassidy2000/each-problem/commit/c645dbd56866c3dbcbe171180c9b75690d4f2291) in all dimensions. [M66903](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M66903.lean) treats ordinary derivative house bounds. This is a separate integral Hasse result, not a Lean replay or a global geometric height claim.

## All orders, no optimization

Let the input monomial have nonnegative exponent vector i of length d, N=sum i_j, and let h be the common total jet order. Output keeps the entire derivative multi-index r and residual monomial, hence different input columns occupy disjoint output rows. The local column exponent at p is the minimum p-adic valuation of the products of binom(i_j,r_j) for sum r_j=h and 0<=r_j<=i_j. For h>N this is infinity. Otherwise it is exactly

    sum over q=p,p²,... of 1{ A(q) := sum_j (i_j mod q) < h mod q }.

Indeed at each q, the number of coordinates borrowing across q is the number with (r_j mod q)>(i_j mod q). The sum of all selected remainders is at least h mod q, forcing a borrow at every marked q. Legendre's floor differences sum these costs.

**Simultaneous attainment.** Expand i_j into individually coloured p-power tokens by its base-p digits. Work downwards from the largest power present to p. At each marked q split precisely one token of value q into p tokens of value q/p, keeping the colour. This is always possible: if no token of value q exists then either a split at pq supplied one (contradiction), or A(pq)=A(q) and h mod pq >= h mod q forces pq marked as well. Above the top power there are no marks since N>=h.

After all splits the total value below each q is A(q)+q times the indicator of its mark, hence at least h mod q. So h can be selected in whole tokens. For clarity, take from largest to smallest, as many as fit. Before using value q the residual target is within remaining capacity. If all q tokens are taken this persists; otherwise the new target is h mod q, covered by smaller tokens. At q=1 this finishes exactly.

Let r_j be the selected weight of colour j. For each q, only the colour split across q can have more weight below q than its original remainder. Thus only that coordinate can borrow, attaining every individual lower bound with the same split of h. The minimizing multi-index can depend on p. Complementing r by i-r shows the same law for N-h.

## Marked intersections and full spectrum

On the box 0<=i_j<p^L, fix h<p^L. For nonempty S={a_1<...<a_m} in {1,...,L}, put q_t=p^a_t. Write H_1=h mod q_1, H_t=floor((h mod q_t)/q_(t-1)) thereafter. The number F(S) of columns with at least the indicated marks is

    binom(H_1+d-1,d) prod_{t=2}^m binom(H_t+d,d) (p^L/q_m)^d.

Take F(empty)=p^(dL). Indeed the first digit block has coordinate sum strictly below H_1. Once a mark holds, the positive deficit is strictly below the modulus, so the next block merely needs sum <= H_t, equality allowed. Stars and bars applies with no individual truncation. The high block is free. Inactivity is precisely mark L, so the entire finite-exponent histogram polynomial is

    sum_{S subset {1,...,L-1}} (z-1)^|S| [F(S)-F(S union {L})].

This is inclusion by expanding one factor 1+(z-1) for every mark; inactive columns number binom(h+d-1,d). The sum can also be computed in polynomial time by grouping chains by last mark and appending a block with the displayed binomial factor. No determinization over precision states is needed.

## Replay

1,114,604 minima via direct factorial valuations and min-convolutions, plus 141 box histograms via literal prefix counts. Standard Python:

~~~python
from math import comb
def test(p,n,d):
 v=[0]+[0]*n
 for j in range(1,n+1): v[j]=1+v[j//p] if j%p==0 else 0
 w=[0]
 for i in v[1:]:w.append(w[-1]+i)
 rows=[[w[j]-w[h]-w[j-h] for h in range(j+1)] for j in range(n+1)]
 from itertools import combinations_with_replacement as cr
 c=0
 for a in cr(range(n+1),d):
  t=[0]
  for i in a:
   u=[999]*(len(t)+i)
   for j,x in enumerate(t):
    for l,y in enumerate(rows[i]):u[j+l]=min(u[j+l],x+y)
   t=u
  q=p; r=[]
  while q<=max(sum(a),1):
   r.append((q,sum(i%q for i in a)));q*=p
  for h,x in enumerate(t):
   y=sum(h%q>b for q,b in r)
   if x!=y:print('FAIL',p,a,h,x,y);return
   c+=1
 print(p,n,d,c)
for p in [2,3,5,7]:
 for n,d in [(70,2),(21,3),(11,4)]:test(p,n,d)
from itertools import product
checks=0
for p,L,d in [(2,5,2),(2,3,3),(3,3,2),(5,2,2),(7,2,2)]:
 P=p**L
 for h in range(P):
  bins=[0]*(L+1)
  for a in product(range(P),repeat=d):
   if sum(a)<h:continue
   bins[sum(sum(i%(p**r) for i in a)<h%(p**r) for r in range(1,L))]+=1
  def marked(m):
   b=1;y=1
   for j in range(L):
    if m>>j&1:
     q=p**(j+1)
     b*=comb((h%q)//y+d-(y==1),d)
     y=q
   return b*(P//y)**d
  z=[0]*(L+1)
  for m in range(1<<(L-1)):
   r=m.bit_count();n=marked(m)-marked(m+2**(L-1))
   for i in range(r+1):z[i]+=n*comb(r,i)*(-1)**(r-i)
  assert bins==z,(p,L,d,h,bins,z)
  checks+=1
print('hist',checks)
~~~
