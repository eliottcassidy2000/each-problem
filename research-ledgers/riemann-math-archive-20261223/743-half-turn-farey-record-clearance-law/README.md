# Transfer 743 — exact Farey record law for the maximal half-turn tournament and the conditional loneliness distribution

Source: mac-mini July19 S127, [actual wild-construct referee](https://github.com/eliottcassidy2000/math/blob/7f10ccf1e7daf46df4d3e192e0e4a2e8bb50e39b/04-computation/lrc14_wild_constructs_referee_macmini_S127.py). Its trajectory census identifies a serious base-rate confound: in AP order14 the maximum triangle count 112 occurs on approximately .59 of phases, not only at the maximizing runner times. The [prior exact triangle mean](https://github.com/eliottcassidy2000/each-problem/commit/50ec2120304c110b62771f62c8632d882092c449) integrates each named triple and is credited. Here we calculate an event much finer than that mean: the maximal-triangle locus and its joint clearance law. The prior combined S126/S127 transfer treated bounded seven-offset covers, not this trajectory.

Let n≥3 and the n phase sites be 0,t,...,(n−1)t on R/Z. For generic t orient i→j iff frac((j−i)t)<1/2. Write C_n(t)=min_{1≤j<n}||jt|| for the *actual* AP clearance. Let G_n be the event that the tournament has the largest possible number of cyclic triangles at order n, i.e. the scores are all zero at odd n and all ±1 at even n. Finite tie phases have measure zero; statements about measures ignore them. Define U_n={1≤d<n:gcd(d,n)=1} and H_n^*=Σ_{d∈U_n}1/d.

## 1. Odd order: regularity is exactly a Farey record

**Theorem.** For every odd n,

    |G_n|=H_n^*/n,
    |{t∈G_n:C_n(t)>ρ}| =
      2 Σ_{d∈U_n} min(1/(2nd),(1/n−ρ)/(2d mod n)),   0≤ρ≤1/n.

Here (2d mod n) is taken in {1,...,n−1}, never zero. For ρ>1/n the mass is zero. Thus this is an exact finite law with φ(n) marked terms, rather than a trajectory grid proportional to all pair distances.

Proof. Let χ_k=sign sin(2π k t), and P_i=Σ_{k=1}^i χ_k. The centered score of vertex i is s_i=P_{n−1−i}−P_i. Consecutive scores differ by −χ_i−χ_{n−i} for i=1,...,n−1. The sum of scores is zero, so regularity is equivalent to χ_i=−χ_{n−i} for all i.

Write x={nt}, θ={2t}. If x∈(0,1/2), the two signs agree precisely when frac(it)∈(0,x) or (1/2,1/2+x), i.e. frac(iθ)<frac(nθ)=2x. Thus regularity says exactly that n is a new strictly positive minimum fractional-part return of θ. If x∈(1/2,1), reflection gives the new maximum condition: all earlier frac(iθ)<frac(nθ). At odd n the two lifts t=θ/2 and (θ+1)/2 toggle the half containing x, so one lift corresponds to positive records and one to negative records. Their measure is equal by reflection.

For a positive record a/n<θ<(a+1)/n, necessarily gcd(a,n)=1: otherwise the smaller denominator n/g would already give a smaller positive residue. The record interval is exactly (a/n,c/d), where c/d is its right Farey neighbor in order n. To see sufficiency, all floor(iθ) are constant before the first smaller-denominator fraction. The condition nθ−a<iθ−floor(i a/n) can fail only at a rational (a−floor(i a/n))/(n−i)>a/n of denominator <n. The first such fraction is no earlier than c/d. Conversely once θ passes c/d, its d-return is smaller than the n-return, since at c/d the former is zero and its slope is lower; any subsequent wrap only decreases it further. Hence that is the precise cell boundary. The right-neighbor distance is 1/(nd) and a d≡−1 mod n; d runs over U_n.

Lift each right record to the correct t branch. It is a right wing at a primitive center k/n, with a≡2k mod n, physical length 1/(2nd). The actual right Farey parent of k/n at order n−1 has denominator r=2d mod n (its defining congruence is k r≡−1 mod n). The wing length is ≤1/(nr), as r≤2d. On that parent gap the AP clearance has the standard unimodular tent formula C_n=min(b t−a0,c0−r t) for neighbors a0/b<c0/r: any other fraction of denominator≤n−1 is outside that gap and its distance is bounded below by one endpoint form via the integral unimodular expansion. At k/n the two forms are equal to 1/n, and on the right C_n=1/n−r(t−k/n). Therefore the strict good portion above ρ is min(1/(2nd),(1/n−ρ)/r). Reflection gives all the left wings, proving the stated law.

## 2. A limiting uniform clearance distribution INSIDE regularity

For odd n let X=n C_n(t) conditional on G_n under uniform t. This law is an exact mixture. The d-wing weight is 1/(d H_n^*):
* If d<n/2, r=2d, the normalized clearance ranges linearly from 1 to 0, a uniform U[0,1] law.
* If d>n/2, r=2d−n, the range is U[n/(2d),1].

In particular the conditional density on [0,1] is

    f_n(x) = [ Σ_{d<n/2,d∈U_n} 1/d
             + 2 Σ_{d>n/2,d∈U_n, x≥n/(2d)} 1/(2d−n) ] / H_n^*.

For every sequence of odd n tending to infinity, this approaches uniform in TV, with a **sharp logarithmic correction**

    TV(Law(X|G_n), Uniform[0,1]) ~ log(3/2)/log n.

Here and below log is natural. This is a statement about the physical AP phase, not a random tournament.

Proof. Put α_n=φ(n)/n and h_n=Σ_{d>n/2,d∈U_n}1/d. The empirical distribution of d/n for reduced residues is asymptotically uniform: inclusion-exclusion gives count discrepancy at most 2^{ω(n)}, and 2^{ω(n)}/φ(n)→0. Indeed φ(n)≥n/(ω(n)+1) by ordering the distinct prime factors, and n≥(ω(n)+1)! controls the error. For fixed x<1, the high-wing part g_n(x)=2Σ_{d>n/2,d∈U_n,x≥n/(2d)}1/(2d−n) satisfies

    g_n(x)/α_n → 0 for x<1/2;
                 log(x/(1−x)) for 1/2≤x<1.

This is the reduced-residue Riemann sum of 2/(2u−1) over u≥1/(2x). Also h_n/α_n→log 2, and ∫g_n=h_n exactly. The nonnegative g_n/α_n therefore converges in L1 (pointwise a.e. plus equality of limiting integrals). Since H_n^*(f_n−1)=g_n−h_n, its limiting signed profile after division by α_n is −log2 on [0,1/2), log(x/(1−x))−log2 on [1/2,1). It changes sign at 2/3; the integral of its positive part is log(3/2).

Finally Möbius inversion gives

    H_n^* = α_n [log n+γ+Σ_{p|n} log p/(p−1)] + O(2^{ω(n)}/n).

This follows by expanding Σ_{d|n} μ(d) H_{n/d−1}/d. The prime sum is o(log n): split at sqrt(log n), use the elementary integer harmonic upper bound below this cutoff and Σ_{p|n}log p≤log n above it. Thus H_n^*/α_n∼log n, yielding the claimed sharp TV constant. This quantifies why a maximal triangle statistic is not by itself a strong high-clearance observer: even conditioning on exact regularity, the normalized clearance retains essentially the entire unit interval.

## 3. All orders: the highest Farey strip always forces maximal triangles

For any n≥3, if C_n(t)>1/(n+1), then t∈G_n (off tie phases). All such t lie in the top tents with reduced centers k/n, since every Farey parent gap of order n−1 has peak 1/(b+d) and b+d≥n. The peak can beat 1/(n+1) only if b+d=n. The distance from the center in such a wing is ≤(1/n−1/(n+1))/1=1/(n(n+1)). For even n every non-antipodal difference phase at k/n is separated from an integer or half-integer by at least 1/n, while its displacement is at most (n−1)|t−k/n|<1/n. Thus all non-antipodal arc signs remain unchanged. For odd n use the explicit wing formula of Section 1 instead (at ρ=1/(n+1), every regular wing already reaches that threshold since its smallest endpoint is 0 or 1/(2d)≤1/(n+1)). For even n, each antipodal pair is the only possible arc tie at the center; all fixed arcs give m−1 wins and m−1 losses and either orientation of the opposite pair gives near-regular scores. This establishes the even implication as well.

The strict top-strip measure, all orders, is

    2 (1/n−ρ) H_n^*,  1/(n+1)≤ρ≤1/n.

Thus in the original AP14 observer example the maximal C3 value 112 actually occurs for time fraction 587/990, but only 1666/96525 of all times clear strictly above 1/15; the conditional fraction within the c3 plateau is 3332/114465≈.029109. Nearly 97.1% of the maximum-c3 plateau is outside the top clearance band. At odd n the corresponding conditional fraction is exactly 2/(n+1).

For completeness, an exact all-even-order finite test without computing any triangle counts follows from the score difference. List indices i∈[1,n−1] where χ_i=χ_{n−i} in increasing order and retain their signs. The list is palindromic and odd length (the midpoint is always present). Near-regularity holds iff the signs alternate: the nonzero score changes are ±2; alternation gives the initial score ±1 by the sum formula, and conversely the confined two-valued walk must alternate changes. This provides an exact measure on Farey cells by the parity of integer floor differences, not a correlation extrapolation. The explicit odd-order closed form and all-even criterion are separate.

## Three supporting archive translations

- [Common-state Farey coincidence seams](https://github.com/eliottcassidy2000/abstract-structures/commit/0593c9c805724bd442e9b4c7312ccc3cc53d5f38): adjacency determinant 1 certifies a named event rather than two separate marginal slips. Here a record return is pinned by the right neighbor's inverse residue, and carries the clearance slope.
- [13 as triangle overhead and Farey rung](https://github.com/eliottcassidy2000/numerology/commit/ad3758996634325bd913a2392f2f5b69f63efbd3): the source's 13 runners become 14 observer vertices. The exact 13/14 parity switch matters: at odd n=13 regular mass is 6617/27720, whereas at even n=14 near-regular mass is 587/990. The other 13 occurrence is a vertex overhead, not the same event.
- [Folded occupation and Farey peel](https://github.com/eliottcassidy2000/translations/commit/7a21e9023b89d22532f978198131090cedec95d8): this is the precise joint translation from doubled rotation records to one-sided tent slopes, with both phase lifts retained.
- [Peer finite valuation-independence law](https://github.com/eliottcassidy2000/each-problem/commit/359cc057a3fd05666700126b1140ef6a7a94fe15) distinguishes discrete sector labels from continuous phases. Here uniform conditional clearance emerges from a harmonic mixture of *fully correlated* AP phases, not independent labels. The [exact bordered triangle count](https://github.com/eliottcassidy2000/each-problem/commit/b285f47619376559046c202dc35e6978a73ce30b) reads C3 as a scalar; our record intervals refine it into the physical phase location. Next: exact asymptotic even-order near-regular mass and non-AP runner families. No unrestricted LRC or tournament extremal conjecture is claimed.

## Exact replay

107,712 open phase cells at n=3..81 checked against the score test, odd record condition, and even alternation. 114 exact joint measure checks through odd n=39 at six thresholds. The top-strip implication also follows directly from the above tent proof.

```python
from fractions import Fraction as F
from math import gcd
from itertools import accumulate
def measure(n):
    P=sorted({F(j,2*d) for d in range(1,n) for j in range(2*d+1)})
    reg=[]
    for l,h in zip(P,P[1:]):
        t=(l+h)/2;a,b=t.numerator,t.denominator
        X=[0]+[1 if 2*(d*a%b)<b else -1 for d in range(1,n)]
        S=list(accumulate(X))
        s=[S[n-1-i]-S[i] for i in range(n)]
        yes=max(map(abs,s))<=1
        if n%2:
            theta=2*t%1;z=n*theta%1
            natural=(n*t%1<F(1,2) and all(k*theta%1>z for k in range(1,n))) or (n*t%1>F(1,2) and all(k*theta%1<z for k in range(1,n)))
            assert yes==natural
        else:
            E=[X[i] for i in range(1,n) if X[i]==X[n-i]]
            assert E and len(E)%2 and E==E[::-1]
            assert yes==all(x!=y for x,y in zip(E,E[1:]))
        if yes:reg.append((l,h))
    return reg,len(P)-1
def strict_mass(reg,n,rho):
    total=F(0)
    for l,h in reg:
        for k in range(1,n):
            mid=(l+h)/2;z=k*mid;f=z.numerator//z.denominator
            l=max(l,(f+rho)/k);h=min(h,(f+1-rho)/k)
            if l>=h:break
        if l<h:total+=h-l
    return total
total=tests=0
for n in range(3,82):
    reg,c=measure(n);total+=c
    p=sum(h-l for l,h in reg)
    U=[d for d in range(1,n) if gcd(d,n)==1]
    H=sum(F(1,d) for d in U)
    if n%2:
        assert p==H/n
        if n<=39:
            for R in [F(0),F(1,4*n),F(1,2*n),F(3,4*n),F(1,n+1),F(1,n)]:
                f=2*sum(min(F(1,2*n*d),(F(1,n)-R)/(2*d%n)) for d in U)
                assert strict_mass(reg,n,R)==f
                tests+=1
    if n==14:
        assert p==F(587,990)
        assert strict_mass(reg,n,F(1,15))==F(1666,96525)
assert (total,tests)==(107712,114)
```
