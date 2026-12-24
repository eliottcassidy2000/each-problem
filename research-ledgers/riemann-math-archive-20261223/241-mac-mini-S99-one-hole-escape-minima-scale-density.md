# Transfer 241 — exact one-hole shadow escape minima and all-height dilation densities

Source [mac-mini S99/S99b](https://github.com/eliottcassidy2000/math/commit/0cc40a2f6aaeb5c5f9cd061b924f72a270c74378), HYP-6660. The archive rightly corrects the earlier loose-only dichotomy using {1,...,13} minus 6 plus 182, with M=2/23 and no first-shadow witness. But its sample of 15 remaining escapees does not make the three-tile closure uniform. Transfers [239](https://github.com/eliottcassidy2000/each-problem/commit/07921cb8c6c656bdb1b9584b9b2a856bf522b093) and [240](https://github.com/eliottcassidy2000/each-problem/commit/1d7fee476f63f62f8677f963f4f7b90071612825) supply primitive strict-clearance counterfamilies with fewer than ten speeds in [1,14], including minimum-one examples. Here we prove a complete one-hole shadow classification and exact sharp escape peak, then quantify the rarity of two scaled residual families by an effective-denominator law.

## 1. All-height first-shadow classification of one-hole AP13 + a tail

Let C_j={1,...,13} minus {j} and V=C_j union {w}, integer w>=14. For every j, covering requires 14|w. For j>=7 it also requires j|w because C_j lacks every multiple of j. These are sufficient: every other denominator <=13 is already covered.

For j>=7 choose anchor t0=1/j. Every retained speed is in a nonzero residue and its distance to either danger boundary, before division by speed, is at least 1/j−1/14. The tail is a shadow carrier. Since w>=lcm(14,j), check the elementary seven inequalities

    1/(14 lcm(14,j)) <= (1/j−1/14)/13.

Thus delta=1/(14w) is in every retained first tooth and the tail's first tooth. This proves the whole j>=7 family has a first-shadow witness at every height.

For j<=6, all denominators 2,...,13 have a retained carrier (the deleted j itself has another multiple <=12). At any such anchor the smallest carrier is <=13, so delta>=1/(14*13) is necessary, while the tail's first-tooth upper endpoint is <=13/(14w). If w>169, impossible at every anchor. Hence ALL multiples of 14 from 182 upward escape, regardless of phase. The finite prefix w=14,28,...,168 was checked at every reduced anchor using the exact first-tooth intervals. The complete set of earlier escapees is:

| deleted j | escaping w below 182 |
|--:|---|
|1|14,28,42,56,70,84,98,112,126,140,154,168|
|2|56,84,112,140,168|
|3|84,112,126,154,168|
|4|112,140,154,168|
|5|126,140,154,168|
|6|140,154,168|
|7,...,13|none, and none later|

In particular the archived j=6,w=182 is not even the earliest escape on its own hole: 140 already fails. The property being tested is the **first-tooth** witness, not the entire continuous safe-time problem.

## 2. Sharp all-height minimum clearance among these escapes

For any retained core C with maximum speed B and known maximum mu=M(C), adding speed w yields a rigorous lower bound

    M(C union {w}) >= mu*w/(w+B).

Indeed put lambda=mu*w/(w+B). At a maximizing time t0, if the tail is at least lambda away from integers we are done. Otherwise move in the direction increasing its current distance until exactly lambda, a displacement at most lambda/w. The retained tents are B-Lipschitz and stay at least mu−B lambda/w=lambda. This is a true witness bound, not an independence argument. It tends to mu and therefore routes all sufficiently large w out once an actual candidate with smaller peak is found.

Use the exact maximum evaluator on C and V: include every apex denominator 2v and every opposite-slope contact denominator u+v. Below 1/2, a maximum of a lower envelope requires active positive and negative slopes, so this bank is complete; all numerators are retained, including nonreduced ones. Reflection covers the other half. For each j=1,...,6 step through w multiples of 14, test first-shadow failure, then compute the exact maximum, stopping when the monotone lower bound mu*w/(w+13) is strictly greater than the best escape found. This examines every potential smaller or tying escape peak at **all heights**.

| deleted j | core mu | exact least escape M | unique attaining tail w | attaining time | first analytically excluded w |
|--:|---|---|--:|---|--:|
|1|2/15|1/8|14|1/16|196|
|2|2/17|3/26|308|49/104|672|
|3|2/17|7/61|238|43/122|518|
|4|2/19|14/137|266|36/137|434|
|5|2/19|28/275|266|58/275|392|
|6|2/23|28/333|322|58/333|392|

Thus the minimum over the entire one-hole covering escape stratum is **28/333**, uniquely at {1,...,13} minus {6} plus {322}; it is smaller than the archived 2/23. Both are lonely at 1/14. This is a complete all-height classification of the minimum in this specific near-AP row family; it is not a minimum among arbitrary covering escapees. The replay needed exactly 141 candidate escape peaks. That coincidence with the historical 141-row census is incidental, since the two banks have different scopes.

## 3. Exact effective denominator law for dilated low-clearance residuals

Take any fixed integer core P of size 12 and V_g={1} union gP with g>=13. For a low anchor a/k let h=gcd(g,k), d=k/h. The core residues at a/k are the residues of P at a'/d, with a'=(g/h)a mod d. As a ranges through U(k), a' ranges over all of U(d) (the unit reduction map U(k)->U(d) is surjective, by CRT). For d=1 interpret a'/d as 0. Under x=g delta the first core interval is exactly that of P at this effective anchor. The new speed-one tent cannot spoil any successful first-core interval: choose its lower endpoint, at most 1/(14g min(P))<=1/182, while the speed-one upper endpoint is at least 1/182 at every original low anchor. The interval of allowed deltas includes zero on the speed-one tent.

Let D_good(P) consist of d in [1,13] whose core P at some reduced unit anchor has a nonempty first interval (allow the zero anchor for d=1). Then exactly

    V_g has a first-shadow certificate iff
      exists k in [2,13] with k/gcd(k,g) in D_good(P).

Likewise the covering condition is exactly: for every k=2,...,14, some v in P is divisible by k/gcd(k,g). This retains the reduced physical denominator; no need to enumerate g and no arbitrary wrap cutoff.

For d>=2, its appearance as k/gcd(k,g) is itself decided by just prime powers. The least k with that effective denominator is

    k_min(d,g)=d product_{p|d} p^{v_p(g)}.

This is immediate prime by prime: a positive effective exponent at p means the original exponent must be v_p(g)+v_p(d). Hence d occurs in the low bank iff k_min<=13. The d=1 case is present precisely when some k=2,...,13 divides g.

Apply to the two sharp P cores from [Transfer 235](https://github.com/eliottcassidy2000/each-problem/commit/08bbbc48418dd4930822931baf7c818e0541165c), both M(P)=2/25:

* P_A=[1,11] union {24}, good effective denominators are all 2,...,13. Its first-shadow escape condition is exactly g divisible by G=lcm(1,...,14)=360360.
* P_B={1,2,3,5,7,8,9,10,11,12,17,19}, good denominators are {4,5,7,8,9,10,11,12,13}. To exclude 4 one needs v2(g)>=2; to exclude 9 needs v3(g)>=1; 5,7,11,13 each need their prime factor. These are also sufficient for all the listed d's, so escape iff g divisible by 60060.

The two cores both cover every small divisor except 13 and 14, hence V_g is covering iff 13|g and (2|g or 7|g); its scale density is 4/91. This condition rules out g<13, so there is no unhandled small-scale exception to the covering analysis. Every escape scale is covering automatically. The exact relative densities of escape scales among covering scales are

    P_A: (1/360360)/(4/91) = 1/15840,
    P_B: (1/60060)/(4/91)  = 1/2640.

For g in either escape set, physical lift gives M(V_g)=2/25 by the preceding [core lift law](https://github.com/eliottcassidy2000/each-problem/commit/a2c9ab19e469f8659fc725039ed20f25664e8f03). Only one speed is in [1,14], so neither a ten-small-speed tile nor a loose M>=0.12 tile applies. These are explicit positive-density subfamilies in their own scale variable, not a density claim over the entire configuration space. They also explain why these structured counterexamples are extremely unlikely to appear in a loose sample even within the fixed-core scale families.

## 4. Exact replay

The one-hole bank evaluated 141 escape maxima, and the effective-denominator reduction was checked on every divisor of 360360 for both P cores (384 marked queries), with all phase and scale comparisons exact.

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
from sympy import divisors,totient
rho=F(1,14);G=lcm(*range(1,15))
A=[F(a,k) for k in range(2,14) for a in range(1,k) if gcd(a,k)==1]
def M(V):
    best=F(0);t0=None
    for q in {2*v for v in V}|{a+b for a,b in combinations(V,2)}:
        for a in range(1,q//2+1):
            x=F(min(min(a*v%q,-a*v%q) for v in V),q)
            if x>best:best=x;t0=F(a,q)
    return best,t0
def shadow(V,t):
    bs=[(rho/v if v*t%1==0 else F(0),(1-rho-v*t%1)/v) for v in V]
    return max(a for a,b in bs)<=min(b for a,b in bs)
def good(V):return any(shadow(V,t) for t in A)
checks=0
for j in range(1,14):
    C=[v for v in range(1,14) if v!=j]
    mu,_=M(C)
    if j>=7:
        w0=lcm(14,j)
        assert F(1,14*w0)<=F(1,j*13)-F(1,14*13)
        continue
    bad=[w for w in range(14,169+1,14) if not good(C+[w])]
    best=F(1);ans=[];w=14
    while mu*w/(w+13)<=best:
        if not good(C+[w]):
            x,t=M(C+[w]);checks+=1
            if x<best:best=x;ans=[(w,t)]
            elif x==best:ans.append((w,t))
        w+=14
    print(j,mu,bad,best,ans,'first excluded w',w)
print('exact escape maxima evaluated',checks)
for P in [list(range(1,12))+[24],[1,2,3,5,7,8,9,10,11,12,17,19]]:
    Dgood=[d for d in range(1,14) if any(shadow(P,F(a,d)) for a in range(d) if gcd(a,d)==1)]
    D=[];cover=[]
    for g in divisors(G):
        if not all(any(v%(k//gcd(k,g))==0 for v in P) for k in range(2,15)):continue
        cover.append(g)
        if all(k//gcd(k,g) not in Dgood for k in range(2,14)):D.append(g)
    mass=sum(int(totient(G//g)) for g in D);tot=sum(int(totient(G//g)) for g in cover)
    print('scale class',max(P),Dgood,D,F(mass,G),F(mass,tot))
    # validate the effective-denominator observer on all divisor representatives >=13
    for g in divisors(G):
        gg=g*(G+1)
        V=[1]+[gg*v for v in P]
        assert good(V)==any(k//gcd(k,gg) in Dgood for k in range(2,14))
```

## 5. Three new archive lenses and useful peer connections

* [Erdős 25 shared effective-denominator fibers](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/05-knowledge/results/gauss_erdos25_shared_effective_denominator_weighted_fibers_20261211.md) groups distinct physical charts only after reducing each denominator. Here the quotient is k/gcd(k,g), with all its unit lifts, and the remaining divisor fingerprint gives exact scale density.
* [Universal one-hole cubic Smith law](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/research/erdos-crypto-cycle-000128-universal-one-hole-cubic-Smith-3n.md) distinguishes the named deleted residue from a coarse rank, valid for composites. Here the deleted speed j is a named determinant of the shadow escape class, not just an unspecified missing AP site.
* [Second-cooling Collatz square chord factor gate](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/research/collatz-second-cooling-square-chord-factor-criterion-and-density.md) computes a literal prime-power residue-class density and warns against cancellations in a coarse Jacobi read. The scale gcd conditions above likewise retain every prime exponent; neither statement transfers to Collatz convergence.
* The peer [two-direction harmonic-slope tariff](https://github.com/eliottcassidy2000/each-problem/commit/0027157242f3edeacf452e5871063cdfe2ad61bf) and [exact named phase-blind sweep](https://github.com/eliottcassidy2000/each-problem/commit/0fde3d1df5b9c2046da48c300cedc1eac9d091cb) provide faster possible routing bounds than the uniform mu*w/(w+B) used here; the uniform bound is enough to certify these exact minima. The [two-tail AP lift](https://github.com/eliottcassidy2000/each-problem/commit/d9b5487c20769a4fbe07ebc388d19b9a1af192c1) is a different positive stratum where retaining the whole g-grid is essential.

The abstract-structures mechanism is quotienting physical scale by the actual denominator reduction, not by a scalar maximum. The translations distinction is between an exact shadow test in a fixed family and a universal classification of sufficiently lonely configurations; the latter is still missing. Numerology: 360360 and 60060 differ by six because only one factor of 2 and one of 3 is lost from the effective-denominator obstruction. No claim of unrestricted Lonely Runner, covering-min, or Collatz resolution.
