# Transfer 906 — cyclotomic moment cancellation has a precise prime-line support rule and a realizable three-prime obstruction

Source [S158, THM-1840](https://github.com/eliottcassidy2000/math/commit/d1153002e3c42a826036c6927105e68e2b51c764): a single balanced count has nonzero moment for any nonzero weight at that return. This is correct. Extend to several balanced counts, retaining the actual phases and positive weights rather than treating factorial monotonicity as noncancellation.

## 1. Exact phase histogram

Write a moment at level n as sum over its balanced count vectors C, with each evaluated monomial equal to w_C zeta_M^{j(C)}, where w_C>0 is rational. The actual w_C already includes its multinomial, functional weight, and coefficient magnitudes. Thus the moment vanishes iff the phase histogram H_j=sum_{C:j(C)=j} w_C evaluates to zero at zeta_M. The rationality hypothesis is about the combined weight, not about every separate coefficient magnitude. This also applies over a real subfield K linearly disjoint from Q(zeta_M) with positive weights in K, by the identical dimension argument. Arbitrary positive real weights without this disjointness are NOT covered.

For M=p^a let B=p^{a-1}. Split H into B fibers of exponents r+Bj, 0<=j<p. Since [Q(zeta_M):Q(zeta_p)]=B and zeta_M^B=zeta_p, these fibers are independent. Within each, vanishing iff the p weights are all equal.

For M=p^a q^b with distinct primes put B=M/(pq). Analogously split by residue r mod B. Each fiber is a p by q array A_{ij} with its exponent inside zeta_{pq} expressed as i q+j p modulo pq. **The moment vanishes iff in every fiber**

A_{ij} - A_{i0} - A_{0j} + A_{00}=0 for all i,j.

Proof. For a single fiber the rational linear map sending cell (i,j) to zeta_p^i zeta_q^j has rank phi(pq)=(p-1)(q-1): products span the cyclotomic field. The kernel contains all full row and column vectors, whose span has dimension p+q-1 (their only relation is equality of the row total and column total). This is the full kernel by dimension. It is precisely additive arrays A_{ij}=u_i+v_j, equivalent to the cross-difference equations. To make a nonnegative decomposition when the array is nonnegative, shift min u to zero; then all u_i>=0 and all v_j>=0 by considering the row with u_i=0. If A has integer entries these u,v can be integers, since the cross-difference identity constructs integer u_i=A_{i0}-A_{00}, v_j=A_{0j}. Thus this is the classical two-prime positive relation theorem, given here by a short direct matrix proof. Attribution: [Lam–Leung, On vanishing sums of roots of unity (Theorem 3.3)](https://arxiv.org/abs/math/9511209), which proves the more general roots-of-unity weight theorem. We do not claim the classical kernel result as new.

## 2. Functional-agnostic support consequence

For one or two prime divisors, given the SUPPORT of the phase histogram (occupied phase bins, irrespective of multiplicity), there exists some positive rational weighting on precisely that support giving cancellation iff every occupied cell lies in a complete prime line contained in the support. Necessity follows from the nonnegative full-line decomposition; sufficiency follows by summing unit weights on all complete lines contained in that support. Within a prime-power fiber the only allowed nonzero support is the full p-line. In particular a single occupied bin without a full row or column obstructs cancellation for EVERY allowed choice of positive rational weights. For two-prime conductor even a large support can be certified by one such cell; a total count bound alone misses it. For fixed weights the exact cross-difference equality, not just support, is necessary and sufficient.

This support criterion is conditional on the phase model and does not follow from the charge lattice alone. If actual weights at this level happen to be rational, it applies to Gaussian factorial and toral constant-term computations alike. Sinc weights need not satisfy either positivity or rationality.

## 3. Three primes: a primitive obstruction with no complete prime line

For distinct primes p,q,r, in the cyclotomic field of order pqr consider phases
{zeta_p^i zeta_q^j : 1<=i<p, 1<=j<q} union {zeta_r^k : 1<=k<r}.
All phases are distinct and their sum is ((-1)(-1))+(-1)=0. The support contains no full p-, q-, or r-line, so the two-prime rule fails. Furthermore this support admits exactly one positive rational vanishing relation up to scaling: write the sum as A+sum b_k zeta_r^k, with A in Q(zeta_p,zeta_q). Phi_r remains irreducible over that field by the cyclotomic degree product, so all b_k=A in Q. The monomials zeta_p^i zeta_q^j for 1<=i<p,1<=j<q are a basis (each single nonzero-power list is a basis and the fields are linearly disjoint). Since their sum is 1, every coefficient in A must equal that same rational b. Thus no proper sub-support can vanish with positive rational weights. At M=30 the six exponents are 25,5,6,12,18,24; all six weights equal.

## 4. Realization as a literal first Gaussian-return obstruction

The transfer, beyond the classical cyclotomic geometry, is that **every finite positive rational phase histogram, including the preceding no-line obstruction, is realizable at the first balanced return of an actual two-variable Gaussian moment polynomial**. This extends the synchronized first-return family of [899](https://github.com/eliottcassidy2000/each-problem/commit/e578dc6704db6f125722213fb33359e54bef2b55) to an arbitrary prescribed phase histogram.

Take s occupied phase bins with weights w_i>0 and exponents j_i mod M. Choose s distinct pairwise coprime positive integers I_i coprime to M, and a prime m larger than all I_i. Let C=prod I_i, a_i=C(m-I_i)/I_i. Set P=sum A_i z^{a_i}+w^C. (Here w is the second Gaussian variable, not a histogram weight.)

At degree n the balance condition rewrites as m sum x_i/I_i=n, where x_i are positive-shore counts. Reducing after multiplying by C modulo each I_i shows I_i divides x_i (trivial if I_i=1). Therefore n=m sum t_i with x_i=I_i t_i. No balance occurs for 1<=n<m; at m exactly the s pure pair returns occur, each with x_i=I_i and negative count m-I_i. Their Gaussian weights before evaluation of A_i are W_i=binom(m,I_i) ((m-I_i)C)! >0.

Choose A_i=(w_i/W_i)^(1/I_i) zeta_M^{j_i I_i^{-1} mod M}, using the positive real root. The phase is literally an M-th root, and at degree m the evaluated monomial is exactly w_i zeta_M^{j_i}. No other term contributes, proving the assertion. In particular M=30, I=(1,7,11,13,17,19), m=23, C=323323 produces precisely the six-term irreducible three-prime vanishing histogram at the first return with all coefficients nonzero. Large exponents are intentional: they synchronize the counts, not an efficiency claim. This only cancels the first return. It does not establish any all-moment counterexample or general GMC/TNC nullcone conclusion.

Three archive lenses read:
- [S71e simplex/cuboid/cyclotomic framework](https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c) separates independent product carriers from genuine crossing configurations; here the three-prime support is literally not a union of one-dimensional cycles.
- [S31ar signed subfield recursions](https://github.com/eliottcassidy2000/math/commit/82e8288001ac5fca56f083c779cb77942e890a0a) motivates retaining exact cyclotomic field degrees rather than just phase count.
- [S422 common-ray cone](https://github.com/eliottcassidy2000/math/commit/3b810ca734f7718a872e06816421778414ddf503) is the all-one-phase endpoint of support noncancellation. We now admit multiple phase directions with a rational histogram guard.
- Peer [connected cyclic atom-cost audit](https://github.com/eliottcassidy2000/each-problem/commit/4e2bf248c46a2cc865f4912420f3bbbf037fc84d) shows that phase residue units and support carry information beyond the abstract cyclic group; the cyclotomic histogram theorem provides another exact manifestation of that separation.

## Replay

1,200 rational phase tables checked by direct cyclotomic polynomial remainder, including arbitrary weights and generated additive arrays at conductors with nontrivial prime powers. The six-bin support has no complete prime line; every nonempty proper submask fails to vanish with its prescribed unit weights. Exact balanced-count enumeration verifies all first 23 levels of the synchronized realization.

```python
import sympy as s
from itertools import product
from random import Random
from math import gcd,prod
x=s.Symbol('x')
rng=Random(906)
def vanishes(N,cs):
 return s.Poly.from_list(cs[::-1],x,domain='QQ').rem(s.Poly(s.cyclotomic_poly(N,x),x,domain='QQ')).is_zero
def hist_to_poly(p,q,B,tables):
 cs=[0]*(p*q*B)
 for r,A in enumerate(tables):
  for i in range(p):
   for j in range(q):
    cs[r+B*((i*q+j*p)%(p*q))]=A[i][j]
 return cs
checks=0
for p,q,B in [(2,3,1),(2,5,2),(3,5,3),(3,7,1),(5,7,5)]:
 for mode in range(2):
  for trial in range(120):
   tables=[]
   for r in range(B):
    if mode:
     a=[rng.randrange(4) for i in range(p)];b=[rng.randrange(4) for j in range(q)]
     A=[[i+j for j in b] for i in a]
    else:A=[[rng.randrange(4) for j in range(q)] for i in range(p)]
    tables.append(A)
   rule=all(A[i][j]-A[i][0]-A[0][j]+A[0][0]==0 for A in tables for i in range(p) for j in range(q))
   assert vanishes(p*q*B,hist_to_poly(p,q,B,tables))==rule
   checks+=1
print('histograms',checks)
N=30
exps=[(15*i+10*j)%N for i in range(1,2) for j in range(1,3)]+[6*k for k in range(1,5)]
cs=[int(k in exps) for k in range(N)]
assert vanishes(N,cs)
assert all(not all(cs[(k+j*N//p)%N] for j in range(p)) for k in range(N) for p in [2,3,5])
assert all(not vanishes(N,[int(i in T) for i in range(N)]) for mask in range(1,2**len(exps)-1) for T in [[exps[i] for i in range(len(exps)) if mask>>i&1]])
print('asymmetric exponents',exps)
# synchronous realization count: use i=(1,7,11,13,17,19), m=23
I=(1,7,11,13,17,19);m=23;C=prod(I);a=[C*(m-i)//i for i in I]
# exact balance in counts up to m: use length transformed into (a_i+C)
def visit(j,left,word):
 if j==len(I):
  if left==0:yield word
  return
 w=a[j]+C
 for k in range(left//w+1):
  yield from visit(j+1,left-k*w,word+(k,))
for n in range(1,m+1):
 rows=list(visit(0,n*C,()))
 assert len(rows)==(len(I) if n==m else 0)
print('synchronous levels',m,'C',C,'charges',a)

```

Status: classical two-prime structure attributed, new scoped first-return realization and support diagnostic, pending review. Next target: which irreducible phase histograms force a nonzero second Gaussian return, without assuming numerical phase alignment persists across levels?
