# Transfer 419 / 5047 — Boxeph S69: sharp universal pair floor, exact sign and positioned windows

Source [actual LEM-042 and pair-overlap referee](https://github.com/eliottcassidy2000/math/commit/d1bb179b0e81ff74026695ee84573ad1973f2d9b). Its full-period trapezoid formula is correct. Its consecutive-reduced floor was only checked through 200 and its positioned-window credit left open. Equal original gaps need not give consecutive reduced pairs (e.g. 13,15). We close the exact sign and sharp global lower bound for every pair, and give an explicit quantitative window law.

## 1. Closed Bernoulli form for arbitrary integral radius denominator

For q≥2 define D_v={t∈R/Z: ||vt||<1/(2q)}. Let A=a/g,B=b/g, g=gcd(a,b), assume A≤B; A,B are coprime. Common integer dilation leaves the full-period measure unchanged. Let F(x)={x}(1-{x}) be periodic. Define H=(A+B)/(2q), D=(B-A)/(2q). The exact full-period pair overlap is

    mu(D_a∩D_b) = 1/q² + [F(H)-F(D)]/(AB).

Proof: after scaling centers to their determined spacing 1/(AB), the trapezoid from the source is (H-|j|)_+-(D-|j|)_+, divided by AB. Summing j∈Z gives the formula because sum_j (t-|j|)_+ = t²+F(t) for every t≥0 (finite arithmetic progression), and H²-D²=AB/q². This avoids numerical integration or a long tent summation.

Since F(x) is strictly increasing in ||x||∈[0,1/2], its comparison has the opposite sign to the comparison of cos(2pi x). The cosine-difference identity therefore gives

    sign(mu-1/q²) = sign(sin(pi A/q) sin(pi B/q)).

This is an exact residue classification. The overlap exceeds independence iff A,B modulo 2q lie in the same open half; it is smaller iff the halves differ, and equality iff q divides A or B. There is no ratio threshold guaranteeing the independence floor: for example A=14k-1,B=14k+1 are coprime, have opposite halves, and B/A→1.

For q=7 and A=n,B=n+1 the signs are never opposite; equality exactly n≡0 or6 mod7. This proves the all-n consecutive floor without induction. More generally a *fixed reduced gap* d gives the independence floor for all coprime A,A+d exactly when d≡0,1,13 mod14. For those three residues no coprime phases give opposite open halves. Every other residue has a bad A mod14 coprime to gcd(d,14), as the tiny 14-residue table in the replay checks. Choose A in that class and additionally avoiding each prime of d not dividing14 by CRT. There are infinitely many such A. A block with original gap d must reduce by gcd separately and does not inherit this statement automatically.

## 2. The sharp universal pair floor, all q

For every pair of positive integer speeds,

    mu(D_a∩D_b) >= 1/[q(2q-1)],

with equality exactly when the reduced sorted pair is (1,2q-1).

First, the common arc centered at zero gives the lower bound 1/(qB); this suffices for B≤2q-1, strictly when B<2q-1. For B≥2q-1 and A≤q use the elementary periodic tent estimate

    |F(x+h)-F(x)| ≤ h(1-h), 0≤h≤1.

It follows by considering the two affine difference pieces separated by the wrap. Applying h=A/q gives

    mu >= 1/q² - (A/q)(1-A/q)/(AB)
       = (B-q+A)/(q² B) >= 1/[q(2q-1)].

The last inequality is strict unless B=2q-1 and A=1. If B≥2q-1 and A>q, instead use |F(H)-F(D)|≤1/4: the deficit 1/(4AB) is strictly smaller than (q-1)/(q²(2q-1)). At A=1,B=2q-1 the closed formula attains equality (H=1,D=1-1/q). This proves sharpness. At q=7 this is 1/91, not 1/49. The all-pair residue sign law and this universal lower bound are independent of near-equality.

For q different speeds at this danger radius and any spanning tree on their named vertices, a point contained in k≥1 danger sets lies on at most k−1 induced tree edges. Thus the union indicator is at most sum of single indicators minus sum of tree-edge pair indicators. Integrating gives safe mass at least (q-1)/[q(2q-1)] on a full period. At the seven-runner wall this is 6/91, valid without any spacing or equal-gap premise. On an actually consecutive-reduced path the stronger 6/49 floor follows. Neither is a conditional bound inside a surviving window and neither proves LRC14.

## 3. Positioned windows: explicit limiting tent and uniform error

Fix a>0,d>0 and let b=a+d. Put h=1/q and T(u)=(h-||u||)_+. For any real interval I of length L≤1, interpret periodic danger sets on the line. Then

    |mu(D_a∩D_(a+d)∩I) - integral_I T(dt) dt|
        ≤ (5 d/a)L + 2/a.

Partition I into complete a-cells [k/a,(k+1)/a] and at most two partial ones. In a complete cell write t=(k+u)/a. Freeze the relative phase dt at dk/a. The fast-phase intersection of arcs of length h is exactly T(dk/a). During the cell the shift moves by at most d/a, so disagreement in the second danger test is contained in two circular boundary strips of total u-length at most 4d/a. The resulting integrated error is at most 4d/a² per full cell. The difference between the frozen tent and its integral is at most d/a² since T is one-Lipschitz. Partial cells contribute at most their lengths; sum ≤2/a. This proves the uniform bound, including intervals crossing t=1.

The limiting maximum and minimum over positions of a length-L window are explicit. Write dL=m+r with m integer and r∈[0,1). Each full phase period contributes h². Among residual intervals of length r, a centered interval at phase zero maximizes the tent; a centered interval at phase 1/2 minimizes it, by symmetry and monotonicity away from the peak. Thus

    Max I integral = [m h² + (h r-r²/4 if r≤2h else h²)]/d,
    Min I integral = [m h² + max(0,h-(1-r)/2)²]/d.

Actual extrema differ from these by at most the same explicit error. There is also an exact zero-window statement, no limit: membership in both danger sets implies ||dt||<h by the triangle inequality. A window entirely in a gap with ||dt||≥h has zero intersection, and such a gap has length (1-2h)/d. At q=7,d=1 a window of length 5/7 can miss every pair crumb, irrespective of a. This explains why the global 6/91 hunter floor cannot be inserted into an arbitrary local window.

## Exact replay

70,700 pair comparisons (q=2..15, 1≤a≤b≤100), all 20,000 consecutive pairs at q=7, and 300 exact rational window comparisons. No new Lean check.

```python
from fractions import Fraction as F
from math import gcd,floor,ceil
from random import Random
def f(x):
 r=x%1;return r*(1-r)
def closed(a,b,q):
 g=gcd(a,b);a//=g;b//=g
 return F(1,q*q)+(f(F(a+b,2*q))-f(F(b-a,2*q)))/(a*b)
def trap(a,b,q):
 g=gcd(a,b);a//=g;b//=g;h=F(a+b,2*q);W=F(a,q)
 return sum(min(max(h-abs(j),0),W) for j in range(-int(h)-1,int(h)+2))/(a*b)
checks=0
for q in range(2,16):
 for a in range(1,101):
  for b in range(a,101):
   g=gcd(a,b);A=a//g;B=b//g
   x=closed(a,b,q);assert x==trap(a,b,q)
   sign=(x>F(1,q*q))-(x<F(1,q*q))
   s=lambda r:0 if r%q==0 else 1 if r%(2*q)<q else -1
   assert sign==s(A)*s(B)
   assert x>=F(1,q*(2*q-1))
   assert (x==F(1,q*(2*q-1)))==(A==1 and B==2*q-1)
   checks+=1
assert checks==70700
for n in range(1,20001):
 x=closed(n,n+1,7)
 assert x>=F(1,49) and (x==F(1,49))==(n%7 in (0,6))
s=lambda a:0 if a%7==0 else 1 if a%14<7 else -1
assert [d for d in range(14) if not any(
 gcd(a,gcd(d,14))==1 and s(a)*s(a+d)<0 for a in range(14))]==[0,1,13]
def breaks(v,q,I):
 a,b=I;r=F(1,2*q)
 return [(k+z)/v for k in range(floor(a*v)-1,ceil(b*v)+2)
         for z in (-r,r) if a<(k+z)/v<b]
def measure(a,b,q,I):
 cuts=sorted(set([*I,*breaks(a,q,I),*breaks(b,q,I)]));ans=F(0)
 for u,v in zip(cuts,cuts[1:]):
  t=(u+v)/2
  if all(min((w*t)%1,1-(w*t)%1)<F(1,2*q) for w in [a,b]):ans+=v-u
 return ans
def integral(d,q,I):
 a,b=I;h=F(1,q)
 cuts=sorted(set([a,b]+[(k+z)/d for k in range(floor(a*d)-1,ceil(b*d)+2)
                        for z in [0,h,1-h] if a<(k+z)/d<b]))
 def T(t):x=(d*t)%1;return max(0,h-min(x,1-x))
 return sum((v-u)*(T(v)+T(u))/2 for u,v in zip(cuts,cuts[1:]))
rng=Random(69)
for i in range(300):
 a=rng.randrange(20,160);d=rng.randrange(1,10);q=rng.randrange(2,14)
 x=F(rng.randrange(100),100);L=F(rng.randrange(1,100),100);I=(x,x+L)
 assert abs(measure(a,a+d,q,I)-integral(d,q,I))<=F(5*d,a)*L+F(2,a)
```

## Fresh cross-archive lenses

- [13-wheel collar calculation](https://github.com/eliottcassidy2000/math/commit/11fd04679fc033bc7e33b3aaeacece487f5850dc) and [six two-chain partitions of 13](https://github.com/eliottcassidy2000/math/blob/307948d7db7b85df55b7bcab4c662756f84ee45c/05-knowledge/results/lrc_mu_evaluator_emitter_boxeph_S17.out), from [numerology/13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md): the first cutoff in the pair theorem is B=13 at q=7, but the collar wheel and chain budgets have their own carriers; a useful next test is applying the exact pair credit only where actual window support survives.
- [Cross-ratio 13-adic next-digit hexagons](https://github.com/eliottcassidy2000/math/commit/d482e07920e6fc5e948768d31ca122e08e67e459): residue type matters instead of ratio size, much as the octal/13-adic sheet retains a genuine lift. No equivalence inferred.
- [Abstract shared-witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): the two marginal fast phases are not independent; freezing the literal relative phase quantifies the joint window without that assumption.
- [Translations Erdős1033/600 named book ledger](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md): total mass cannot determine how much lies on one named spoke. Pair credits require a genuine tree of independent accounting edges; the window law cannot be substituted into a different conditioning.
- Peer [quadratic ascent lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798249905354459) sharpens a scalar lower bound by retaining the actual incidence constraint. Our tree credit has the same accounting distinction. Can a window-localized tree choice adapt to the relative-phase tents without reusing one intersection twice?

No unrestricted Lonely Runner theorem follows; the full-period pair floor and positioned-window asymptotic are proved.
