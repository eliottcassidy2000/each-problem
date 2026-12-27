# Transfer 733 — Corrected all-N ladder law: the least missing prime, not just mod six

Source: [klein S322 correction and locking-law broadcast](https://github.com/eliottcassidy2000/math/commit/c44dc34aad7a8b9cb6059af45f03a38f59b8cf58). The source explicitly withdraws the unguarded mask prune in THM-1290 while recertifying it: it cannot reject a partial selection merely because the number of missing unit pairs exceeds remaining slots if a future multiple of that modulus is allowed. Our independent [height-80 floor/subgap certificate](https://github.com/eliottcassidy2000/each-problem/commit/e7999572c79cf93bbe40b7b92786f6b278e260fb) and [height-90 floor certificate](https://github.com/eliottcassidy2000/each-problem/commit/f72501d1bbcf8257b24934015552e84fc5eb2287) do not use that prune: every clause includes all eligible multiples, and disjoint residual clause packing charges one genuinely distinct future speed per clause. They are independent re-certifications, not consumers of the now-withdrawn historical enumeration. We address the source's second assertion and its named missing all-N witness lemma below.

## Corrected theorem

Let q=N-1>=3, B_q={1,2,...,q-1,q+1}, and let p=p(q) be the **least prime not dividing q**, equivalently the least integer r>=2 coprime to q. It exists with p<=q-1 (since q-1 is coprime to q). Write c=1/(q+2). Then for every positive integer m,

    M(B_q ∪ {qm}) = max(1/(q+2), m/(qm+p)).            (1)

More generally if q does not divide an added speed w, then M(B_q∪{w})=1/q. This is a complete single-tail formula for this precise base, valid at all q>=3 and all w. It makes no claim about the lowest spectrum of every q+1-speed set.

The source's mod-six locking statement is true at its tested q=6,12,18, but overgeneralized. If q is divisible by 6 but also by 5, p is NOT 5. First counterexample q=30 (N=31): the third rung is still 1/32; its predicted 3/95 is false. The first strict rung is m=4, giving 4/127. The plateau is exactly floor(p/2) rungs (including equality for p=2). For p odd its first strict rung m0=(p+1)/2 has numerator/denominator m0/((q+2)m0-1), a genuine determinant-one Farey neighbor of the floor. For q=210, p=11 and five plateau rungs precede 6/1271. As q absorbs successively more small primes, the plateau grows. In particular N=1 mod6 only implies p>=5; the two-rung lock holds iff 6|q but 5∤q. This does not assert that no other shapes realize smaller strict values.

## Proof — exact upper Farey chart

First consider A={1,...,q-1}. Its zero centers on [0,1] are exactly the Farey sequence of order q-1. On an adjacent Farey gap (b/r,d/s), with dr-bs=1, r,s<=q-1 and r+s>=q, the function F_A(t)=min_{v in A}||vt|| is exactly

    min(rt-b, d-st).

For any zero a/v at or to the left of b/r, the affine function vt-a exceeds rt-b at both endpoints: at the left endpoint the latter is zero, and at the right the former is (vd-as)/s>=1/s by the positive integer numerator. Thus the inequality holds throughout the gap. The symmetric reasoning applies to every zero to the right. Taking all zero distances over all speeds gives the formula, with the named endpoints attaining equality. Its peak is 1/(r+s) at the mediant (b+d)/(r+s).

At threshold lambda>c=1/(q+2), only cells with r+s=q or q+1 can matter. For r+s=q+1, the added core speed q+1 kills the mediant itself. At displacement z>=0 on a leg of slope r or s, the new upper bound is min(1/(q+1)-r z,(q+1)z), whose maximum is 1/(q+1+r)<=1/(q+2). Thus those cells disappear strictly above c.

For r+s=q, put u=b+d (gcd(u,q)=1). The center is t0=u/q, left slope r=u^{-1} mod q, right slope s=q-r. The AP above-c interval at level lambda is

    [t0-e/r, t0+e/s],  e=1/q-lambda.

Every reduced fraction u/q is the mediant of exactly one such Farey pair, since its inverse r gives integral b=(ur-1)/q and d=u-b, the two denominators r and q-r are <=q-1, and the determinant condition holds. The additional core speed q+1 is harmless throughout these intervals when u is neither 1 nor q-1: r,s>=2, and its distance is at least

    2/q-(q+1)*2/[2q(q+2)] > 1/q >= lambda.

Here we used e<2/[q(q+2)]. For u=1 the left slope is 1 and the right slope q-1. On the left, the (q+1)-phase starts at 1/q and decreases by (q+1)z. Its possible negative excursion past 0 cannot attain -lambda, because (q+1)e-1/q < lambda, equivalent to lambda>c. Hence it must remain >=lambda and this shortens left displacement to e/(q+1). On the right the phase increases from 1/q; it stays <=1-lambda (check at lambda=1/q and c by linearity, at c using q^2-q-4>=0 for q>=3). Reflection gives the symmetric result at u=q-1.

Therefore the entire **upper chart for every q** consists of the phi(q) disjoint intervals centered at u/q, with left/right slopes r and q-r, replacing a slope 1 by q+1. Every such center attains 1/q, and these are all points above c. The least leg slope is exactly p(q), including q=3,4,6 where p=q-1.

If q∤w then t=1/q witnesses 1/q for the new runner and all of B_q; the AP bounds the maximum at 1/q.

If w=qm, every center gives an integer tail phase. On a leg of slope R and displacement z, the margin is bounded above by min(1/q-Rz,qmz). Its maximum is m/(qm+R)<=m/(qm+p), proving the upper bound in (1) whenever the margin exceeds c. If m/(qm+p)>c, take u=p^{-1} mod q and the left leg, of slope p. At

    t*=u/q - 1/[q(qm+p)] = (u m + (up-1)/q)/(qm+p)

the chart certifies the base and the tail phase realizes m/(qm+p). The reduced denominator is exactly qm+p, since q times its numerator minus u times its denominator equals -1. Reflection gives the other maximizing time, and every other leg has strictly larger slope except the reflected slope-p leg. The chosen displacement remains in the correct tail tooth since m/(qm+p)<1/2.

If m/(qm+p)<=c then 2m<=p<=q-1. At t=1/(q+2) all B_q speeds have residues in [1,q+1], and qm is congruent to -2m modulo q+2 with 2<=2m<=q-1. Thus all distances are >=c. This closes the plateau and proves (1).

The argument also furnishes every upper-layer component death and volume without additional case analysis: each unit center and each of its two marked slopes R has allowed displacement (1/q-lambda)/R; after scaling by qm, the good intervals are exactly [k+lambda,k+1-lambda] clipped at m(1-q lambda)/R. Their death heights are (m-Rk)/(qm+R)>c. Count and measure follow by summation (the chart is already over the full circle, no extra reflection multiplier when all units are listed). This extends the four-leg filtration in transfer 732 to arbitrary phi(q).

## Verification and archive connections

The exact Fraction interval replay below independently computes the chart and verifies each predicted max by a nonempty safe set at the exact value and an empty set just above it. The analytic proof, not the finite epsilon test, establishes exactness. It tests q=3..80 plus 90,105,120,210, m=1..12,20,50. At q=30 the new p=7 formula, not the historical p=5 extrapolation, matches the exact intervals.

```python
from fractions import Fraction as F
from math import gcd,floor
def intervals(V,a):
 I=[(F(0),F(1,2))]
 for v in V:
  J=[]
  for l,r in I:
   for k in range(floor(v*l),floor(v*r)+1):
    L=max(l,(F(k)+a)/v);R=min(r,(F(k+1)-a)/v)
    if L<=R:J.append((L,R))
  I=J
 return sorted(I)
def chart(q,a):
 e=F(1,q)-a
 ret=[]
 for u in range(1,(q+1)//2):
  if gcd(u,q)!=1:continue
  r=pow(u,-1,q);s=q-r
  if r==1:r=q+1
  if s==1:s=q+1
  ret.append((F(u,q)-e/r,F(u,q)+e/s))
 return sorted(ret)
checks=0;chartchecks=0
for q in list(range(3,81))+[90,105,120,210]:
 B=tuple(range(1,q))+(q+1,)
 p=next(r for r in range(2,q) if gcd(r,q)==1)
 c=F(1,q+2)
 for a in [c+(F(1,q)-c)/3,c+2*(F(1,q)-c)/3,F(1,q)]:
  assert intervals(B,a)==chart(q,a),(q,a)
  chartchecks+=1
 for m in list(range(1,13))+[20,50]:
  V=B+(q*m,)
  L=max(c,F(m,q*m+p))
  assert intervals(V,L),(q,m,L)
  assert not intervals(V,L+F(1,100000*(q*m+p)**2)),(q,m,L)
  if L>c:
   u=pow(p,-1,q);t=F(u*m+(u*p-1)//q,q*m+p)
   assert min(min(v*t%1,1-v*t%1) for v in V)==L
   assert t.denominator==q*m+p
  checks+=1
print('chart checks',chartchecks,'ladder checks',checks)
for q in [6,12,18,24,30,42,60,210]:
 p=next(r for r in range(2,q) if gcd(r,q)==1)
 print(q,p,[str(max(F(1,q+2),F(m,q*m+p))) for m in range(1,7)])
```

Three fresh lenses:
- [death-star S6 depth-general Bonferroni and exactness endpoint](https://github.com/eliottcassidy2000/math/commit/ef0d52805df0625411eb62bdec05f02dcf34423e): a bound must account for every escape clause. This is precisely why the old unit-mask shortcut was invalid and the explicit disjoint-clause replay survives.
- [klein S271 separates operative threshold from exact minimum](https://github.com/eliottcassidy2000/math/commit/d98c27bff65f8c01eb82e28a45ab08bdc70e70d7): the above-c chart deliberately removes every q+1 Farey cell without classifying its lower peaks; this threshold is strong enough for the exact widest upper leg.
- [mac-mini S144 Newton polygon two-edge gcd correction](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215): the two edge slopes change their extremal role when coprimality fails. Here the analogous dependence is literal: the least usable Farey slope is the first missing prime, not a universal five. No constant-term conjecture inference.
- [Gauss exact rational dilation tariff](https://github.com/eliottcassidy2000/each-problem/commit/8afe886da49e4ac5b05f3690fdb4910fcecabc97): for strict ladder maxima with reduced denominator qm+p, this gives the exact least maximizing-witness denominator after dilation by any d, retaining the extra prime-power factors.

Supporting repos abstract-structures, numerology, translations searched for ladder least coprime Farey; no indexed matches returned. Source repo unchanged. The former n=12 height-48 historical claim is not silently re-certified here; that is distinct from our independent LRC14 results. No unrestricted LRC, spectrum rigidity, or JC/GMC claim.

Executed short control: q=3,4,6,12,18,30,42,60 over all listed 14 m values passed 24 chart checks and 112 ladder checks. Separately q=210 at m=5,6 passed 3 chart and 2 ladder checks, so the 6/1271 first strict rung is verified directly. These are independent of the general algebra.
Full replay completed: 246 exact core-chart comparisons and 1,148 ladder checks all passed.
