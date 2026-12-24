# S248: the complete two-hole Farey ladder, including the sharp DC deep well

Chronological index3662; [Opus July 11 S248](https://github.com/eliottcassidy2000/math/commit/6e8af721c29845863ec5408338d359654fd11b6a) conjectures corrected global gap (1/14,3/41); finite samples are not a proof, and the claim that residue-preserving shifts are tight is false (e.g. {1,...,12,27}, 27≡13 mod14, M=1/13). Our [S247 one-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/e096e9834fbd64081effdb21a07fcb73908c967e) proves exact one-hole rigidity. Here it extends to **all two-hole cores, arbitrary two tail speeds and arbitrary common scale**, as well as the DC floor at the deeper 14/183 threshold that Klein identified in the archived neighboring response.

## Theorem
Let C be any 11-element subset of {1,...,13}, g a positive integer, and x<y positive distinct speeds not in gC, gcd(g,x,y)=1. Write V=gC union {x,y}. All statements below are all-height.
1. M(V)<2/27 iff g=1 and V is AP, GW, or V36 (from S247), with M=1/14,1/14,3/41 respectively. Thus the corrected strict window (1/14,3/41) is empty in the entire two-replacement class, and the equality locus is exactly AP/GW.
2. More strongly, if g>=2 then M(V)>=14/183. For g=1 there are exactly 22 distinct sets with M<14/183, enumerated below. Every one misses a multiple of14. Thus **DC implies M>=14/183 in this class**, sharp at {1,...,12,182}, where t=14/183 gives M=14/183 (full cusp evaluation confirms exactness). This also corrects the archive's proposed 1/12 and 1/13 unrestricted DC floors: this witness is already in one-hole. The proof does not imply the same floor beyond this two-hole class.

## Exact finite reduction at an arbitrary target rho
Let d=2rho, and I(C) be the whole closed rho-safe set on the unit circle represented in [0,1]. Choose one longest interval of length L>0. On any interval of length L, a speed x's open danger arcs have total measure at most dL+d(1-d)/x: split xL into integer part n and remainder r; periodic part contributes nd, residue at most min(r,d), so excess min(r,d)-dr<=d(1-d). With two outsiders x<=y, their combined bad measure is at most 2dL+2d(1-d)/x. Therefore if x>2d(1-d)/((1-2d)L) (for d<1/2), the two tails cannot blanket this interval. Set B=floor of that threshold. For each x<=B not already in C, compute exact intersection J of I(C) with x-safe intervals. If J contains a component length K>0, then y>d/K automatically clears (its connected danger intervals have length d/y). Check only y>x through floor(d/K), excluding C. Every closed boundary retained; the exact interval intersection for y on [l,r] is the integer test ceil(yl-1+rho)<=floor(yr-rho). This proves an all-height result from finite interval calculations, not a size-restricted random census.

At rho=2/27: 78 cores, max B62, max B2=80, all 1187 augmented cores had strictly positive interval length (min longest 1/540), 3463 explicit pair tests. Exactly AP/GW/V36 fell below target.
At rho=14/183: max B72, max B2=336, all 1407 augmented cores positive (min longest 1/2196), 8711 explicit pair tests.

Define A={1,...,13}, B0={1,...,12}, C0={1,...,11,13}. The complete 22 below 14/183:
- M=1/14: A and C0+24.
- M=3/41: C0+36.
- M=2/27: B0+26; {1,...,9,11,12,13,20}; {1,...,9,11,13,20,24}; same last set with 36 replacing24.
- M=3/40: B0+39; {1,2,3,4,5,7,8,9,10,11,12,13,69}; {1,2,3,4,5,7,8,9,11,12,13,20,69}.
- M=4/53: B0+52; C0+48; {1,...,9,11,13,20,48}.
- M=j/(13j+1) for j=5,...,13: B0+13j (nine sets).
All are non-DC (no multiple14); exact cusp-pair evaluation proves each displayed value. The final ladder j=14 gives B0+182 with M=14/183 and actual DC. For that set verify t=14/183 and exact finite evaluation, not extrapolation.

## Scale elimination
This extends the all-height certificate to every g>=2, using the S244 named fiber law at either target. The gcd of any 11-element C subset is1 (too many entries to share an integer divisor >=2), so primitive really is gcd(g,x,y)=1.

If one outsider is divisible by g, include x/g (or y/g) in the quotient core. All such 12-speed cores have strictly positive safe interval at the desired threshold: checked up to B above, and beyond B the single-overlap length bound d/L<=B+1 ensures positive intersection. The other outsider must be coprime to g; it can blanket at most ceil(dg)<g sites on an optimal quotient fiber, so closed clearance follows.

If neither is divisible by g, reduced moduli m_x=g/gcd(g,x), m_y=g/gcd(g,y) are >=2, and each forbids a fraction at most ceil(d m_i)/m_i of the g sites. For either target d<=28/183, this is <=1/3 whenever m_i>=3 (check 3,4,5 directly, use d+1/m<1/3 for m>=6), and exactly 1/2 for m_i=2. Thus the union misses a site unless both m_i=2; by primitivity that can happen only at g=2.

At g=2 both outsiders odd. The two lifts of quotient z are z/2 and (z+1)/2; an odd tail w is safe at BOTH iff ||wz||>=d, from min of two antipodal distances =||wz||/2. If the larger odd outsider w>2d/L, an entire quotient-safe interval of length L cannot sit inside a single w bad interval of length2d/w, hence some quotient z has both lifts good for that outsider; the other can kill at most one. For smaller odd tails both bounded by floor(2d/L), check directly. At rho=2/27 this cutoff max52, 5173 pair tests, zero failures. At rho=14/183 max59, 6530 tests, zero failures. This argument retains primitive scale and actual reduced moduli, unlike a pure coprime-count estimate.

## Archive and peer lenses
- [Path stabilizers and the integral golden mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-orbit-stabilizer-path-budget-and-golden-mark.md) separates free action from aggregate order; our g-lift actuation similarly keeps the actual reduced orbit size of each outsider.
- [S145 Haar boundary variation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s145-haar-boundary-variation-dictionary.md) retains reflected binding coordinates; exact cyclic arc excess d(1-d)/w is a concrete boundary correction to the mean bad mass.
- [183](https://github.com/eliottcassidy2000/numerology/blob/main/183/README.md) records 183=Phi6(14)=14²−14+1 as the archived deep-well denominator and separately the Dujella density numerator. We reach it via literal runner safety, not the Dujella density.
- [Peer Euclid S23 half-harmonic obstruction barcode](https://github.com/eliottcassidy2000/each-problem/commit/7931206d0fa3eca8d51d50c73a1560d72fe53c4b) studies two odd outsider scales by exact obstacle width. The g=2 step retains the actual doubled phase but handles these fixed 11-speed cores by explicit finite width cutoffs instead of universal harmonic citations. [Peer Euclid S24](https://github.com/eliottcassidy2000/each-problem/commit/d91ebcbc1c61e874e0671391097e58e13791fb7e) likewise finds that exact disjoint window cost cannot be replaced by marginal masses; our sufficient union estimate is used only to cut heights, with exact joint tests below.

## Replay
The standard-library code defaults to rho=2/27; change the rho assignment to F(14,183) to reproduce the stronger classification. Both thresholds tested exactly. No global LRC or global DC floor asserted.

```python
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from math import gcd
rho=F(2,27);d=2*rho
def add_speed(I,v,c):
    J=[((k+c)/v,(k+1-c)/v) for k in range(v)]
    A=[];i=j=0
    while i<len(I) and j<len(J):
        l=max(I[i][0],J[j][0]);r=min(I[i][1],J[j][1])
        if l<=r:A.append((l,r))
        if I[i][1]<J[j][1]:i+=1
        else:j+=1
    return A
def good(V,c):
    I=[(F(0),F(1))]
    for v in V:I=add_speed(I,v,c)
    return I
def live(I,w,c):
    return any((w*l-1+c).__ceil__()<=(w*r-c).__floor__() for l,r in I)
def maxM(V):
    return max(F(min(min(v*p%q,-v*p%q) for v in V),q)
       for q in {a+b for a,b in combinations_with_replacement(V,2)}
       for p in range(1,q//2+1))
bad={};N=nc=0;maxB=maxB2=0;minL=F(1);worst=[]
for holes in combinations(range(1,14),2):
    C=[v for v in range(1,14) if v not in holes];I=good(C,rho);L=max(r-l for l,r in I)
    B=(2*d*(1-d)/((1-2*d)*L)).__floor__();maxB=max(maxB,B)
    for x in range(1,B+1):
        if x in C:continue
        J=add_speed(I,x,rho);nc+=1
        if not J or max(r-l for l,r in J)==0:
            print('zero interval',holes,x);raise SystemExit
        LL=max(r-l for l,r in J);minL=min(minL,LL)
        B2=(d/LL).__floor__();maxB2=max(maxB2,B2)
        for y in range(x+1,B2+1):
            if y in C:continue
            N+=1
            if not live(J,y,rho):
                V=tuple(sorted(C+[x,y]))
                if V not in bad:bad[V]=maxM(V)
    print(holes,B,len(bad),flush=True)
print('maxB maxB2 minL',maxB,maxB2,minL,'augmented',nc,'literal',N)
print('bad',sorted(bad.items(),key=lambda a:(a[1],a[0])))
N2=0;maxB3=0;bad2={}
for holes in combinations(range(1,14),2):
    C=[v for v in range(1,14) if v not in holes]
    L=max(r-l for l,r in good(C,rho))
    B3=(2*d/L).__floor__();maxB3=max(maxB3,B3)
    S=[2*v for v in C];I=good(S,rho)
    for x in range(1,B3+1,2):
        J=add_speed(I,x,rho)
        for y in range(x+2,B3+1,2):
            N2+=1
            if not live(J,y,rho):
                V=tuple(sorted(S+[x,y]))
                bad2[V]=maxM(V)
print('g2 cutoff',maxB3,'literal',N2,'bad',bad2)
```
