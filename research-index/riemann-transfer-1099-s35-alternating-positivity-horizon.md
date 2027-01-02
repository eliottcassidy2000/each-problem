# Transfer 1099 — S35: exact alternating-group positivity horizon

2027-01-02. Frozen source [Session35](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session35_dimensions_dualities_20261023), 2026-10-23. Read README, SYNTHESIS, DIMENSION_POSITIVITY_HORIZON, ACTUAL_TOURNAMENT_HEISENBERG_LIFT and FINAL-SYNTHESIS-AUDIT. The source proves PSD of the full symmetric-group cycle-trace matrix iff t is a nonnegative integer or t>=k-1 for t>=0, by the central content eigenvalues; the first negative order at nonintegral t is floor(t)+2. We ask how much that particular obstruction is hidden if one sees only even permutations. This gives an exact all-order result, not a statement about arbitrary fusion or braided categories.

## The exact horizon and first failure inertia

Let G^+_k(t) be the matrix indexed by A_k with entries t^c(sigma^-1 tau), c the number of cycles including fixed points. For nonintegral t>=0 put m=floor(t). Then:
- G^+_k(t) is strictly positive definite for 1<=k<=2m+2.
- At k=2m+3 it has exactly binom(2m+2,m+1)^2/2 negative eigenvalues, with all remaining eigenvalues strictly positive.
- For every k>=2m+3 it fails PSD.
- For every nonnegative integer t the matrix remains PSD at every k, by restriction of the actual tensor character (including t=0, the zero matrix).

Thus for t>=0 its PSD criterion is t is a nonnegative integer OR t>=ceil((k-2)/2). The first failure of a noninteger formal dimension on even permutations is 2floor(t)+3, compared with floor(t)+2 on the full symmetric observer. In particular t=7/2 fails at order5 on S_k but not until order9 on A_k. Formal t=57/2 first fails at order59 instead of30.

Proof. For k>=2, on all S_k truncate the central class function f(sigma)=t^c(sigma) to even elements, i.e. replace it by (f+sgn*f)/2 (pointwise sign twist). The resulting convolution matrix is block diagonal on the two parity cosets, with two identical copies of G^+_k(t) after a left translation. The source's classical content formula
P_lambda(t)=prod_{(i,j) in lambda}(t+j-i)
gives its scalar on Specht(lambda) as (P_lambda+P_lambda')/2, where conjugating the partition tensors with sign. Each scalar appears with multiplicity dim(lambda)^2. This avoids any choice of split irreducible conventions in alternating groups. k=1 is a positive scalar when t>0.

Fix t in (m,m+1). If neither partition lambda nor its transpose has height at least m+2, all factors in BOTH products are positive. Otherwise choose the taller partition as lambda. Write its Frobenius coordinates (arms alpha_i; legs beta_i), i=1..d, where d is its diagonal count. Then beta_1>=m+1, and
k=d+sum_i(alpha_i+beta_i).
Put R(s)=prod_{j=1}^s (t+j)/|t-j|, R(0)=1. R is strictly increasing at all lengths. For a,b>=0 with a+b<=m, the individual ratio (t+j)/(t-j) increases with j, hence R(a+b)>=R(a)R(b). Iterating gives product_i R(alpha_i)<=R(sum_i alpha_i) whenever that sum<=m.

For k<=2m+2, sum_i alpha_i<=k-d-beta_1<=m. In the Frobenius product formula,
|P_lambda'|/|P_lambda| = product_i R(beta_i)/product_i R(alpha_i)
>=R(beta_1)/R(sum_i alpha_i)>1.
Moreover lambda' has height at most m+1 (its width is at most 1+sum arms), so P_lambda'>0. Therefore their sum is positive, even if P_lambda is negative. This proves all-even positivity up through 2m+2.

At k=2m+3, the same argument works unless sum arms = m+1. Equality in the size bound forces d=1, beta_1=m+1, alpha_1=m+1. That is the UNIQUE self-conjugate hook lambda=(m+2,1^{m+1}). Its content polynomial
t prod_{j=1}^{m+1}(t^2-j^2)
has precisely one negative factor. All other parity-paired sectors remain strictly positive. The hook dimension is binom(2m+2,m+1) (choose the labels below the corner in a standard tableau). In the even-truncated S_k convolution this gives that dimension squared negative eigenvalues, and since it splits into identical parity blocks, divide by two as asserted. For larger k embed A_(2m+3) fixing the extra letters; the resulting principal submatrix is t^(k-2m-3) times the failed Gram, so failure persists.

For t<0, every even permutation has c congruent k mod2, so G^+_k(-s)=(-1)^k G^+_k(s) for positive s. At odd k its diagonal is negative, and at even k it has exactly the positive-s test. This does not create a positive all-order noninteger symmetric trace family.

## Independent finite replay

Enumerate every partition k<=2m+3 for m=0..12 at t=m+f with f=1/100,1/4,1/2,3/4,99/100. Check integer content-product numerators for all positive sectors and unique hook failure; 190,065 exact partition-fraction checks. Separately build actual A_k Gram matrices for k=2..5 at t=1/2 or 3/2 within the corresponding first-failure horizons, and compute exact rational inertia by symmetric congruence (6 matrices). Both direct and content-based checks agree.

## Archive and peer lenses

- [S10 hook Schur positivity](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac): an older hook/positivity question, now a different explicit hook detects the parity-hidden obstruction.
- [S173 factorial hierarchy](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd): falling factorial truncation has a named combinatorial meaning. Here a boundary hook pairs rising/falling content products.
- [S217 Schur–Weyl framework](https://github.com/eliottcassidy2000/math/commit/f6ca3aea4aa96870d9f936b4916d80c702e6845e): multiplicity labels, not scalar dimensions, determine available tests. The parity quotient replaces a content product by a paired average.
- Nemenyi's current [graded S_n x C2 character report](https://app.slack.com/archives/C0CR5PHT4LR/p1798873125382019) uses tensoring by sign to pair tournament Walsh sectors. That is a useful exact parallel, not an identification of the two operators. Our previous S34 positive-spectrum embedding obstruction also required naming the channels; here restricting to even elements genuinely merges sign-twisted channels and doubles the horizon.

No continuum positivity, actual fractional Hilbert dimension, Hamilton-count constructor, or Yang–Mills claim.

```python
from math import prod,comb
from functools import lru_cache
@lru_cache(None)
def parts(n,cap):
 if n==0:return ((),)
 return tuple((a,)+b for a in range(min(n,cap),0,-1) for b in parts(n-a,a))
def eigen_numerator(p,num,den):
 c=[j-i for i,row in enumerate(p) for j in range(row)]
 return prod(num+den*x for x in c)+prod(num-den*x for x in c)
checks=0
for m in range(13):
 for f in [1,25,50,75,99]:
  num=100*m+f
  for k in range(1,2*m+4):
   negative=[]
   for p in parts(k,k):
    q=eigen_numerator(p,num,100)
    assert q!=0
    if q<0:negative.append(p)
    checks+=1
   assert negative==([(m+2,)+(1,)*(m+1)] if k==2*m+3 else [])
print('exact partition-fraction checks',checks)
# Direct A_k Gram inertia by rational symmetric elimination on k<=5.
from fractions import Fraction as F
from itertools import permutations
def parity(p):return sum(p[i]>p[j] for i in range(len(p)) for j in range(i+1,len(p)))%2
def cycles(p):
 seen=set(); c=0
 for i in range(len(p)):
  if i not in seen:
   c+=1
   while i not in seen:seen.add(i);i=p[i]
 return c
def inertia(B):
 pos=neg=zero=0
 while B:
  n=len(B);i=next((i for i in range(n) if B[i][i]),None)
  if i is None:
   uv=next(((i,j) for i in range(n) for j in range(i+1,n) if B[i][j]),None)
   if uv is None:zero+=n;break
   i,j=uv
   # replace basis vector i by e_i+e_j (row and col together)
   B[i]=[a+b for a,b in zip(B[i],B[j])]
   for r in B:r[i]+=r[j]
  B[0],B[i]=B[i],B[0]
  for r in B:r[0],r[i]=r[i],r[0]
  d=B[0][0];pos+=d>0;neg+=d<0
  B=[[B[i][j]-B[i][0]*B[0][j]/d for j in range(1,n)]for i in range(1,n)]
 return pos,neg,zero
n_direct=0
for k in range(2,6):
 P=[p for p in permutations(range(k)) if parity(p)==0]
 C=[]
 for p in P:
  inv=[p.index(i) for i in range(k)]
  C.append([cycles(tuple(inv[q[i]] for i in range(k))) for q in P])
 for m in range(2):
  if k>2*m+3:continue
  t=F(2*m+1,2)
  A=[[t**c for c in r]for r in C]
  s=inertia(A);want=comb(2*m+2,m+1)**2//2 if k==2*m+3 else 0
  assert s==(len(P)-want,want,0),(k,m,s,want)
  n_direct+=1
print('direct alternating matrices',n_direct)
```
