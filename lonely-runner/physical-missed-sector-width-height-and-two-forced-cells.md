# The physical missed-sector moment bound: two compulsory cells, a height obstruction, and a sharp prescribed-moment width

Use the [archived shared-x product model](https://github.com/eliottcassidy2000/math/commit/92d39dc61f33418104df6e5d8e8f2a7805ccb2dc), with p=M+1 equal sectors numbered 0,…,M. The actual row has distinct positive integer speeds e and one uniform x mod 1; each e hits floor(p{ex}). Only sectors 1,…,M are counted. Zero speeds can be ignored. In the product law the blocks are conditionally independent given x, with hits floor(p{θ_j+u x}) over offsets u of block j, where the θ_j are independent uniform phases. Write T for the number of missed counted sectors. The origin T=0 is full coverage.

The [abstract tax](https://github.com/eliottcassidy2000/each-problem/commit/dd25c7495f3d1f227106fa2f1f91dee1609a4dc3) and [Gaussian near-full limit](https://github.com/eliottcassidy2000/each-problem/commit/8a25023de493d1c05d205fcb3e6aa2019ca2ffe2) optimize over the *values* of the matched moments too. Here we fix them, then ask if the resulting width is physically attainable.

## The last visible moment

Let μ_j=E binom(T,j), 1≤r<M. For any law with these first r moments, write B=Σ_(j<r)(−1)^j μ_j with μ_0=1. Then

    Z = (−1)^r (Pr(T=0)−B)
      = Σ_(t≥r) [r/t] binom(t,r) Pr(T=t).

This is the alternating partial-binomial identity. Thus r μ_r/M ≤ Z ≤ μ_r. For a product with b nonempty blocks, each specified r-set is missed only if one representative from every block avoids it. Conditional on x this has probability (1−r/p)^b, even though the other offsets within a block need not be independent. Hence for any two laws matching this product's first r moments the origin gap is at most

    (M−r)/M · μ_r ≤ (M−r)/M · binom(M,r) ((p−r)/p)^b.           (1)

Even without exact matching, subtract the two B terms and use the two individual Z intervals. There is no claim that actual rows generally match.

With k≥M speeds in bounded-size blocks (size ≤C), r=M−s and s=o(M), the RHS is exp(−ω(M)): the binomial factor is ≤2^M, while b≥M/C and (s+1)/p→0. Thus even growing near-full deficits cannot achieve the abstract optimum in magnitude: the abstract gap is at least 2^(−r) by a finite difference of order r+1. This does not determine a signed direction after arbitrarily small rescaling.

## Compulsory physical cells

For a physical row with largest positive speed H, T=M throughout [0,1/(pH)). If a second speed H' exists, T=M−1 on the next interval up to min(2/H,1/H')/p. With one speed use 2/(pH). Consequently for H≥2,

    μ_r−Z ≥ (1−r/M) binom(M,r)/(pH),
    Z−r μ_r/M ≥ (r/(M−1)−r/M) binom(M−1,r)/(pH(H−1)).

The second inequality uses min(2/H,1/H')−1/H≥1/[H(H−1)]. It is valid also at r=M−1. Both endpoints of the abstract interval are excluded for each finite physical row. Matching a b-block product in μ_r already requires H≥(p/(p−r))^b / p.

For k independent singletons one gets an additional exact obstruction at **just the mean**. Each actual atom lies on the grid 1/(p·lcm_e e) since all breakpoints have denominator p e. The product mean M(M/p)^k has reduced denominator p^k. Therefore p^(k−1) divides lcm_e e. For p a prime power some speed must be a multiple of p^(k−1). The height barrier is sharp for this match: speeds 1,p,…,p^(k−1) read independent successive base-p digits and match the entire product, with zero gap. This is not a nonzero-gap construction.

## Sharpness with all singleton-product moment values prescribed, before demanding physical generation

Let π be the singleton product with k≥M independent draws. With r=M−s, 1≤s=o(M/log M), (1) is the **exact width** between abstract laws matching all these moments, for sufficiently large M. Here μ_r=binom(M,s)((s+1)/p)^k. This even works for all named missing-mask marginals of order ≤r by uniformizing conditional on T.

To attain the endpoints place the whole r-th moment on a single node u=r or u=M, i.e. put mass μ_r/binom(u,r) there and zero at other t≥r. Solve below r by triangular inversion. For i<r the change in mass is

    Σ_(t≥r) π_t binom(t,r) [L_i(t)/binom(t,r) − L_i(u)/binom(u,r)],

where L_i is the cardinal interpolation polynomial on 0,…,r−1. Indeed this preserves all lower polynomial moments, including total mass. At t≥r the ratio equals

    (−1)^(r−1−i) binom(r,i) (r−i)/(t−i).

The change thus has absolute value at most μ_r binom(r,i). It suffices that π_i dominate this quantity.

Put q=M−i≥s+1. The event T=i first chooses the missed set, then all k draws avoid it and hit every one of the q allowed nonzero labels. Thus it suffices to show

    ((q+1)/(s+1))^k · P(all q named labels occur in k draws from q+1) ≥ binom(q,s).

For s<q≤2s, the probability is ≥1−q exp(−k/(q+1))≥1/2 eventually. The log of the first factor is ≥M(q−s)/(2s+1), which beats log 2+(q−s) log(2s). For 2s≤q≤M use just the first q draws in any permutation, giving probability ≥q!/(q+1)^q≥exp(−q−1). It is enough that

    M log((q+1)/(s+1)) − (1+log 2)q − 1 ≥ 0.

This concave function is positive at both endpoints for sufficiently large M since s=o(M/log M). This proves feasibility, not merely a dual estimate.

## Small physical reference and replay

For M=6, k=7, r=4 the exact relaxed interval is [9992,20927]/823543, width 10935/823543, versus 1/10 with the moment values free. At r=5 the endpoints are 20159/823543 and 20287/823543. Exact mean matching requires a speed ≥117649, so it already fails on the archive's singleton row 19,31,44,58,73,89,106. For r≤3 in this example the two endpoint candidates do not both give laws. The replay checks 1305 pairs of endpoint reconstructions, 509 simultaneously nonnegative.

~~~python
from math import comb
from fractions import Fraction as F
def banks(m,k,r):
 p=m+1
 h=[comb(m,i)*(p-i)**k for i in range(r+1)]
 def bank(s):
  z=[F(0)]*(m+1)
  z[s]=F(h[r],comb(s,r))
  for i in reversed(range(r)):
   z[i]=h[i]-sum(comb(j,i)*z[j] for j in range(i+1,m+1))
  assert all(sum(comb(j,i)*z[j] for j in range(i,m+1))==h[i] for i in range(r+1))
  return z
 A,B=bank(r),bank(m)
 assert abs(A[0]-B[0])==F((m-r)*h[r],m)
 return min(A+B)>=0, A[0]/p**k, B[0]/p**k
n=ok=0
for m in range(2,31):
 for k in (m,m+1,2*m):
  for r in range(1,m):
   a,b,c=banks(m,k,r);n+=1;ok+=a
   if m==6 and k==7:print(m,k,r,a,b,c,abs(b-c))
print(n,ok)
~~~

This gives a physical obstruction at the full abstract scale and an exact answer in the prescribed-moment relaxation. It does not exclude a scaled approximation of the Gaussian sign pattern or prove unrestricted Lonely Runner.
