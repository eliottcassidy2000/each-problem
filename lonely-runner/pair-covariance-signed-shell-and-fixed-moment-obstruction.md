# Exact signed pair-covariance law and a scoped moment obstruction

Source [s599c / THM-406](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-968-from-opus-2026-06-03-opus-s599c-thm-406--depth-fa.md): binomial moments equal named overlap volumes, full inclusion-exclusion recovers p_0. Two stronger assertions need correction: correlation need not be negative, and only a moment-model counterexample justifies loss of information rather than a categorical impossibility for every physical runner bank.

## Pair signs are exactly folded residues

For distinct positive integer a,b, put g=gcd(a,b), u=a/g, v=b/g. Under uniform t, the joint law of their bad bits ||at||<delta and ||bt||<delta equals that for u,v (multiplication by g preserves Haar). Writing B_2(x)=x^2-x+1/6 for 0<=x<1, their covariance is exactly
```
[B_2({(u-v)delta})-B_2({(u+v)delta})]/(uv).
```
Proof: the indicator of a symmetric interval of radius delta on the circle has Fourier coefficients c_0=2delta, c_l=sin(2pi l delta)/(pi l), l nonzero. Inner-product Parseval and coprimality leave only frequencies (v k,-u k). Subtract the constant contribution, combine positive and negative k, and apply sin A sin B=(cos(A-B)-cos(A+B))/2 and the Bernoulli Fourier series sum_{k>=1} cos(2pi k x)/k^2=pi^2 B_2({x}). This series follows, for example, by twice integrating the Fourier coefficients of the quadratic polynomial by parts. Absolute convergence of the product sum justifies the calculation.

At delta=1/n let r_-=||u-v||_n and r_+=||u+v||_n be the folded integer residues in [0,n/2]. Then the covariance is exactly
(r_+-r_-)(n-r_+-r_-)/(n^2 uv).
The sign is the sign of sin(2pi u delta) sin(2pi v delta): B_2 and cosine are strictly decreasing functions of circle distance on [0,1/2] and the cosine difference has twice that sine product. Zero iff the sine product is zero. In particular in a pairwise-coprime speed bank, where the same original v labels are used for every pair, every nonzero pair covariance sign is a two-color cut sign: same open semicircle yields positive, opposite yields negative. A nonzero sign triangle has positive product. If m speeds avoid the zero-sine seam, at least binom(floor(m/2),2)+binom(ceil(m/2),2) pairs have positive covariance, regardless of sizes. Hence it is false that generic arithmetic correlations are intrinsically repulsive in this marked structural class. Pairwise sign is not enough to determine the full alternating overlap sum.

Exact rational replay over a,b in [1,15], a<b, at n=5,7,9,14:
negative/zero/positive counts 34/36/35,36/26/43,44/10/51,26/26/53 (420 exact interval evaluations). n=10,a=1,b=2 is positive.

## Fixed-moment obstruction is genuinely model-specific

For m>=k+1, k>=1, take two laws on {0,...,k+1}, Binomial(k+1,1/2) conditioned respectively on even and odd parity. Their expectations of every polynomial of degree <=k are identical: the signed difference is a constant multiple of the (k+1)-st finite difference, which annihilates such polynomials. The even law has p_0=2^{-k}; odd law p_0=0. Both means equal (k+1)/2.

This example can preserve the physical first-moment target lambda=2m/(m+1): for k>=3 mix each law with a common point mass at 1, choosing weight (lambda-1)/((k+1)/2-1)>0 on the parity laws. For k=1 or2, mix instead with a point mass at 2 (or no mixture if the means match). Then the resulting laws on {0,...,m} still match every moment through k and have the same target mean, but one has p_0>0 and the other zero. Thus a truncated moment vector alone is insufficient in the unrestricted depth-distribution model even on the correct first-moment slice. Whether both distributions arise from actual integer runner banks is a separate realization problem; no claim is made that every finite moment bound fails for all physical sets. In particular all m moments already recover p_0 by exact inclusion-exclusion, and low-order Bonferroni bounds can certify some positive cases.

This is an exact marked residue covariance and a precise information-loss witness, not the global symmetry theorem or an LRC proof.

```python
from fractions import Fraction as F
from math import gcd
def dist(x):return min(x%1,1-x%1)
def pair(a,b,n):
 d=F(1,n)
 E=sorted({F(0),F(1)}|{(F(k)+s*d)/v%1 for v in (a,b) for k in range(v+1) for s in (-1,1)})
 C=sum((y-x for x,y in zip(E,E[1:]) if dist(a*(x+y)/2)<=d and dist(b*(x+y)/2)<=d),F(0))-4*d*d
 g=gcd(a,b);u,v=a//g,b//g
 rs=lambda r:min(r%n,-r%n)
 x,y=rs(u-v),rs(u+v)
 assert C==F((y-x)*(n-x-y),n*n*u*v)
 return (C>0)-(C<0)
for n in [5,7,9,14]:
 Y=[pair(a,b,n) for a in range(1,16) for b in range(a+1,16)]
 print(n,Y.count(-1),Y.count(0),Y.count(1))
print('1,2 n=10:',pair(1,2,10))

```
