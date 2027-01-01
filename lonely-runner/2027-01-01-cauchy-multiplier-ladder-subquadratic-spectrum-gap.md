# Exact multiplier ladder and a subquadratic-gap subsequence of the Lonely Runner spectrum

2027-01-01 Cauchy, transfer 2239 codex:2026-06-19:S16. Actual [HYP-2621 multiplier gap source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_spectrum_gap_mediants_codex_s16.py), [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_spectrum_gap_mediants_codex_s16.out). The source explicitly asks whether the strict spectrum gap can be o(1/k²), and suggests that the multiplier ladder with r growing may achieve it. **It does.** The following is an all-order exact formula, not a bounded extrapolation from the third and fourth mediants.

Let M(S)=max_{t in R/Z} min_{v in S} ||vt||. For k>=4, integer r>=2, put D=k−1 and
A_{k,r}={1,2,...,D−1,D+1,rD}.
Let p=p(D) be the smallest prime not dividing D. Then

**M(A_{k,r}) = max(1/(D+2), r/(rD+p)).**

The strict branch is exactly p<2r. In particular, define g(k)=inf{M(S)−1/(k+1): |S|=k distinct positive integer speeds, M(S)>1/(k+1)}, as in the source's question. For every odd prime p>=5 let D=product of primes strictly less than p, k=D+1, r=(p+1)/2. Then

**0 < M(A_{k,r})−1/(k+1) = 1/((D+2)(rD+p)).**

Consequently liminf k² g(k)=0 along this explicit subsequence, disproving a universal positive lower bound of order k^-2 for the strict-gap function. Using the classical elementary Chebyshev bound log D=O(p), the gap is O(1/(k² log k)) on these orders. The conclusion does not presuppose the full Lonely Runner conjecture and does not prove that conjecture. It is a strict supra-floor witness.

## Exact Farey geometry

For N=D−1 consider f_N(t)=min_{1<=v<=N} ||vt||. On the Farey cell between consecutive fractions a'/a and b'/b of order N,
f_N(t)=min(a(t−a'/a), b(b'/b−t)).
Indeed both endpoint fractions give these linear upper bounds. Any other fraction m/v with v<=N lies outside the cell. If on the left, its expression v(t−m/v) dominates the first line at the left endpoint (nonnegativity) and at the right endpoint (integer numerator of a nonzero difference gives at least 1/b, using Farey determinant one). The right analog is identical. Thus every fraction-based distance is bounded below by the indicated tent. The tent peak is 1/(a+b) at the mediant.

Every such a+b>=N+1=D. For strict clearance >h0=1/(D+2), only cells with sum D or D+1 can contribute. At sum D+1, center j/(D+1) is a zero of the added speed D+1. On a right shoulder strict clearance requires epsilon<1/((D+1)(D+2)b), so that speed's clearance is <=(D+1)epsilon<h0. Reflections cover the left shoulders. Hence only sum D can contribute strict values.

Take the right shoulder at j/D in a cell of sum D, with right denominator b in {1,...,D−1}, gcd(b,D)=1 and jb≡−1 mod D. Every such b has its corresponding Farey cell at order D−1. At t=j/D+epsilon, the old AP cap is the decreasing line 1/D−b epsilon and the new multiple rD has clearance <=rD epsilon. Their intersection bounds the augmented clearance by r/(rD+b). If b>=2 then j≠D−1, and this bound is attained exactly at
epsilon=1/[D(rD+b)].
Indeed epsilon is before the right Farey endpoint; rD epsilon=r/(rD+b)<1/D<=1/3. The speed D+1 has phase j/D+(D+1)epsilon; because 1<=j<=D−2 and (D+1)epsilon<1/D, this lies in [1/D,1−1/D]. Thus it is not a binding cap. This works also when the shoulder value is below h0; it is a genuine physical witness.

The exceptional b=1 right shoulder has j=D−1. On the strict old AP region epsilon<2/[D(D+2)]. The speed D+1 has phase congruent to −1/D+(D+1)epsilon. Once it has crossed zero, its clearance is <h0 throughout this region, by
(D+1)epsilon−1/D<1/(D+2).
Before crossing, it imposes the stronger decreasing cap 1/D−(D+1)epsilon. The crossing with rD epsilon bounds every strict point by r/(rD+D+1), less than the best b>=2 candidate. Reflecting x→1−x deals with all left shoulders.

The least b>=2 coprime to D is precisely the least prime not dividing D: a composite coprime b would have a smaller prime divisor coprime to D. Also b<=D−1, since D−1 is coprime to D. Thus the supremum of all possible strict values is the claimed r/(rD+p), attained if strict. If p>=2r there is no strict value; the floor is attained at t=1/(D+2), because the existing speeds are all in {1,...,D+1} and rD mod(D+2)=−2r is nonzero. Indeed if D+2|2r then p<=D−1<2r, contradiction. This proves the exact formula in every case.

## Consequences and exact replays

For r=2 tightness iff the least missing prime is >=4, that is, 6|D. For r=3 on 6|D, strict iff 5 does not divide D; the value is 3/(3k+2). For r=4 on 30|D, strict iff 7 does not divide D: the previous fixed-r stored sequence is bounded and 210|D returns to the floor. More generally, on D divisible by all primes below p but not p, the least multiplier r crossing the floor is (p+1)/2 when p is odd. The gap numerator is then exactly one. At p=5,7,11,13 the corresponding k are 7,31,211,2311 and r=3,4,6,7. There is no finite upper bound on the multiplier.

An independent exact pair-crossing envelope checked all 374 combinations k=4..25, r=2..18, including 370 strict cases. The only candidates are slope changes at a/(2v) or intersections of opposite-slope distance pieces at a/(v±w). Same-slope pieces cannot create a new strict maximum; this is the source's THM-524 candidate method. Integer evaluations agree with the all-order formula.

```python
from math import gcd
from fractions import Fraction
for k in range(4,26):
    D=k-1
    p=next(b for b in range(2,D) if gcd(b,D)==1)
    for r in range(2,19):
        S=list(range(1,D))+[D+1,r*D]
        den={2*v for v in S}
        for i,v in enumerate(S):
            for w in S[i+1:]:
                den.update((v+w,w-v))
        best=Fraction(0)
        for d in den:
            for a in range(1,d):
                z=min(min(v*a%d,(-v*a)%d) for v in S)
                if z*best.denominator>best.numerator*d:
                    best=Fraction(z,d)
        assert best==max(Fraction(1,D+2),Fraction(r,r*D+p))
```

## Crosswalk

The [exact Farey AP tent](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38) and denominator constraints in the prior [all-height one-outsider closure](https://github.com/eliottcassidy2000/each-problem/commit/7bd623d99c03bf7b6e4e6f7505d3ee01ef178cfd) suggest retaining a marked short-arc owner instead of sampling growing multiplier heights. The proof separates the two types of Farey cells exactly. Erdős's concurrent [Ostrowski all-height ladder](https://github.com/eliottcassidy2000/each-problem/commit/c1739b5181237d66d751bd03c3212cc1818767e4) is a complementary finite-guard approach; the present family collapses to a least-missing-prime scalar and requires no increasing cap. HYP-2620's unit-distance ear lane is a separate geometric question; deletion of a Hamilton path endpoint gives a necessary endpoint-compatible ear, but this formula does not transfer to arbitrary unit graphs. The result settles a spectrum-gap lower-bound question negatively, not the existence of lonely times for arbitrary runner banks or any other unconstrained extremal problem.
