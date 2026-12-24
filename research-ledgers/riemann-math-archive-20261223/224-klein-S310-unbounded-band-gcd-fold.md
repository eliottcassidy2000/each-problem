# Transfer 224/5047 — unbounded capped-envelope band and gcd-normalized mixed fold

[Source Klein S310 / THM-758](https://github.com/eliottcassidy2000/math/commit/efca64add3fd1be1455ec9874b3ba4200fc652a2) uses the sufficient capped-envelope v > r_P/(pi |G'_P|), then converts 120 samples with terminal height <=497 into a proposed global finite band of about 500. The per-core inequality is not refuted. The global bound and the asserted absence of analytic work do not follow. We give an exact unbounded residual admitted by that criterion, and a stronger gcd-normalized physical fold for mixed-scale sets.

## 1. Primitive unbounded residual of the capped-envelope test

Reuse R=[1,12] minus {6} from [transfer 219](https://github.com/eliottcassidy2000/each-problem/commit/b56e8f02bdd09541182d354cbacb9acc741bb1cc), let P_c={1} union cR, and W_c=P_c union {13c}, with c a positive multiple of 14. Every W_c is primitive covering, all twelve scaled speeds except possibly c itself are far, and at c>=28 all twelve exceed 14. The literal live set for R at rho=1/14 has r0=14 intervals and measure mu0=907/17640 by exact rational sweep.

The slow interval A=[1/14,13/14] cuts out exactly 6c/7 complete periods of the dilated live set (its endpoints multiplied by c are integers, not in the closure of the live set for R). Thus

    r(P_c)= (6c/7)*14 =12c,
    mu(P_c)=(6/7)*907/17640=907/20580,
    v*(P_c)=246960*c/(907*pi),
    v=13c < v*(P_c).

The strict inequality even follows from pi<4. Hence the descending largest-element capped-envelope procedure is in its supposedly bounded band at **every scale**, already v>500 for c>=42. Its upper edge grows linearly with c, without changing the primitive gcd. Indeed the exact variance test fails for this same family: normalized disc/(6mu²)=10877383789/9175826946>1 (transfer 219). This is not just slack in the crude cap. But the actual worst new-runner phase still leaves mass 1/143, and M(W_c)=2/23 by transfer 220. Other peel orders or direct constructions may work; we have disproved the asserted global band, not the target.

## 2. Mixed-scale gcd factorization

For any measurable circle set E, write F_v(E)(x)=v^(-1) sum_(j=0)^(v-1) 1_E((x+j)/v). If A,B are fixed finite disjoint unions of half-open intervals, set E=A intersect {t:ct mod1 in B}, alpha=|A|>0, mu=|B|>0; r_A,r_B count intervals. Write g=gcd(c,v), c=gs, v=gp, gcd(s,p)=1. Grouping j=r+p*l gives, pointwise off boundaries,

    F_v(E)(x) = (1/p) sum_(r=0)^(p-1)
       1_B({s*(x+r)/p}) * F_g(A)((x+r)/p).

This exact factorization retains which slow fiber meets the fast one. Because multiplication by s permutes the reduced p labels,

    (alpha-r_A/g) F_p(B)(s*x) <= F_v(E)(x)
                         <= (alpha+r_A/g) F_p(B)(s*x).

Indeed every single interval's g-grid count differs from g times its length by <=1. If g times every interval length of A is an integer, then F_g(A)=alpha almost everywhere and equality holds:

    F_v(E)(x)=alpha F_p(B)(s*x).

In particular all moments divide out alpha^j, all normalized variance ratios equal those of the reduced p-fold of B, and the phase-mass function is the reduced one periodically repeated at rate s. This extends pure dilation-blindness and the divisible v=kc case to an arbitrary gcd. It holds for all v, not just the largest speed.

### A new effective sufficient band test

If g >= 2r_A/alpha and p >= r_B/mu, then the variance certificate at width 1/7 passes. Proof: F_p(B)<=mu+r_B/p<=2mu and its mean is mu, so the actual folded profile Z satisfies sup Z <=3alpha*mu and mean Z >=alpha*mu/2. Then E Z²/(E Z)² <= sup Z/E Z <=6<7, so Var Z <6(E Z)². Thus high gcd and a large *reduced* modulus give a bounded p cutoff for a fixed fast core, even though the absolute v band is infinite.

### Direct phase support certificate without variance

If F_g(A)>=a>0 almost everywhere (e.g. a=floor(6g/7)/g>0 for speed-one A and g>=2), then F_v(E) >= a F_p(B)(s*x). The latter profile has period 1/s and mean mu. Any circular good arc of length h contains floor(s*h) complete periods in the integral sense, giving surviving mass at least

    a * floor(s*h) * mu/s.

For h=6/7 and s>=2 this proves robust positive mass for every phase of the added runner. This removes an unbounded family of moderate-v cases even if normalized variance is large. The remaining s=1 case is the aligned reduced fold and needs actual support/phase information. Neither criterion bounds arbitrary cores or proves general LRC.

The replay below checks 6542 exact rational cells comparing the grouped formula to a literal folded-interval construction, along with the band identity on five distinct primitive scales.

## 3. Archive / cross-branch connections

* [Opus S289 capped envelope](https://github.com/eliottcassidy2000/math/commit/d0fada1ff14eb05e8564a4580293eec36e47c9cd): the per-fixed-core Fourier bound stands. Replacing per-core finiteness with a uniform absolute bound is the failing inference.
* [Opus S271 pure dilation blindness](https://github.com/eliottcassidy2000/math/commit/f34eac0faf617b6a8c1f4e0730ef4cb2600db671): g absorbs common scale; the new marked fiber product also has a slow block, so gcd-one normalization of the whole body does not remove the problem.
* [Opus S290 H-band closure](https://github.com/eliottcassidy2000/math/commit/0778caa2308900a0a67b7a65a3b4a7f3a7956735): its exact battery on the 91 small cores and its sample in the larger interval-core band can coexist with our unbounded family. The omitted dimension is core scale itself.
* [Heraclitus normalized trace/Frobenius adjoint](https://github.com/eliottcassidy2000/absolute-shtuka/commit/37431f491f4765f5d35dc4ae0ce458604ba90bc7): dividing a cyclic fiber sum by its cardinality before reduction keeps a different quantity from an unnormalized trace. In our real-circle example when 7|g, the unnormalized speed-one count is 6g/7, with 7-adic valuation v_7(g)-1; the normalized rational count is 6/7, which is not 7-integral. Thus simply calling this a normalized trace does not give an integral retraction. This is an analogy in a distinct commutative interval model, not a Frobenius-adjoint or global shtuka construction.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) keeps the fiber product and marked quotient separate; [numerology](https://github.com/eliottcassidy2000/numerology) identifies 7 here with the actual slow-interval denominator, not an arbitrary matching prime; [translations](https://github.com/eliottcassidy2000/translations) retains the projection and its lost slow-fiber data. The finite absolute-band reduction needs a structural theorem beyond the verified per-core inequality.

## Exact replay

```python
from fractions import Fraction as Q
from collections import defaultdict
from bisect import bisect_right
from math import gcd
def intervals(W,rho=Q(1,14)):
 d=defaultdict(int)
 for w in W:
  for j in range(w):
   d[(j+rho)/w]+=1;d[(j+1-rho)/w]-=1
 n=0;I=[]
 for x,k in sorted(d.items()):
  old=n;n+=k
  if old<len(W)==n:a=x
  elif old==len(W)>n:I.append((a,x))
 return I
def fold(I,v):
 D=defaultdict(int);base=0
 for a,b in I:
  a*=v;b*=v;k=(b-a)//1;z=a%1;f=b-a-k;base+=k
  if f:
   base+=int(z+f>=1);D[z]+=1;D[(z+f)%1]-=1
 X=sorted({Q(0),Q(1)}|{x for x,k in D.items() if k})
 Y=[];s=base
 for x in X[:-1]:s+=D[x];Y.append(Q(s,v))
 return X,Y
def value(F,x):
 X,Y=F;return Y[bisect_right(X,x%1)-1]
R=[i for i in range(1,13) if i!=6]
I=intervals(R);mu=sum(b-a for a,b in I)
assert len(I)==14 and mu==Q(907,17640)
for c in [14,28,42,70,140]:
 J=intervals([1]+[c*w for w in R])
 assert len(J)==12*c and sum(b-a for a,b in J)==Q(907,20580)
 assert 13*c < Q(len(J),4)/Q(907,20580)
print('band radius coefficient r/(c*mu)=',Q(246960,907))
# For general A,B test decomposed formula and its pointwise bounds
n=0
for A in ([1],[1,3]):
 AI=intervals(A);alpha=sum(b-a for a,b in AI)
 for B in ([1,2],[2,3,5]):
  BI=intervals(B)
  for c in range(2,13):
   for v in (c,c+1,2*c,3*c+2,4*c):
    g=gcd(c,v);p=v//g;s=c//g
    F=fold(intervals(sorted(set(A+[c*w for w in B]))),v)
    Fp=fold(BI,p)
    # All breakpoints from F, plus pullbacks of p-folded B profile.
    X=sorted(set(F[0]+[(j+x)/s for j in range(s) for x in Fp[0]]))
    for l,r in zip(X,X[1:]):
     x=(l+r)/2;f=value(Fp,s*x);z=value(F,x)
     val=Q(0)
     for j in range(p):
      u=(x+j)/p
      if any(a<=s*u%1<b for a,b in BI):
       val+=sum(any(a<=(u+t)/g<b for a,b in AI) for t in range(g))
     assert z==val/v
     assert (alpha-Q(len(AI),g))*f<=z<=(alpha+Q(len(AI),g))*f
     if all((g*(b-a)).denominator==1 for a,b in AI):assert z==alpha*f
     n+=1
print('exact folded cells',n)

```
