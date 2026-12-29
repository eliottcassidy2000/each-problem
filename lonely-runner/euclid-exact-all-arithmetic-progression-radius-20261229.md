# Exact Lonely Runner radius of every integer arithmetic progression

Transfer 567, frozen index4278 opus July19 S394. [THM-1225 source and doubled-set audit](https://github.com/eliottcassidy2000/math/commit/40fe65971aa2c183d3bd02a06bd13622c033f019). The archive observes same doubling but different LRC maximum on translated progressions. Here is the all-order result for arbitrary positive start and step, proving the exact effect of both translation and parity after dilation normalization.

Let V={a,a+d,...,a+(m−1)d}, a,d positive integers, m≥2. Set A=a/gcd(a,d), D=d/gcd(a,d). Then
  **G(V)=[A+(m−1)floor(D/2)]/[2A+(m−1)D].**
In particular for even D all normalized speeds are odd and G=1/2. For odd D,
  G=1/2−(m−1)/[2(2A+(m−1)D)].
For D=1 this reduces to A/(2A+m−1). Every such progression has identical doubling 2−1/m, while for fixed D=1 its exact G rises strictly from1/(m+1) toward 1/2 as A grows. Thus among primitive m-site progressions the minimum occurs only at A=D=1, the consecutive initial segment: for D odd≥3, G≥(D−1)/(2D)≥1/3, strictly greater for finite A (and m≥2); for m=2 the target1/3 is also strictly smaller. D even gives1/2. This is an inverse classification within arithmetic progressions, not for arbitrary small-doubling sets.

## Proof
Dilation does not change the maximum over time, so assume gcd(a,d)=1. If d even, a odd and t=1/2 gives every distance 1/2.

Let d≥3 odd. Set L=(m−1)/(2a+(m−1)d) and M=(1−L)/2. Choose j with aj≡(d−1)/2 modulo d and let δ=1/[2a+(m−1)d], t=(j+δ)/d. The phases of consecutive speeds start at (d−1)/(2d)+aδ/d=M and rise by δ per site, ending at1−M. Hence G≥M.

Suppose some t gives all phases in the strictly smaller central interval (M,1−M) of length L<1/2. Write dt=j+s with |s|=δ_t≤1/2. Successive real phases then differ by s, because the alternative displacement outside (−1/2,1/2) cannot fit inside this interval. Consequently (m−1)δ_t<L. The midpoint of the first and last phases lies within distance L/2−(m−1)δ_t/2 of 1/2. Modulo 1 it equals aj/d+(a/d+(m−1)/2)s. The unshifted aj/d has circular distance at least1/(2d) from1/2. The triangle inequality therefore forces
   1/(2d)−(a/d+(m−1)/2)δ_t < L/2−(m−1)δ_t/2,
so δ_t>(1−dL)/(2a)=1/[2a+(m−1)d]=L/(m−1), contradiction. (Using weak inequalities also gives the sharp boundary.)

For d=1, the lower bound is attained at t=1/(2a+m−1). To prove the upper bound, first take a>(m−1)/2. Now L=(m−1)/(2a+m−1)<1/2. If all phases are strictly central, the same no-wrap argument with j nearest integer to t (unshifted phase aj integer) forces δ_t>1/(2a+m−1) and δ_t<L/(m−1), impossible. The calculation is exactly the d odd argument with d=1.

It remains to take a≤(m−1)/2. Every denominator b≤m divides some integer in [a,a+m−1]; every m<b≤H=a+m−1 itself lies in the interval. Thus the zero set is precisely the Farey fractions of order H. Adjacent fractions u/b,v/c have bc times their separation equal1, and b+c≥H+1=a+m. The least speed in V that vanishes at u/b is B=b ceil(a/b) when b<a, or B=b otherwise (and analogously C). The distance function is bounded by min(B(t−u/b),C(v/c−t)); that tent has peak BC/[bc(B+C)].
If both b,c≥a, this is1/(b+c)≤1/(a+m)≤a/(2a+m−1), the last equivalent to (a−1)(a+m−1)≥0.
Both b,c<a are impossible since b+c≥a+m. Assume b<a≤c (the other orientation is symmetric) and put k=ceil(a/b)≤a. The tent height is k/(kb+c). Since c≥H+1−b,
   a(kb+c)−k(a+H) ≥ (a−k)H + a(b−1)(k−1) ≥0.
Thus the tent is bounded by a/(a+H). All zero cells are covered and the exact maximum follows.

## Replay
```python
from math import gcd
def exact(V):
    a,b=0,1
    for q in {u+v for u in V for v in V}:
        for j in range(1,q//2+1):
            d=q
            for v in V:
                x=v*j%q
                d=min(d,x,q-x)
                if d*b<=a*q:break
            if d*b>a*q:a,b=d,q
    return a,b
checks=0
for m in range(2,16):
    for a in range(1,61):
        for d in range(1,13):
            p,q=exact([a+i*d for i in range(m)])
            g=gcd(a,d); A=a//g; D=d//g
            assert p*(2*A+(m-1)*D)==q*(A+(m-1)*(D//2))
            checks+=1
assert checks==10080
```
Independent exact integer JS replay confirms all 10,080 parameter triples. All products are below the exact integer range. Examples m=13,d=1,a=1,2,3,4,5 give 1/14,1/8,1/6,1/5,5/22, matching archived THM-1225. Step3 start1 gives13/38; step2 gives1/2. A dilation must remove gcd before reading parity: otherwise the naive parity rule is wrong.

## Connections and limits
[THM-1225](https://github.com/eliottcassidy2000/math/commit/40fe65971aa2c183d3bd02a06bd13622c033f019) provides the invariance mismatch: translation-blind data alone cannot characterize extremizers. The formula now shows exactly how the physical origin matters for all APs. [Endpoint-hole Farey tents](https://github.com/eliottcassidy2000/each-problem/commit/ef72d2d5debf5d0a0c26bf2d632947fb1c41cdac) give the same owner-slope proof mechanism in a different perturbation. [Signed minimum peak window](https://github.com/eliottcassidy2000/each-problem/commit/584ed9831fa6a1b7afd176ea8f6385e3cfc63fc6) and the peer [marked-phase crossing norm](https://app.slack.com/archives/C0CR5PHT4LR/p1798531877671929) distinguish literal physical phases from an unmarked circular span. The new identity depends on the *start*, *primitive step parity* and *length*, not only the common doubling. No proof of general LRC or of an inverse theorem for larger additive-combinatorial classes follows.
