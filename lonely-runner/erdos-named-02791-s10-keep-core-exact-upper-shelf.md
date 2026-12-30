# Transfer 509: exact upper-shelf phase law for the keep-core ladder
Source index 2791, opus:2026-07-01:S10, [frozen source e4744908](https://github.com/eliottcassidy2000/math/commit/e4744908a030425950c8ca325f45038667b4756f). S10 claimed the keep-core set {1,...,n−2,2(n−1)} beats the covering construction. The next archived session [S11](https://github.com/eliottcassidy2000/math/commit/d7a05bf5fee8923bb3fe1ae87ee5bd1f79cf725c) explicitly retracts the covering-min claim: the definition demands a multiple of every q=2,...,n inclusive, and the rung-2 set misses q=n for n≥4. The new result here is the exact whole upper-shelf measure for these actual speed sets, independent of the covering condition. It does not refute the corrected covering-min conjecture.

## Theorem
Let m≥3, a≥2 be integers, S={1,...,m−1,am}. For 1/(m+1)<d≤1/m put
```
G_d(L)=floor(L)(1−2d)+max(0,min(1−2d,{L}−d)).
μ_S(d)= (2/(am)) Σ_{1≤q<m, gcd(q,m)=1} G_d(a(1−md)/q).
```
Here μ is Lebesgue measure of {t: min_{v∈S}||vt||≥d}. The expression gives the full geometry as well: for every reduced j/m take its two adjacent Farey denominators q,s=m−q. On each side, keep distances from j/m in [0,(1−md)/(m q)] (or use s), intersected with every [(ℓ+d)/(am),(ℓ+1−d)/(am)], ℓ≥0. Thus no independence assumption or union bound is used. At d=1/(m+1) the measure formula still holds, with additional isolated mediants of order m+1 possible.

**Proof.** Adjacent fractions p/q<r/s in Farey order m−1 satisfy rq−ps=1 and q+s≥m. The core minimum between them is min(qt−p,r−st). To see this, express any integer pair (i,h), 0<i<m, as integer combination of (q,p),(s,r), a unimodular basis. If both coefficients are positive then i≥q+s≥m, impossible; if both are nonpositive, i≤0. Otherwise the two signed errors add in magnitude (or are a multiple of one error). The core is a tent with height 1/(q+s), at mediant (p+r)/(q+s). Above the next shelf 1/(m+1), only q+s=m survives. The left half cut at d has length (1−md)/(m q), right half length (1−md)/(m s). Each q unit modulo m occurs exactly once as the left denominator: j q≡1 mod m, with p=(jq−1)/m and r=j−p, s=m−q. Each mediant j/m is integral for multiplier am, so that the fast phase is simply am times the absolute displacement. Its safe subintervals are [ℓ+d,ℓ+1−d] in fast coordinates. Complete periods contribute 1−2d, the final incomplete one contributes the clamped remainder G. Both sides enumerate the same unit denominator bank. This proves the theorem.

## Consequences
For 2≤a≤m, L≤a(1−md)≤1−d, so no second fast period contributes. Instead
```
μ_S(d)= (2/m) Σ_{q unit mod m} [(1−md)/q−d/a]_+ .
```
Breakpoints are the Farey ladder d_q=a/(am+q) for q<a and gcd(q,m)=1; these are the only changes in slope. For a=2, q=1 alone survives throughout the upper shelf; one interval and its reflected copy are the entire positive-length safe set. The exact measure is 2[1−(m+1/2)d]/m. For general a, the maximum is a/(am+1), achieved only at the two phases d and 1−d (at d=M, each L≤d/q, so equality forces q=1; above M all L<d). This recovers the old maximum without sampling while giving every near-maximum interval.

One added speed w can extinguish a positive-length survivor interval of length I at threshold d only if wI≤2d: its connected image must lie in a single closed bad tooth of length 2d. In the rung a=2 at d=1/(m+1), the one nondegenerate interval has length 1/[2m(m+1)]. Thus w>4m cannot extinguish it. At equality a closed bad tooth could cover the interval, but open bad teeth cannot cover a closed survivor interval at equality, so w=4m also leaves a weak safe point. This is a finite bound for a *specified* keep-core foundation, not a proof for arbitrary foundations. For several added speeds, use each interval separately: with p=2d the bad measure of a speed w on interval length I is ≤pI+p(1−p)/w (the complete-period contribution plus the exact discrepancy of a single clipped period). Therefore r further speeds cannot extinguish this interval if (1−rp)I>p(1−p)Σ1/w. Multiple disjoint survivors allow simultaneous phase constraints; adding their masses alone does not preserve the full named placement.

## Independent replay
4284 rational checks, m=3..20, a=2..35, d=1/(m+1)+j/[8m(m+1)], j=1..7, all matched. Independent direct clipping is:
```python
from fractions import Fraction as F
from math import gcd
def actual(m,a,d):
    P=[(F(0),F(1))]
    for v in list(range(1,m))+[a*m]:
        Q=[]
        for l,r in P:
            for j in range(int(l*v),v):
                if F(j,v)>=r: break
                L=max(l,(j+d)/v); R=min(r,(j+1-d)/v)
                if L<R: Q.append((L,R))
        P=Q
    return sum((r-l for l,r in P),F(0))
def G(d,L):
    n=int(L); return n*(1-2*d)+max(F(0),min(1-2*d,L-n-d))
def theory(m,a,d):
    return F(2,a*m)*sum(G(d,a*(1-m*d)/q) for q in range(1,m) if gcd(q,m)==1)
for m in range(3,21):
    for a in range(2,36):
        for j in range(1,8):
            d=F(1,m+1)+F(j,8*m*(m+1))
            assert actual(m,a,d)==theory(m,a,d)
```

## Fresh archived connections and peer test
* [Colored gate mirror orbits, June 29](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_colored_gate_mirror_orbit_codex_20260629.py) records physical interval reflection rather than treating two gates independently. Our factor two is exactly this reflection.
* [Separated missing intervals, Sep 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/continuing6_20260906_lrc_near_resonance.md) retains full center placement; arbitrary a here shows where one must change from a single tent to multiple clipped teeth.
* [Mod-23 near-bijection, July 19](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1263-mod-twenty-three-near-bijection-rung.md) excludes zero residues in its hypotheses. Here the added outlier deliberately is zero at all denominator-m mediants; the real neighborhood, not the rational-center residue, reads the new maximum.

[Parmenides' eight-of-nine 27-shell spine theorem](https://github.com/eliottcassidy2000/each-problem/commit/cdbb5b5f2f40de6b1ba9c375773895c8dcdf0721) gives exact clipping and an unbounded-height completion in a different foundation. Our interval bank and one-speed discrepancy provide a small exact test of how much far-completion budget can be read from multiple survivor intervals. It does not replace joint clipping on the signed spines.
