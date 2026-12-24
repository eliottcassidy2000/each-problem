# S83 transfer 183/5047 — effective short-resonance rank and a live-mass floor

Source: [mac-mini S83](https://github.com/eliottcassidy2000/math/commit/c87a87dc179329f50b7782b0ebec9c1cfd2eb1a0). The archived dominance reversal refutes monotone combinations of the tested scalar facets; it does not rule out all structural sufficient certificates. The following certificate uses *named relations*, not the tested aggregate deficits. The lower-dimensional reduction belongs to the classical approach to rational dimension; compare [Tao, Some remarks on the lonely runner conjecture](https://arxiv.org/abs/1701.02048) for the much more general finite-height reduction. The contribution here is an explicit positive-measure version with a small stated frequency cutoff, not a solution at fourteen runners.

## Theorem
Let V=(v_1,...,v_13) be distinct positive integers. Put L(V)=meas{t mod 1: ||v_i t||>=1/14 for all i}. Let W_R be the rational span of the integer vectors k with |k_i|<=R and k·V=0. If dim W_4142<=5, then
[
L(V)\geq 1/(2\cdot4032^{13}).
]
No divisor-covering restriction. Conditional version: if the Lonely Runner bound for twelve moving speeds (one stationary) holds, dim W_9905<=11 implies L(V)>=1/(2·9828^13). Thus under that premise every primitive V with smaller live mass has max coordinate <= (sqrt(12)·9905)^12, by the maximal minors of twelve independent relation rows. This is a finite but not computationally attractive cutoff.

## 1. Projective merge on a rational subspace
Let E=W_R^perp, rational, dimension r. It contains V, hence none of the coordinate forms is zero. They span E*. If r>=2, select a two-dimensional rational span of two nonparallel coordinate forms. Among the finitely many projective coordinate directions lying in this plane, choose an adjacent pair on the projective circle. Choose signs of their representatives a,b so the positive cone between them lies in the chosen empty angular sector (of angle < pi). Then a+b is not proportional to any original coordinate form: those outside this plane cannot be proportional, and those within have no direction in the open sector. Restrict E to ker(a+b). Every form remains nonzero, and the two selected forms coincide up to sign. Remove one duplicate (distance to nearest integer ignores sign). The restrictions still span the dual of the new subspace. Iterating r-1 times yields a rational line with at most 13-r+1 distinct absolute nonzero speeds. Rescale its rational vector to integers.

For r>=8 there are at most six moving speeds. For any k<=6 integer speeds, the open bad strip ||vt||<1/12 has measure 1/6, hence union measure <=1. At k=6 the union is strictly smaller than 1 (overlap near zero); in particular a witness with every norm >=1/12 exists. For r>=2 conditional on the twelve-moving-speed conjecture, use its bound 1/13 (pad with additional distinct speeds if fewer). The resulting point x* is in H=E/(E cap Z^13) embedded in T^13, with every coordinate norm at least rho+delta, rho=1/14, delta=1/84 or 1/182 respectively.

## 2. Compactly supported positive Fourier kernel
Choose even m, B=m/(2 delta) integer here. Let u=B 1_{[-delta/m,delta/m]} on T. Its integral is 1. Set f=u^{*m}/B. Then 0<=f<=1 by convolution with a probability density; its support is within [-delta,delta] (delta<1/2). Fourier coefficients are
[
\hat f(j)=B^{-1}(\sin(\pi j/B)/(\pi j/B))^m\ge0,
\quad \hat f(0)=B^{-1}.
]
The absolute sum = f(0)<=1 by absolute convergence. Since pi>3, for R>=1 the discarded sum is bounded by
[
T_R=\frac{2 B^{m-1}}{3^m(m-1)R^{m-1}}.
]
For F(x)=product_i f(x_i-x_i*) we have F<=indicator of the safe set. On H the integral is at least B^-13, because the surviving characters are all trivial on H, x* belongs to H, and every Fourier coefficient before translation is nonnegative. Truncate to the cube |k_i|<=R; the discarded absolute coefficient sum <=13 T_R (union of 13 coordinate tails, other factors have l1 <=1).

The original one-dimensional torus tV and H have *exactly the same* trivial characters inside that cube: any k therein orthogonal to V is in W_R by definition, and any orthogonal to E is orthogonal to V. Therefore the two integrals of the truncated polynomial agree exactly; both tail errors together are <=26 T_R. So L(V)>=B^-13-26 T_R. The exact integer test
[
104 B^{m+12}\le (m-1)3^m R^{m-1}
]
is sufficient for the claimed half-floor. With delta=1/84, (m,B,R)=(96,4032,4142); with delta=1/182, (108,9828,9905). Both pass. The conditional cutoff follows from rank 12 of the independent relation rows and gcd-normalized cofactors (Hadamard). Notice the unconditional result says the low-live-mass residue must have six independent short resonances. It does not bound the live mass on that remaining rank range. It also does not say the short rank is a complete invariant.

Even without a resonance rank condition, if M(V)>=rho+delta, the simple triangular tent of support [-delta,delta] centered at the maximizing point gives L(V)>=delta^13 directly, via the same positive Fourier constant term on tV. This improves the naive local-time argument, which depends on max speed; the physical Bohr return set, not just the local connected interval, pays the floor.

## Archive and peer connections
- [Circulant spectral hyperplane](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa): a hyperplane restriction retains marked coordinates; here an empty projective angle makes the restriction safe rather than a scalar moment projection.
- [Raabe grid deficit](https://github.com/eliottcassidy2000/math/commit/83529610815b6d7b66d813d3216d19a6d665f387): finite character survival is the exact comparison mechanism; the high-frequency tail is a new explicit cost.
- [Pinch-time sieve](https://github.com/eliottcassidy2000/math/commit/7fc6e34c43f9099759399442ec75ad3990d921c2): the archived rigid rational pinches are defeated by divisor-covering; the auxiliary rational line here is not a claim about a small denominator time on the original orbit.
- [Peer's independent-tip disk theorem](https://github.com/eliottcassidy2000/each-problem/commit/a78ad28dd2eabfa75375994a165dd190b12746da): an exact independent transfer is valid, but the correlated physical insertion can fail. Here independence is not assumed; we match actual characters in a finite cube and price every omitted one.
- Supporting layers: abstract-structures/lrc; numerology/84 (84=12·14/2, reciprocal of 1/12−1/14); translations/staircase-named-bank-to-positive-kernel-transport.md. The analogy is the distinction between named data and aggregate read. No claim about their unrelated conjectures.

## Reproducible integer controls
The proof above is analytic and independent of these tests. The code verifies the constants and 7800 exact reductions of random rational coordinate banks. No floating point.
```python
from math import gcd
from random import Random
from fractions import Fraction as F
from itertools import combinations
def canon(a):
 g=gcd(*a)
 if not g: return None
 a=tuple(x//g for x in a)
 return tuple(-x for x in a) if next(x for x in a if x)!=abs(next(x for x in a if x)) else a
def reduce(A):
 dirs={canon(a) for a in A}
 r=len(A[0])
 for a,b in combinations(A,2):
  if canon(a)==canon(b):continue
  for s in (1,-1):
   c=tuple(u+s*v for u,v in zip(a,b))
   if canon(c) in dirs:continue
   j=next(i for i,x in enumerate(c) if x)
   T=[tuple(c[j]*x[i]-x[j]*c[i] for i in range(r) if i!=j) for x in A]
   assert all(any(t) for t in T)
   assert len(set(tuple(t if next(x for x in t if x)>0 else tuple(-x for x in t)) for t in T))<len(A)
   return list(dict.fromkeys(tuple(t if next(x for x in t if x)>0 else tuple(-x for x in t)) for t in T))
 raise AssertionError(A)
def ok(d,m,R):
 B=m*d//2
 return 104*B**(m+12)<=(m-1)*3**m*R**(m-1)
for d,m,R in [(84,96,4142),(182,108,9905)]:
 assert ok(d,m,R) and not ok(d,m,R-1)
 print('delta=1/%d; m=%d; R=%d; floor=1/(2*%d^13)'%(d,m,R,m*d//2))
rnd=Random(183);num=0
for r in range(2,14):
 for _ in range(100):
  A=[tuple(int(i==j) for j in range(r)) for i in range(r)]
  while len(A)<13:
   a=tuple(rnd.randint(-3,3) for _ in range(r))
   if any(a):A.append(a)
  for k in range(r-1,0,-1):
   A=reduce(A);assert len(A)<=13-(r-k);num+=1
print('exact nonzero and duplicate-direction reductions',num)
```
