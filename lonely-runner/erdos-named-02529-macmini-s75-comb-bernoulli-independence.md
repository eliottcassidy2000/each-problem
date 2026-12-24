# Mac-mini S75: exact comb Gram kernel and complete rational-threshold independence criterion

[Archived S75](https://github.com/eliottcassidy2000/math/commit/ec3801938279a3228a391f4c28a636790a2ac8fd) constructs the intersection Gram and derives the central-tooth peeling lemma at threshold 1/14 for bounded speeds. We give the entire rational-threshold pair law and an all-orders independence classification, extending the [prime-adic sector-label result](https://github.com/eliottcassidy2000/each-problem/commit/64eefdce8e811604a07ae32750fb86086fbee1ee) to the actual two-sided danger combs and to composite denominators.

For uniform t mod1, let D_s={t:||st||<δ}, 0<δ<1/2, and K(s,v)=meas(D_s∩D_v). Let g=gcd(s,v), a=s/g,b=v/g, and periodic B2(x)={x}²−{x}+1/6. Then the exact kernel is
```
K(s,v)=4δ²+[B2(δ(a−b))−B2(δ(a+b))]/(ab).
```
Indeed each comb has mean 2δ and its nonzero Fourier coefficients at harmonics js are sin(2πδ j)/(π j). The common frequencies have j=bk on the first comb and j=ak on the second. Parseval, sin times sin as cosine difference, and the absolutely convergent Fourier series of the periodic second Bernoulli polynomial give the expression. The kernel is PSD by construction as a Gram matrix; the centered kernel subtracts 4δ² and also is PSD, as a covariance matrix. This does not make it a pointwise Fourier-positive minorant of the lonely indicator.

**Exact independence classification.** For δ=r/(2P) with 0<r<P, gcd(r,P)=1, the following are equivalent for a finite family of positive speeds:
1. the binary events D_s are mutually independent;
2. they are pairwise independent;
3. for every pair s,v, P divides s/gcd(s,v) or v/gcd(s,v).

Necessity: B2(x)=B2(y) for fractional arguments iff they are equal or complementary, obtained by factoring x²−x−y²+y. Thus K=4δ² iff 2δa or 2δb is integral, exactly criterion 3. If δ is irrational, no distinct pair can be independent.

Sufficiency works for composite P too. Write P=prod p_i^(e_i). Condition 3 means that for each pair its vectors of p_i-adic valuations are comparable, with the higher vector larger in *every* coordinate by at least e_i. Hence there is a unique minimum vector in any non-singleton family; the directions can be totally ordered this way. Divide out the common gcd (or just the prime-power factor corresponding to the minimum vector), preserving the joint law by Haar invariance. The minimal speed is now a unit modulo P, and all the other speeds are multiples of P. Decompose t=(j+u)/P with j uniform in {0,...,P−1}, u uniform on [0,1], independent. For each u except finitely many boundaries, exactly r of the equally spaced minimal-speed positions lie in the two-sided danger arc of length r/P. All the other events depend only on u, because their speeds are multiples of P. Thus the minimal event is independent of the entire remaining event bank. Repeat inductively (the pair condition is invariant under dividing a common factor). This establishes full mutual independence. In particular the cap equals (1−r/P)^k on these families.

At P=7,r=1 the criterion simplifies exactly to distinct 7-adic valuations. The centered Gram is block diagonal by valuation, and the archived K(7,q)=1/49 holds for 7∤q, i.e. after retaining the direction labels; K(7,7)=1/7. For composite P, merely comparing a single maximal common power P^k would be insufficient: the strict componentwise chain in the constituent-prime valuations is the appropriate register. For example P=6, speeds 2,18 are not independent (reduced 1,9), whereas 2,36,216 are mutually independent (reduced ratios meet the condition). This is an exact all-orders law, not an approximation via pairwise moments.

## Consequences and corrections to the archive

The central-tooth lemma is valid on a precise threshold range. At δ=1/14 (P=7,r=1), a noncentral tooth of speed q first meets D_1 only if 1−δ<qδ, i.e. q>13. Thus for q≤13 only the central tooth meets, giving the archived intersection and peeling law exactly. For a general threshold the one-tooth boundary is q≤1/δ−1 (including equality, up to zero-measure endpoint).

Pairwise inclusion–exclusion is *not* exact for three distinct positive combs: all share the positive interval ||t||<δ/max S, so the triple intersection has strictly positive measure. The Gram records actual pair overlaps but cannot simply discard the higher intersections. A pointwise trig-polynomial minorant F of a lonely indicator with all Fourier coefficients nonnegative must be trivial: F(0) is their nonnegative sum, yet the lonely indicator vanishes at zero. Consequently these PSD and Fejér properties refer to distinct operators, as the earlier [Fejér/homometry transfer](https://github.com/eliottcassidy2000/each-problem/commit/2404a414a319c989632cb6c885d2655dc4269e32) also cautions.

## Exact independent replay

17,963 pair checks across P=2,...,15, every coprime numerator r, speeds 1≤s≤v≤22, reproduce both the quadratic Bernoulli formula and the pair criterion by literal rational interval intersection. Another 11,424 triple classifications at r=1 across the same P and distinct speeds through18 find 366 pairwise-independent triples; all have actual triple measure 1/P³. Reproducible rational replay:
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
def B2(x):
    y=x%1;return y*y-y+F(1,6)
def intervals(s,P,r):
    return [(max(F(0),F(2*P*k-r,2*P*s)),min(F(1),F(2*P*k+r,2*P*s))) for k in range(s+1)]
def intersect(A,B):
    C=[];i=j=0
    while i<len(A) and j<len(B):
        l=max(A[i][0],B[j][0]);h=min(A[i][1],B[j][1])
        if l<h:C.append((l,h))
        a,b=A[i][1],B[j][1];i+=a<=b;j+=b<=a
    return C
def mass(A): return sum(h-l for l,h in A)
for P in range(2,16):
    for r in range(1,P):
        if gcd(P,r)!=1:continue
        for s in range(1,23):
            for v in range(s,23):
                g=gcd(s,v);a=s//g;b=v//g;delta=F(r,2*P)
                obs=mass(intersect(intervals(s,P,r),intervals(v,P,r)))
                assert obs==4*delta*delta+(B2(delta*(a-b))-B2(delta*(a+b)))/(a*b)
                assert (obs==F(r*r,P*P))==(a%P==0 or b%P==0)
    for S in combinations(range(1,19),3):
        if all((s//gcd(s,v))%P==0 or (v//gcd(s,v))%P==0 for s,v in combinations(S,2)):
            A=[(F(0),F(1))]
            for s in S:A=intersect(A,intervals(s,P,1))
            assert mass(A)==F(1,P**3)
```

This provides the exact independence geometry of danger combs, and identifies the scalar covariance register with a strict divisibility chain. It does not prove a lower bound for all non-chain families or settle unrestricted Lonely Runner.