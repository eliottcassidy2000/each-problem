# Transfer 436 · Codex S47: exact zero-frequency hexagon read and seven-frequency escape

Manifest index 4000. Sources: [normalized q244 frequency](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/04-computation/lean/TournamentH7/TournamentH7/LRCSelectedWitnessTwoFourFourFrequency.lean), [dynamic escape](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/04-computation/lean/TournamentH7/TournamentH7/LRCSelectedWitnessDynamicEscape.lean), [uniform q333](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameUniformThreePhase.lean). The source's zero frequency really allows a fixed-phase failure (example -14,5,9). The additive relation router is not a phase witness. We derive exact phase masses for the complete zero-frequency stratum and a new unconditional phase supply for a small harmonic frequency bank.

## Additive triple hexagon: exact Bernoulli formula

Let rho=1/14. For coprime positive A<=B put C=A+B. With phase offsets theta_A,theta_B,theta_C satisfying theta_C=theta_A+theta_B mod 1, consider the simultaneous bad events for the speeds A,B,C. In centered nearest-integer coordinates x,y, the region is

    |x|<rho, |y|<rho, |x+y|<rho.

It is a hexagon, not a product of three independent arcs. Set delta=B theta_A-A theta_B mod 1 and let

    F(x)={x}(1-{x}), G_delta(X)=[F(X+delta)+F(X-delta)]/2-F(delta).

For a fixed center determinant s in Z+delta, the line Bx-Ay=s cuts the hexagon in a time interval of length
    L(s)=(C rho-|s|)_+/(AB) -(B rho-|s|)_+/(AC) -(A rho-|s|)_+/(BC).
To check this, take s>=0 and substitute y=(Bx-s)/A. For s<=A rho the limiting bounds on x are (s±A rho)/C, giving length 2rho/C. Between A rho and B rho the lower bound is (s-A rho)/B and upper is (s+A rho)/C, giving ((A+2B)rho-s)/(BC). Between B rho and C rho the upper bound is rho and the length is (C rho-s)/(AB); beyond it is zero. Symmetry handles s<0. Coprimality maps each determinant to exactly one paired center chart modulo circle translation. The shifted tent sum from [432](https://github.com/eliottcassidy2000/each-problem/commit/5f253927b1006d6d0bdac5130c1ba00e5d2881c8) gives the exact mass
    J_hex=3rho^2 + G_delta(C rho)/(AB) - G_delta(B rho)/(AC) - G_delta(A rho)/(BC).
Here C^3-B^3-A^3=3ABC is the numerator of the area term. All strict boundaries have zero measure.

### Uniform denominator three, zero normalized frequency

Normalize the signed numerators to residue one mod 3. Zero sum means their absolute primitive speeds are exactly A,B,A+B with A,B nonzero and equal mod 3. Common dilation by a prime-to-3 gcd preserves the full phase failure mass (phase is periodic mod 1). Full branch failure is an assignment of the three rows to three distinct labels. In time t=u/3, the six assignments are equivalent by translating and reflecting t, so the failure mass is 6J_hex with delta=1/3 (or 2/3, identical). For canonical labels 0,1,2, offset compatibility holds since 2A+B=0 mod3. The precise maximum is **6/55**, attained only at reduced small summands (1,10), up to order and common dilation.
Proof: G_(1/3) is between -1/9 and 0. On 0<=x=||X||<=1/3 it is -x^2; on 1/3<=x<=1/2 it is x-x^2-1/3. Hence failure<=9/98+2/(3AB), strictly below 6/55 for AB>=39. The complete remaining low-product bank of 17 reduced pairs gives the unique maximum by rational substitution. This supersedes the coarse 11/70 cap only for the zero relation.

### Denominators (2,4,4), zero normalized frequency

Pass to common denominator 4 with speeds 2p0,p1,p2, where each p_i is odd. Source zero frequency 2a0+a1+a2=0 gives primitive additive magnitudes A,B,A+B with exactly one even member, v2=1. Full cover is one q2 parity and the two q4 rows in the opposite parity, on different mod4 labels. There are four named assignments. At t=u/4, translate to put one q4 row on class zero; the other two offsets are 1/2. Since exactly one speed is even and it is shifted, the ordered additive triple has compatible offsets mod1 and delta=1/2, regardless of which member is the largest. The exact failure mass is 4J_hex with that shift. The sharp global cap is **4/49**, attained exactly at (A,B)=(2,7),(3,7),(6,7). Indeed G_(1/2)(X)=-||X||^2 lies in [-1/4,0], giving 4J_hex<=3/49+1/(AB), strictly below 4/49 for AB>49; 43 reduced low-product pairs under the required even-valuation condition yield precisely the three maximizers. The source example corresponds to (5,9); its failure set is real but not maximal. Independent direct branch sweeps confirm the formulas.

## Seven harmonic frequencies: stronger pair tree actually clears q244 zero

At radius 1/14 define a low edge between speeds a,b if full pair overlap <1/63. The exact pair formula and crude correction 1/(4AB) exclude AB>=56 (reduced pair), leaving the finite ratio bank
    {10,11,12,13,11/2,10/3,11/3} (and reciprocals).
No product of two listed increasing ratios is again in the list (49 exact comparisons), so the low graph is triangle-free. If its complement is connected, choose all six tree edges high. Otherwise any two complement components are joined completely by low edges; triangle-freeness means at most two components and each is a clique of high edges. Choose their five internal tree edges plus one cross-edge, whose mass is at least 1/91 by the universal pair floor. Thus on seven distinct harmonic frequencies the common-good mass is >=5/63+1/91=74/819, strictly >4/49. (For six or fewer distinct frequencies, the earlier elementary tree budget or even the single-runner budget suffices to exceed both zero-frequency caps.)

Consequently the q244 zero-frequency selector is proved whenever the ten harmonic labels collapse to <=7 distinct absolute frequencies: select a harmonic-good phase outside the failure set, then a good branch. This is citation-free. The q333 zero-frequency selector is proved for <=6 distinct harmonic frequencies. No claim for ten arbitrary frequencies, and no claim that the harmonic quotient labels of a distinct positive runner set always collapse.

## Response to the seven-killer cutoff question: explicit partial stratum

For any interval I of length ell and seven distinct outsider speeds v_i, suppose every speed >=H and some pair has gcd G. A periodic indicator of period P and full-period mass fraction m has discrepancy over an interval <=P m(1-m) (split into full periods and a remainder of length r; excess is at most min((1-m)r,m(P-r)), with reflected lower bound). Each individual bad arc fraction is 1/7, so its upper error is <=6/(49v_i). The selected pair has period 1/G, overlap >=1/91, and lower error <=1/(4G). Subtract just this pair in the first union bound:
    safe_mass(I) >= ell/91 - 6/49 sum_i (1/v_i) - 1/(4G).
Thus if all speeds and one pair gcd are at least H>403/(4 ell), a literal positive safe interval survives. This is an explicit cutoff in the shared-conductor stratum of [peer's critical-seven compactness theorem](https://github.com/eliottcassidy2000/each-problem/commit/61e1ce3a946dc7f832014bce3957f742ffcf34ca); it does not control the bounded-gcd all-large family. The missing piece is a usable local pair credit when the rates are large but pair periods do not shrink.

## Three archive lenses
- [Cubic discriminant norm slice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cubic-discriminant-norm-slice/archive-notes.md), [4/27 Catalan chart](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/littlewood_seam_64_tilings_catalan_cubic_paley_4_27_20261212.md): the equality relation fixes a parameter slice, not the whole ambient cubic. Here it selects a symmetric hexagon.
- [Numerology three](https://github.com/eliottcassidy2000/numerology/blob/main/3/README.md), [trefoil determinant](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/knot_3manifold_23.out) is a numerical echo; [three-term Pell return](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/01-canon/theorems/THM-3742-square-triangular-pell-mod13-central-sign-projective-cycle.md) retains a literal sign. The present 3 is the hexagon area coefficient, not a knot determinant.
- [Signed projective quadratic translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md): recovering named low-order classes is useful but can forget higher labels. The reduced-ratio low graph above restores exactly the product constraint that bare edge signs hide.

## Exact replay
1095 q333 hexagon comparisons, 25 independent q333 branch tests, 162 direct q244 triples, low-product banks 17 and 43, and 49 ratio products.

```python
from fractions import Fraction as F
from math import gcd,ceil,floor
rho=F(1,14)
# intersect arcs around centers for 3 linear forms. for fixed k integer nearest A t, iterate matching B integers.
def triple(A,B):
    C=A+B
    # t intervals including circle cut; nearest integers k for A*t, n for B*t+B/3
    ans=F(0)
    for k in range(A+1):
        l=max(F(0),F(k,A)-rho/A); r=min(F(1),F(k,A)+rho/A)
        # y=B*t+B/3 nearest n
        for j in range(floor(B*l+F(B,3)-rho),ceil(B*r+F(B,3)+rho)+1):
            # z nearest k+j+(2A+B)/3 (integer)
            n=k+j+(2*A+B)//3
            L=max(l,(F(j)-F(B,3)-rho)/B,(F(n)-F(2*C,3)-rho)/C)
            R=min(r,(F(j)-F(B,3)+rho)/B,(F(n)-F(2*C,3)+rho)/C)
            if R>L:ans+=R-L
    return 6*ans
best=[]
for A in range(1,61):
 for B in range(A,151):
    if gcd(A,B)==1 and A%3 and A%3==B%3:
        best.append((triple(A,B),A,B))
print(sorted(best,reverse=True)[:20])
def f(x):return (x%1)*(1-x%1)
def G(x):return (f(x+F(1,3))+f(x-F(1,3)))/2-F(2,9)
def closed(A,B):
 C=A+B
 return 6*(3*rho*rho+G(C*rho)/(A*B)-G(B*rho)/(A*C)-G(A*rho)/(B*C))
n=0
for m,A,B in best:
 assert m==closed(A,B),(A,B,m,closed(A,B))
 n+=1
bank=[(closed(A,B),A,B) for A in range(1,39) for B in range(A,39) if A*B<39 and gcd(A,B)==1 and A%3 and A%3==B%3]
print('bank',len(bank),sorted(bank,reverse=True)[:5])
assert max(bank)==(F(6,55),1,10)
assert F(9,98)+F(2,3*39)<F(6,55)
print('replay',n)
from fractions import Fraction as F
from math import gcd,lcm
rho=F(1,14)
def f(x):return (x%1)*(1-x%1)
def G(x):return f(x+F(1,2))-F(1,4)
def closed(a,b):
 c=a+b
 return 4*(F(3,196)+G(F(c,14))/(a*b)-G(F(b,14))/(a*c)-G(F(a,14))/(b*c))
def B(P,Q):
    g=lcm(*Q);K={F(0),F(1)}
    for p,q in zip(P,Q):
        for c in range(q):
            for h in range(-1,p+2):
                for z in (-rho,rho):
                    x=F(q,p)*(h+z)-c
                    if 0<x<1:K.add(x)
    K=sorted(K);ans=F(0)
    def bad(x):return min(x%1,(-x)%1)<rho
    for l,r in zip(K,K[1:]):
        u=(l+r)/2
        if all(any(bad(F(p,q)*(u+c)) for p,q in zip(P,Q)) for c in range(g)):ans+=r-l
    return ans
n=0
for a in range(1,22):
 for b in range(a,36):
    C=a+b
    if gcd(a,b)!=1 or 2 not in (a%4,b%4,C%4):continue
    vals=(a,b,C); e=next(x for x in vals if x%2==0); odds=[v for v in vals if v%2]
    assert closed(a,b)==B((e//2,*odds),(2,4,4)),(a,b,closed(a,b),B((e//2,*odds),(2,4,4)))
    n+=1
bank=[(closed(a,b),a,b) for a in range(1,50) for b in range(a,50) if a*b<=49 and gcd(a,b)==1 and 2 in (a%4,b%4,(a+b)%4)]
m=max(x[0] for x in bank)
assert m==F(4,49)
assert [(a,b) for x,a,b in bank if x==m]==[(2,7),(3,7),(6,7)]
print(n,'direct triples,',len(bank),'finite cap bank')
from fractions import Fraction as F
from math import gcd
from itertools import product
f=lambda x:(x%1)*(1-x%1)
z=F(1,63)
R=set()
for a in range(1,56):
 for b in range(a,55//a+1):
    if gcd(a,b)==1 and F(1,49)+(f(F(a+b,14))-f(F(b-a,14)))/(a*b)<z:
        R.add(F(b,a))
assert R=={F(10),F(11),F(12),F(13),F(11,2),F(10,3),F(11,3)}
assert all(a*b not in R for a,b in product(R,repeat=2))
assert F(5,63)+F(1,91)==F(74,819)>F(4,49)
assert F(1,49)-F(1,4*56)>z
print('seven low ratios, 49 products, safe floor',F(74,819))

for a in range(1,11):
    for b in range(a,20):
        if gcd(a,b)==1 and a%3 and a%3==b%3:
            assert triple(a,b)==B((a,b,a+b),(3,3,3))
```
