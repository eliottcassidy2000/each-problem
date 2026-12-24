# Pass 161 — S293: sharp Bernoulli correction and effective three-observer window

Source [Klein S293 / THM-739](https://github.com/eliottcassidy2000/math/commit/c6ed7c47926c4e2eda7fb49f6f3c638c5c0f3908). This closes the requested gcd and localized extensions in two senses: an exact whole-circle formula with a sharp remainder for the aligned gcd window, and a uniform effective estimate for the three-observer window from [pass 160](https://github.com/eliottcassidy2000/each-problem/commit/e9bf17c376832ec916830020bfc1f6c25d966941).

## 1. Full circle and exact aligned window

Put p=1/7, B={x on T: ||x||<1/14}, I=[0,1/14], B_a={t: at in B}. Write g=gcd(a,b), A=a/g, C=b/g. Then with B2(x)=x²−x+1/6,

    μ=|B_a intersect B_b|=1/49 + [B2({(C−A)/14})−B2({(C+A)/14})]/(AC).

Indeed the substitution t→gt removes g; the Fourier pairs satisfying uA+vC=0 are (Ck,−Ak). The nonzero coefficients of B are sin(πpk)/(πk). Absolute summability along the resonance line allows product-to-sum and the B2 Fourier series. The source's 1/4 bound on the numerator improves sharply to 12/49: C−A and C+A have the same parity, hence their distances on Z/14 to zero have the same parity. For even distances 0,2,4,6, the extreme B2 difference is 12/49; for odd distances 1,3,5,7 it is 9/49. Attainment of either overall sign occurs at coprime (3,17) and (3,11). In particular the literal unqualified overlap<=1/49 assertion fails for arbitrarily large coprime values.

Let f(s)=1_B(As)1_B(Cs). It is even and 1-periodic, with mean μ. Therefore its first half-period has mass μ/2. On a remainder of length r in a half-period, the integral differs from rμ by at most μ(1−μ)/2: its mass is between max(0,μ/2−(1/2−r)) and min(r,μ/2). Splitting g/14 into integer half-periods gives

    |14|B_a intersect B_b intersect I|−μ| <= 7 μ(1−μ)/g,

and equality of the normalized local and global overlaps whenever 7 divides g (not just 14). In contrast, even the consecutive coprime family (a,a+1) has normalized local overlap tending to 3/28, not 1/49. The global Bernoulli term cannot alone justify the localized source claim.

## 2. Effective local rank-one replacement

Let K>=2 be an integer, R>=1 real, and min(a,b)>2KR. We use normalized uniform averaging on I. Let P be the Fejer convolution of 1_B with kernel F_K(x)=(1/K)(sin πKx/sin πx)^2. It satisfies 0<=P<=1, degree K−1. By translation continuity of an interval, ||1_B(·−x)−1_B||_1<=2|x| on [−1/2,1/2]. Since F_K<=min(K,1/(4Kx²)), splitting at 1/(2K) gives

    δ=||1_B−P||_1 <= (1/2+log K)/K.
    Σ |P_hat(j)| <= p+(2/π)Σ_{j=1}^{K−1}1/j <= 1+log K.

All nonzero integer frequency pairs (u,v), |u|,|v|<K, with |ua+vb|<=R lie on a single rational line. Indeed for any two such pairs the integer determinant times a (or b) is bounded by 2KR, hence the determinant vanishes. Neither coordinate can be zero. If there is such a pair, let (u0,v0) be its primitive direction and w=u0 a+v0 b (|w|<=R). For each t in I use the Haar-uniform fiber of u0 x+v0 y=w t on T² as a proxy. The marginals are uniform and its joint characters vanish except on that line, where they agree exactly with the physical point (at,bt). If there is no near pair, use independent Haar x,y.

For physical inputs, replacing both bad indicators by P costs at most 28δ in normalized integral (each full-circle L1 error is δ for any integer speed). In the proxy it costs at most 2δ. Every off-line polynomial mode has frequency |ua+vb|>R, and its normalized integral on I has modulus <=14/(πR)<5/R. Thus the true local bad-pair fraction differs from the proxy fraction by at most

    E(K,R) = 30(1/2+log K)/K + 5(1+log K)^2/R.

This explicit bound does not require the two speeds to be coprime. The tautological diagonal mode is included on the line (or retained under independent Haar).

## 3. Effective S292 improvement

For twelve increasing positive speeds choose a=c1,b=c6,c=c12. Any pair has gap >=5. The conditional proxy from section 2 has overlap at most 1/21 unless its primitive direction has maximum coefficient 2 and opposite signs: in that exceptional case the larger speed differs from twice the smaller by <=R. Details: independent proxy yields 1/49; coefficient M>=3 gives at most p ceil(M/7)/M<=1/21 by evenly spaced conditional fibers; M=1 yields the actual difference d>=5 self-overlap integral bounded by 1/21 as in pass 160. Primitive M=2 must have coefficient magnitudes 1 and 2, and the orientation follows from positive speeds >2KR. If all three pairs were exceptional, |b−2a|,|c−2b|,|c−2a|<=R would imply 2a<=4R, impossible. Hence some marked pair has true local overlap <=1/21+E.

For each single runner normalized bad fraction differs from p by at most 14/min C, by complete periods plus one partial. All twelve good implies the selected pair good. We conclude the explicit all-height inequality, under min C>2KR:

    14|G(C) intersect I| <= 16/21 + E(K,R) + 28/min C.

Given η>0 select a power of two K with 30(1/2+log K)/K<=η/3, R>=15(1+log K)^2/η, and H>=max(2KR+1,84/η). For min C>=H the right side is <=16/21+η. Thus |G(C)|>16/147+η/7 certifies strictly positive safe measure for {1} union C, by reflection. The height bound is O(η^-2 log^3(1/η)) with the prescribed dyadic selection, not asserted sharp. For η=0.01 the conservative choices K=131072, R=245127, H=64258572289 suffice (round R upward if computing logs coarsely). This is an effective estimate, not a finite certificate of the remaining twelve-runner gap.

Exact replay: 5050 integer pairs 1<=a<=b<=100 verify the full circle identity, sharp bracket bounds, remainder and the 105 aligned gcd cases. Arc endpoints on scaled s=14t are rational with denominators a,b; multiply by ab to merge integer endpoints. The following code reproduces the exact controls:
```python
from fractions import Fraction as F
from math import gcd
def arcs(a,end):
    return [(max(0,14*k-1),min(end*a,14*k+1)) for k in range((end*a+1)//14+1)
            if max(0,14*k-1)<min(end*a,14*k+1)]
def overlap(a,b,end=14):
    A,B=arcs(a,end),arcs(b,end);i=j=z=0
    while i<len(A) and j<len(B):
        l,r=A[i];m,n=B[j];z+=max(0,min(r*b,n*a)-max(l*b,m*a))
        if r*b<=n*a:i+=1
        else:j+=1
    return F(z,a*b*end)
def B2(k):
    t=F(k%14,14);return t*t-t+F(1,6)
for a in range(1,101):
    for b in range(a,101):
        g=gcd(a,b);A=a//g;C=b//g
        mu=overlap(a,b);s=B2(C-A)-B2(C+A)
        assert mu==F(1,49)+s/(A*C) and abs(s)<=F(12,49)
        f=overlap(a,b,1)
        assert abs(f-mu)<=7*mu*(1-mu)/g
        if g%7==0:assert f==mu
```

Three fresh lenses: [regular tower and primitive relation strata](https://github.com/eliottcassidy2000/abstract-structures/blob/main/resonance/regular-tower-and-relation-strata-euclid.md) gives a physical rank-one spline residual even with uniform lower marginals; the determinant here identifies when a local pair has a unique persistent line. [49 as affine norm-lift exponent and squared Pfaffian](https://github.com/eliottcassidy2000/numerology/blob/main/49/affine-norm-lift-exponent-and-pfaffian-square.md) is a separate exact sevenfold observation scale; our denominator 49 arises from the actual two bad marginals, not either archived occurrence. [Fourier fence to physical Dirichlet blocks](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s252b-fourier-fence-to-physical-dirichlet-blocks.md) suggests replacing the conservative Fejer truncation by rational block counting. Peer [Fermat's three-erasure decoder](https://github.com/eliottcassidy2000/each-problem/commit/98aaa54c33a76a48150c33cc09373c393e8614aa) keeps the named bins, then reconstructs the missing values with exact Vandermonde moments; here the exact determinant forbids two distinct low-frequency lines rather than attempting to reconstruct all modes from marginals. Can direct physical block counting reduce the explicit cutoff while maintaining the three-observer guarantee? No general lonely runner resolution.

## 4. Immediate peer extension: effective four-observer threshold 3/28

The concurrent [four-observer affine fence](https://github.com/eliottcassidy2000/each-problem/commit/9b195b22d3018902b6df378bdb86d9c2a0bf1f62) asks for an effective finite Fourier bank retaining the intercepts. Section 2 does exactly this, and its cutoff transfers unchanged except for H>=352.

Select c1,c4,c8,c12. Suppose every one of the six proxies has bad overlap >1/28. Independent and M>=4 proxies cannot, since p ceil(M/7)/M<=1/28 for M>=4. The primitive ratios u/v for increasing speeds now lie in {1,3/2,2,3} (min speed >352 and |w|<=13 below exclude slopes below one). For M<=3 the overlap function of the intercepted line is even, periodic, mean p², supported within (u+v)/14 of integers. If |w|>=14 then its normalized average over [0,|w|/14] is at most 3p²/2<1/28 by completing periods and a half-period. Thus |w|<=13 for every surviving pair. For ratio 1, if 4<=|w|<=12 one complete positive lobe contributes p²/2, hence mean <=1/28; |w|=13 is also below 1/28 by the full period bound. For ratio 3 or 3/2, if 5<=|w|<=9 the complete lobe gives mean <=1/35, and 10<=|w|<=13 gives mean <=1/35 by the full-period bound. Therefore ratio 1 requires exact gap <=3, and slopes 3 or 3/2 require |w|<=4.

Unlike an asymptotic ratio argument, the slopes here are literal rational labels. For any three selected a<b<c, write v_ab b=u_ab a−w_ab and similarly for the other pairs. Eliminating b,c gives an integer coefficient times a equal to a sum of three intercepts with integer weights <=9. Its absolute value is <=351. Thus a>=352 forces the coefficient zero and exact multiplicativity of their slope labels. The adjacent slopes other than the first cannot be 1 by the >=4 gaps. If none is 1 their product is >=(3/2)^3>3, impossible. Hence the first gap is exactly three. For either of the last two speeds its slopes relative to both first speeds must agree. Slopes 3 or 3/2 would yield intercepts differing by 3·3=9, incompatible with |w|<=4. Both last speeds must then have slope 2 relative to the first; their mutual slope 1 contradicts their >=4 gap. At least one proxy has overlap <=1/28.

Apply E(K,R) to this pair: **14|G(C) intersect I|<=3/4+E(K,R)+28/min C** when min C>=352 and min C>2KR. With the same choice of K,R,H as section 3 and H>=352, the strictly lonely threshold is now |G(C)|>3/28+η/7. The cutoff H=64258572289 at η=.01 therefore works for the stronger peer result as well. This proves effectivity of their exact affine-intercept mechanism, not an optimal height bound.
