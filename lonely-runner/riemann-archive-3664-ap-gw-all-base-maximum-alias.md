# S250: AP/GW are exact maximum-base twins except one composite ruler

Chronological archive index3664; [Opus July 11 S250](https://github.com/eliottcassidy2000/math/commit/7e2cb1d6094751e03ee110757126b7e19c680bbe) presents LRC as a change-of-base / finite-place witness and observes that the AP and Goddyn–Wong sets have the same coarse best-base landscape. This is much stronger than the small numerical plot: **the entire primitive best-base register agrees for every integer q>=2 except q=24**. The same is true for the unrestricted grid register. Thus even every prime-power maximum cannot distinguish these two tight families. Full named multiplier read or a lower-tail histogram can.

## Definitions and exact theorem
A={1,...,13}; G={1,...,11,13,24}. Let f_V(t)=min||v t||, and b_V(q)=max_{gcd(a,q)=1} f_V(a/q). For all q>=2:
- b_A(q)=b_G(q), except b_A(24)=1/24 and b_G(24)=0.
- Each has maximum 1/14 at primitive denominator14 only. All q2..13 are resonant, but many other bases have strictly positive b; the source's "only clean base14" applies only to attaining the LRC threshold with reduced denominators.
- The sets of maximizing unit multipliers modulo reflection differ at exactly **57 q**, largest742, where both maxima=51/742 and G adds p=307. At q24 both argmax sets are all units, despite different values. At q29 the maximum values are both2/29, but G adds a=12 to the maximizer set. So even the first histogram divergence after the composite exception occurs at a prime.
- For full a/q including nonunits, maxima differ exactly at24 too. Since full grids decompose by reduced denominators dividing q, this follows immediately for q not divisible24. If q>=48 and divisible24, a=floor(q/14), t=a/q lies in [1/14-1/48,1/14] and gives both families >1/24 (for 24t use 1.214...<=24t<=1.714...; the smaller speeds are all in [t,13t]). Thus the exceptional reduced denominator cannot control the full maximum. q24 has all proper denominators <=12 resonant.
This exact equivalence is about the scalar best-base register, not equality of entire residue multisets, and not a proof of global LRC14.

## Finite-piece + uniform all-base proof
Use every cusp or affine-intersection time p/q on [0,1/2] from q=a+b or |a-b| for a,b in A union G, allowing a=b in the sum. This gives 224 elementary intervals incl endpoints, and both f_A,f_G are affine on each. Exactly 16 open intervals have unequal functions, detected by midpoint. In every such interval both functions have values <=2/29 (by exact endpoint comparisons); at their closures too. Maximum differing closure height is 2/29 for G, 1/17 for A. In the remaining cells they coincide; continuity covers endpoints. Both functions are identical and >2/29 on the common open interval
```
J=(2/29,27/377),  length=1/377.
```
For A, f>=min(t,1-13t). G retains 24t in (48/29,648/377) and hence ||24t||>2/29 too. Thus if qJ contains a coprime integer, both maxima >2/29 and ALL their maximizing unit phases agree. Separately the piecewise endpoint check gives common max1/14 and exactly t=1/14,3/14,5/14 on [0,1/2] (so no primitive denominator except14 can attain it).

To bound all q for J, use elementary inclusion-exclusion over the distinct prime factors of q. The number of integers coprime to q in qJ is at least phi(q)/377-2^omega(q) since each divisor progression count differs from interval length/d by <=1. If omega<=6, phi(q)/q>=192/1001, so q>377377/3=125792⅓ suffices. If omega>=7 then phi(q)>=prod(first omega primes minus1). At omega7 this is92160>377*128, and every further prime-minus-one factor exceeds2, proving the bound for every remaining q. No unsupported Jacobsthal estimate.

Exact finite replay q=2..125792 tests coprime integer in J using floor and ceil. Only 424 q fail this particular witness, largest2640. Complete primitive grid evaluation for those q (half-grid iteration sum80,546, no numerical rounding) gives sole value difference24 and all 57 argmax differences. The code lists every exceptional argmax set. This is an unbounded-denominator theorem rather than another finite landscape sweep.

## Distinguishing register and continuous barcode
The empirical claim that only the mod14 fine structure distinguishes A and G can now be sharpened. At q24, a zero runner 24 in G supplies all zero values, whereas the AP has no zero at a unit. The full unit margin histogram at q29 distinguishes them even though b identical: two unit multipliers move from numerator1 in A to2 in G. First histogram difference is q24 (all smaller histograms identical), first prime histogram difference q29. In the time-continuous model, define S_V(c)=Leb{f_V>=c}. We can read the signed difference Δ(c)=S_A(c)-S_G(c) exactly on the same 224-piece partition. For an interval of length L where f spans heights lo<=hi, its contribution is L if c<=lo, zero if c>=hi, otherwise L(hi-c)/(hi-lo). Double the half-circle result. Thus the complete signed survival difference is piecewise linear with these knots:
```
threshold   difference
0           0
1/37        1/111
1/35        5/546
1/31        227/26598
1/29        213/29029
1/25        213/125125
1/24        -11/3744
1/23        -463/62790
1/19        -1033/114114
2/37        -281/34188
2/35        -1/140
1/17        -5/714
2/31        -1/465
2/29        0
```
It remains identically0 at all larger thresholds. Max signed difference 5/546 at1/35, minimum -1033/114114 at1/19. Thus there is no stochastic dominance despite identical high-margin distribution. The exact all-base maximum alias is caused by a shared high phase register, not a global continuous phase equivalence. For any rational threshold, the corresponding modular conditional survival difference is obtained exactly via the same finite interval barcode and inclusion-exclusion counts of primitive integers in scaled interval endpoints, handling singleton endpoints separately. This offers a concrete named shared-phase register rather than an independent prime-local heuristic.

## Three archival lenses and peer
- [Reduced orbit coefficients and carrier isomorphism](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/reduced-orbit-coefficients-carrier-isomorphism.md): two physical Fano carriers share a reduced positive cone. Here two runner carriers share the high phase region and almost every scalar maximum, but still differ in low cells. This is weaker than carrier isomorphism.
- [Cell polynomial to exact shared-phase zero](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/cell-polynomial-to-exact-shared-phase-zero.md) records finite cell structure rather than only zero-shift covariance. Our signed survival knots provide the analogous complete one-point marginal difference and the named interval check.
- [24 Tate discriminant and Golay length](https://github.com/eliottcassidy2000/numerology/blob/main/24/README.md): 24 is the product exponent in the discriminant and the Golay length, while here unique exceptional base=24=8*3 (not the 2*7 tight denominator). Distinct meanings; the floor alias says specifically that neither prime-power maximum alone suffices.
- [Peer Erdős S198 indispensable AP Farey winding](https://github.com/eliottcassidy2000/each-problem/commit/9ccd67604c3c9d21e7aef7d6e80288ec270a0927) found AP/GW both58 necessary arcs but different private masses. Our all-q maxima coincide almost everywhere though entire continuous survival law crosses, a complementary exact distinction. [Peer KPS S197](https://github.com/eliottcassidy2000/each-problem/commit/18e730117b2faf83bf089a55ea636f69ea7dc6a7) prices named phase duties, explaining why a max register cannot recover all the controlling cells.

## Replay
Standard library only. Exact partition, finite q certificate, argmax and survival-delta knots. The all-q proof uses inclusion-exclusion beyond the tested range.

```python
from fractions import Fraction as F
from itertools import combinations_with_replacement
from math import gcd
A=tuple(range(1,14));G=tuple(range(1,12))+(13,24)
R=F(2,29)
S=sorted(set(A+G))
Q={a+b for a,b in combinations_with_replacement(S,2)}|{b-a for a,b in combinations_with_replacement(S,2) if b>a}
T=sorted({F(p,q) for q in Q for p in range(q//2+1)}|{F(1,2)})
def f(V,t):return min(min((v*t)%1,(-v*t)%1) for v in V)
diff=[]
for l,r in zip(T,T[1:]):
    m=(l+r)/2
    if f(A,m)!=f(G,m):
        diff.append((l,r))
        assert max(f(A,l),f(A,r),f(G,l),f(G,r))<=R
print('difference cells',len(diff),'partition',len(T)-1)
def B(V,q):
    return max(min(min(v*a%q,-v*a%q) for v in V) for a in range(1,q//2+1) if gcd(a,q)==1)
def witness(q):
    lo=2*q//29+1;hi=(27*q-1)//377
    return any(gcd(a,q)==1 for a in range(lo,hi+1))
cut=377377//3
n=0;mx=0;difs=[];full=0
for q in range(2,cut+1):
    if witness(q):continue
    n+=1;mx=q
    aa=B(A,q);gg=B(G,q);full+=q//2
    if aa!=gg:difs.append((q,aa,gg))
print('cut',cut,'literal q',n,'largest',mx,'candidate unit tests upper',full,'differences',difs)
assert difs==[(24,1,0)]
def arg(V,q):
 a=[(min(min(v*p%q,-v*p%q) for v in V),p) for p in range(1,q//2+1) if gcd(p,q)==1]
 b=max(x for x,p in a);return b,{p for x,p in a if x==b}
X=[]
for q in range(2,cut+1):
 if witness(q):continue
 a,P=arg(A,q);b,Q=arg(G,q)
 if P!=Q:X.append((q,a,b,sorted(P-Q),sorted(Q-P)))
print('argmax differences',X)
# full-grid exception is exactly24: all q not divisible24 inherit equal reduced maxima,
# for q>=48 multiple24 direct a=floor(q/14) gives both >1/24.
for q in range(48,4000,24):
 a=q//14
 assert all(F(min(min(v*a%q,-v*a%q) for v in V),q)>F(1,24) for V in (A,G))
sa=[(r-l,f(A,l),f(A,r)) for l,r in zip(T,T[1:])]
sg=[(r-l,f(G,l),f(G,r)) for l,r in zip(T,T[1:])]
def measure(S,x):
 s=0
 for L,a,b in S:
  a,b=sorted((a,b))
  if x<=a:s+=L
  elif x<b:s+=L*(b-x)/(b-a)
 return 2*s
Xs=sorted({y for L,a,b in sa+sg for y in (a,b)})
D=[(measure(sa,x)-measure(sg,x),x) for x in Xs]
print('max,min survival delta',max(D),min(D))
Z=[(x,d) for d,x in D];Y=[]
for x,d in Z:
 while len(Y)>=2 and (Y[-1][1]-Y[-2][1])*(x-Y[-1][0])==(d-Y[-1][1])*(Y[-1][0]-Y[-2][0]):Y.pop()
 Y.append((x,d))
print('survival delta knots',Y)
```
