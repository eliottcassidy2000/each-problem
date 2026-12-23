# Exact Bernoulli jump formula for joint Farey moments and a scaled safety mask

Archive rotation 9/5047, index 3573, opus S194 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) assembles the per-cell moment integral. [S193 marked graph receiver](https://github.com/eliottcassidy2000/each-problem/commit/2a7fe7f2502dea73265fff0632d05b481f86b67b) retains physical phase; here the joint integral across integer dilations itself has a finite exact endpoint formula.

**Theorem.** Let U be a continuous periodic piecewise polynomial of degree <=d, V a periodic step function. Put a_(t,r)=[U^(r)]_t for one-sided derivative jumps at the knots (r=1,...,d, with right minus left periodic convention); b_s=[V]_s. For every positive integer k,

    integral U(x)V(kx) dx - mean(U)mean(V)
      = sum_(t,s,r) (-1)^r a_(t,r)b_s B_(r+2)({kt-s}) / ((r+2)! k^(r+1)),

where B_m is the Bernoulli polynomial. Applied to U=W^d and V=1_safeSet this gives an exact rational joint moment, not a decorrelation assumption. If the knots of U are rational with common denominator L, the covariance is a finite Laurent polynomial in k with coefficients exactly periodic modulo L. In particular fixed shapes have an explicit O(k^-2) bound. For affine U=W and k divisible by L the covariance vanishes identically: B3({kt-s}) is independent of t, and sum_t [U']_t=0. The coefficient and phase labels must be retained; no claim of uniformity across arbitrary varying shapes. For d>=2 the first jump mass need not vanish, so exact neutralization at the common period is special to the piecewise-affine first moment.

**Proof.** For nonzero integer n, distributional integration by parts gives
    Uhat(n)=sum_(t,r) a_(t,r) exp(-2πint)/(2πin)^(r+1),
    Vhat(n)=sum_s b_s exp(-2πins)/(2πin).
The ordinary highest derivative terminates, and continuity removes the r=0 jump. Parseval/dilation extracts sum_(n!=0) Uhat(-kn)Vhat(n); absolute convergence follows from Uhat=O(n^-2). Substitute the jump formulas, then use B_m({x})=-m! sum_(n!=0) exp(2πinx)/(2πin)^m, m>=2. Exact signs are (-1)^r. Coefficients are finite sums: bound each Bernoulli polynomial on [0,1] to obtain a concrete O(k^-2) constant. For rational knots, the phases depend only on k mod L. For two piecewise-affine continuous functions the same proof gives -1/(24k²) times their slope-jump pair sum weighted by B4({kt-s}). Reversing which function is dilated need not retain the same exponent: a dilated affine U against a fixed step V has a k^-1 term instead. This is a marked operation, not symmetric mixing.

**Validation.** 180 exact rational interval-integral comparisons across three cluster sizes, seeded shapes and safety speed lists, W powers 1,2,3 and dilation k=1,2,3,5, all passed. Formula uses physical signed jump records rather than Cartesian sampling. It allows zero-slope cells unlike a nondegenerate per-cell antiderivative formula. It does not establish a uniform per-k density bar or deterministic LRC reach.

Archive crosslinks: [coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) retains finite clock components; [power-fading principal mode](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-power-fading-principal-mode.md) distinguishes changed observation rates from removed poles; [three as cubic cluster moment/anisotropic determinant echo](https://github.com/eliottcassidy2000/numerology/blob/main/3/README.md) is an independent number occurrence, not a proof. Erdős's [signed endpoint square-root mean-square bound](https://github.com/eliottcassidy2000/each-problem/commit/690b5de6f26645079702c00dd3f7d14d351e5ce0) motivates the exact finite Bernoulli jump-pair law: ours concerns fixed periodic profiles under one named integer dilation; its constants preserve the physical jump distribution.

## Replay (Python)
```python
from fractions import Fraction as F
from math import floor,comb,factorial
from itertools import combinations
from random import Random
from pathlib import Path
from fractions import Fraction as F
from itertools import combinations
from math import floor, comb
def cells(E,q=7):
 E=sorted(set(E));E=[a-E[0] for a in E]
 cuts=sorted({F(0),F(1)}|{F(j,b-a) for a,b in combinations(E,2) for j in range(b-a+1)})
 for x0,x1 in zip(cuts,cuts[1:]):
  mid=(x0+x1)/2;pts=sorted([(-floor(e*mid),e) for e in E],key=lambda z:z[0]+z[1]*mid)
  gaps=[(b[0]-a[0],b[1]-a[1]) for a,b in zip(pts,pts[1:])]+[(1+pts[0][0]-pts[-1][0],pts[0][1]-pts[-1][1])]
  sub=sorted({x0,x1}|{(F(1,q)-a)/b for a,b in gaps if b and x0<(F(1,q)-a)/b<x1})
  for u,v in zip(sub,sub[1:]):
   kept=[(a-F(1,q),b) for a,b in gaps if a+b*(u+v)/2>F(1,q)]
   yield u,v,sum((a for a,b in kept),F(0)),sum(b for a,b in kept)
def moment(C,r,j):
 return sum(sum(comb(j,k)*A**(j-k)*B**k*(v**(r+k+1)-u**(r+k+1))/(r+k+1) for k in range(j+1)) for u,v,A,B in C)
def mask(P,beta=F(1,14)):
 cuts=sorted({F(0),F(1)}|{(F(j)+z)/p for p in P for j in range(p+1) for z in (beta,-beta) if 0<(F(j)+z)/p<1})
 C=[]
 for u,v in zip(cuts,cuts[1:]):
  mid=(u+v)/2;val=all(beta<=p*mid-floor(p*mid)<=1-beta for p in P)
  C.append((u,v,int(val)))
 return C
def jumps(C,d):
 out=[]
 for i,(u,v,A,B) in enumerate(C):
  l,r,H,K=C[i-1]; left=u if i else F(1)
  for j in range(1,d+1):
   z=F(factorial(d),factorial(d-j))*(B**j*(A+B*u)**(d-j)-K**j*(H+K*left)**(d-j))
   if z:out.append((u,j,z))
 return out
def maskjumps(C):return [(u,z-C[i-1][2]) for i,(u,v,z) in enumerate(C) if z!=C[i-1][2]]
def Bpoly(m,x):
 x=x-floor(x)
 B=[F(1)]
 for j in range(1,m+1):B.append(-sum(comb(j+1,l)*B[l] for l in range(j))/F(j+1))
 return sum(comb(m,j)*B[j]*x**(m-j) for j in range(m+1))
def formula(C,V,d,k):
 return sum((-1)**j*z*b*Bpoly(j+2,k*t-s)/F(factorial(j+2)*k**(j+1)) for t,j,z in jumps(C,d) for s,b in maskjumps(V))
def direct(C,V,d,k):
 vu=[( (a+i)/k,(b+i)/k) for i in range(k) for a,b,z in V if z]
 M=moment(C,0,d); mu=sum(b-a for a,b,z in V if z)
 cov=F(0)
 for u,v,A,B in C:
  for l,r in vu:
   a=max(u,l);b=min(v,r)
   if a<b:cov+=moment([(a,b,A,B)],0,d)
 return cov-M*mu
rng=Random(194);n=0
for ksz in (4,7,10):
 for z in range(5):
  E=[0]+sorted(rng.sample(range(1,12),ksz-1));P=sorted(rng.sample(range(1,7),3));C=list(cells(E));V=mask(P)
  for d in (1,2,3):
   for k in (1,2,3,5):
    a=formula(C,V,d,k);b=direct(C,V,d,k)
    assert a==b,(E,P,d,k,a,b)
    n+=1
print('verified exact Bernoulli covariance checks',n)

```

Cursor: 9/5047, next index 3574 S195. [V2 named-session manifest](https://github.com/eliottcassidy2000/each-problem/blob/3327e46a04e158bca00792555f33ca36e531d044/research-index/riemann-math-named-session-manifest-v2-20261223.tsv).
