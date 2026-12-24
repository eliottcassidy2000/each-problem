# Two-hole AP13 / two genuine outsiders: sharp DC minimum 7/89, at every scale

Rotation 3694, [Klein S267 source](https://github.com/eliottcassidy2000/math/commit/a1fc17dba48f2756c72c9c087e685a6dfe22e5ac) (first covering Ostrowski rung, observed 14/183). The global DC floor remains open; the implication from that floor to LRC14 is valid, but equivalence in the source is not established. Extend the previous [one-hole result](https://github.com/eliottcassidy2000/each-problem/commit/bce8ee8b6a5be379411b613d72b84f4cbd3882ad) to a genuinely different structure.

**Theorem.** Let B_{x,y}={1,...,13} minus {x,y}, 1<=x<y<=13, and let V=g B_{x,y} union {s,t}, thirteen distinct positive integer speeds, gcd1, DC (each integer 2..14 divides a speed). If NEITHER outsider equals gx or gy, then

    M(V) >= 7/89 > 1/13 > 14/183.

Equality occurs exactly at g=1, holes {10,12}, and outsiders {20,84} or {30,84}. For all g>=2 with two genuine outsiders, in fact M>7/89. If an outsider completes one of the holes, use the previous one-hole theorem: M>=14/183, equality uniquely at deep well. Thus the entire 11-of-13 scaled core family (up to actual hole completion) is now dispatched at the proposed global floor, with the two-genuine-outsider stratum separated by a strict quantitative margin. No reduction of arbitrary DC to this stratum is assumed.

## 1. Domain compiler for unscaled outsiders

Set rho=7/89, d=2rho. Compute strict core-safe components C_{x,y}={u:f_B(u)>rho} by sorting all rational endpoints (k±rho)/v. Every one of the 78 core shapes has nonempty C. Let L be largest component length. For one tail w, periodic danger mass on any interval I satisfies

    |I intersect danger_w| <= d |I|+d(1-d)/w,

because the primitive of centered period-one danger indicator has oscillation d(1-d). Covering the largest open core component by s<t therefore requires s<=floor(2d(1-d)/((1-2d)L)). After subtracting s's danger arcs, residual R must be covered by tail t; if R nonempty then t<=floor(d/L_R) for L_R largest residual component. Every one-tail residual tested is nonempty. In g=1 genuine outsiders s,t>=14. This bounds all possible nonstrict cases, NOT just some chosen ambient height.

The smallest L is 38/8099 at holes (6,10); global max first cap82, global max second cap145. 1482 first-tail residual tests and 4644 final-tail tests. The resulting 29 charts at M<=7/89 are listed below; all but the two named equality rows fail DC. Exact maximin evaluated on all pair sums and individual half-landings (integer arithmetic / Fraction).

Holes | outsiders (max margin)
---|---
6,10 | (20,69):3/40
6,13 | (17,19),(19,23),(19,29),(19,40),(19,46),(19,69),(32,69):1/13; (19,92):8/103
10,12 | (20,24),(20,36):2/27; (20,48):4/53; (20,60):1/13; (20,72):6/77; **(20,84),(30,84):7/89 (both DC)**
10,13 | (20,23),(20,36):1/13
12,13 | (24,25),(24,38),(25,36),(25,48),(25,60):1/13; (24,50),(36,50):4/51; (24,63):5/64; (24,88),(25,84):7/89; (25,72):6/77

The lower threshold rho=1/13 independently gives 3013 final tests and 19 nonstrict charts, all non-DC. Raising to rho=2/25 yields 6836 candidates in the nonempty residual branches, including exactly three DC hits (8,12,16,84) at 2/25 and the two 7/89 rows. At 2/25 one first-tail residual (12,13,24) becomes empty, so that larger-threshold search by itself is not exhaustive over every outsider. It is reported only as a sensitivity check. The 7/89 theorem uses the all-nonempty residual test.

## 2. Dyadic seam collapses to single-tail coverage, before pairing

For g=2 and two odd outsiders, every core-safe u has two lifts t_j=(u+j)/2. An odd outsider kills at most one of them (closed danger width 2rho<1/2), and kills one iff ||wu||<=2rho. If both lifts were killed on the whole C, EACH outsider separately satisfies ||wu||<=2rho throughout C. Connectedness of the largest component gives w<=floor(4rho/L), max67.

The exact single-odd-tail doubled-danger containment census: 1021 candidates across 78 cores; 72 cores have ZERO eligible odd tails; six cores have exactly ONE: holes (1,13),(3,13),(5,13),(7,13),(9,13),(11,13) require w=1,3,5,7,9,11 respectively. Two distinct odds cannot both meet that condition. Thus all 8155 raw candidate odd pairs are excluded without running any pair test. This is stronger than merely checking their union. At rho=1/13 independent full pair replay tested 6909 pairs with no survivors; the doubled-danger screen produces the same 72/6 distribution at both thresholds.

## 3. Every scale g>=3 and the one-divisible case

For two detuned outsiders (neither divisible by g), reduced phase orders ell_s=g/gcd(g,s), ell_t=g/gcd(g,t) are >=2 and lcm(ell_s,ell_t)=g by primitivity. Over the g lifts of a single u in C, closed danger fraction <=(floor(2rho ell)+1)/ell, which at rho=7/89 is <=1/2 for ell=2 and <=1/3 for ell>=3. For ell=3..5 inspect directly; for ell>=6 use 14/89+1/ell<=1/3. At g>=3 at least one ell>=3, joint forbidden fraction <=5/6. Some lift is strictly safe.

If one outsider is g b, genuine outsider implies b>=14 (b neither in B nor x,y). The 1482 first-tail residual checks include every b that could cover C, because the one-tail cap d/L is no greater than the two-tail first cap. All residuals nonempty; choose u strictly safe for B and b. The remaining outsider has order g by primitivity and cannot kill every lift (closed width <1/2). This also handles the g=2 one-divisible case. Both divisible impossible for g>=2. If one outsider fills a hole, earlier one-hole result applies instead. This completes every primitive scale.

## 4. Reproducible exact finite certificate

The same safe-component solver runs at different rational thresholds; the theorem assertions below use only 7/89. Main replay is pure Python, Fraction; no height sampling.

```python
from fractions import Fraction as F
from math import floor
from itertools import combinations
from collections import Counter
rho=F(7,89);d=2*rho
def f(B,t):return min(min(v*t%1,-v*t%1) for v in B)
def comps(B):
    E=sorted({F(0),F(1)}|{(F(k)+s*rho)/v
        for v in B for k in range(v+1)
        for s in [-1,1] if 0<(F(k)+s*rho)/v<1})
    return [(a,b) for a,b in zip(E,E[1:]) if f(B,(a+b)/2)>rho]
def sub(C,v):
    out=[]
    for a,b in C:
        for j in range(max(0,floor(v*a)-1),min(v,floor(v*b)+1)+1):
            x=max(a,(F(j)+rho)/v);y=min(b,(F(j+1)-rho)/v)
            if x<y:out.append((x,y))
    return out
def peak(V):
    E={F(k,q) for a,b in combinations(V,2)
       for q in [a+b] for k in range(q)}
    E|={F(k,2*v) for v in V for k in range(2*v)}
    return max(f(V,t) for t in E)
def dc(V):return all(any(v%q==0 for v in V) for q in range(2,15))
n1=n2=n3=0;hits=[];hist=Counter();dyadic=[]
for x,y in combinations(range(1,14),2):
    B=[v for v in range(1,14) if v not in (x,y)]
    C=comps(B);assert C
    L=max(b-a for a,b in C)
    cap1=floor(2*d*(1-d)/((1-2*d)*L))
    for s in range(14,cap1+1):
        n1+=1
        R=sub(C,s);assert R
        cap2=floor(d/max(b-a for a,b in R))
        for t in range(s+1,cap2+1):
            n2+=1
            if not sub(R,t):
                V=B+[s,t];hits.append((x,y,s,t,peak(V),dc(V)))
    good=[]
    for w in range(1,floor(4*rho/L)+1,2):
        n3+=1
        if all(any(F(j)-2*rho<=w*a and w*b<=F(j)+2*rho
                   for j in range(max(0,floor(w*a)-1),floor(w*b)+2))
                   for a,b in C):
            good.append(w)
    hist[len(good)]+=1
    if good:dyadic.append((x,y,good))
assert (n1,n2,n3)==(1482,4644,1021)
assert len(hits)==29 and [h for h in hits if h[-1]]==[
  (10,12,20,84,F(7,89),True),(10,12,30,84,F(7,89),True)]
assert hist==Counter({0:72,1:6})
assert dyadic==[(x,13,[x]) for x in range(1,12,2)]
```

## 5. Source dictionary and peer link

- [Finite cutoffs by primitive strata](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/finite-cutoffs-by-primitive-strata/README.md): retain exact surviving denominator coordinate; the one-divisible tail is a separate stratum, not a perturbation of two-detuned. The connected component price makes the formerly unbounded search finite.
- [Normal fan to actual singleton repair](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s186-normal-fan-to-actual-singleton-repair.md): exact named deleted-core components, rather than averaged density. The dyadic lift doubles the one-tail radius, and each outsider must individually meet the FULL same component bank before any paired check.
- [Eisenstein clock prime / A5 Hecke Hilbert basis](https://github.com/eliottcassidy2000/numerology/blob/main/13/eisenstein-clock-prime-and-a5-hecke-hilbert-basis.md): S267's 183=14^2-14+1 is an Eisenstein norm just as 13=4^2-4+1. The first-covering denominator here is 89=84+5, reflecting an actual binding slope 5 rather than a second cyclotomic norm. A numerical echo, not an identification of the Hecke or height constructions.
- Peer Cauchy Opus S19b's unique triangle partition yet long-cycle failure suggests identifying which physical lift must be covered before pooling. The dyadic doubled-danger test is exactly such a named precondition, and the all-seams assumption is not replaced by a pair count.

The next natural target is three missing core speeds with three outsiders (or arbitrary cores). No unrestricted DC floor or global LRC equivalence claimed.
