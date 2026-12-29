# S412 transfer: all-multiplier circular observer rigidity on even punctured cores

Source: [opus July 19 S412](https://github.com/eliottcassidy2000/math/commit/bf7b729e730d35100de08d77bf1061ceeb0cee63). Extends our [all-K phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/e65341d651195fdbab052d71f2364040b10827de) (S411) and distinguishes the earlier GW tied observer from the untied off-grid branch. This is a theorem on a specified runner family, not general LRC or Hamilton extremality.

## Theorem
Let g=2h>=4, p the least prime not dividing g, K>=2 with 2K>p, r the representative 1<=r<g inverse to p modulo g, Q=Kg+p. The speed list is 1,...,g-1,g+1,Kg, and include root 0 for the circular observer. At the unique reflected off-grid maximizing time t=(r-1/Q)/g, the entire **labeled** observer tournament is independent of K (under the labels 0,...,g-1,A=g+1,B=Kg). Here the observer points v*t mod 1 and points an arc forward across a strictly shorter-than-half turn. There are no ties, including antipodes, and reflection reverses the whole observer.

Write s_j=r*j mod g in [0,g), and k=(pr-1)/g. The exact outdegrees are
```
d_j = h-1 + [j<h] + [s_j>=h] + [(s_j-r mod g)>=h]  (0<=j<g)
d_A = h+[r>=h],  d_B=h+[r<h].
```
The triangle deficit D below the maximum over all tournaments of order g+2 equals
```
D = 2 * #{ s in I : ps mod g >= h },
I = [r,h) if r<h; [0,r-h) otherwise.
```
These are integer intervals. In particular for p=3, D=0 for all K>=2. This proves the untied F3 nonmember observer has maximum triangle count (not just its clearance). For larger missing primes there are distinct deficit tiers. A further floor expression is
```
D/2 = sum_{l=k}^{(p-3)/2} (ceil((l+1)g/p)-ceil((lg+h)/p)), if r<h;
D/2 = sum_{l=0}^{k-(p+3)/2} (ceil((l+1)g/p)-ceil((lg+h)/p)), if r>h.
```
Empty sums are zero. For h>=p this vanishes exactly for k=(p-1)/2 or (p+1)/2; every nonempty band then has a multiple of p. Eg g=12 (p=5) gives D=0; g=24 gives 4; g=36 gives 8 independently of K>=3. Neither clearance alone nor the missing prime alone determines the deficit.

## Proof
The cited S411 result gives the maximizing time. Q is odd, and a=(rQ-1)/g is integral and coprime to Q by ga-rQ=-1. All marked labels are different in [0,Q), so there are neither coincident positions nor antipodal positions. The core positions (mod 1) are s_j/g-j/(gQ). A is r/g-(g+1)/(gQ), while B is (g-1)/g+p/(gQ). These are the exact lifted positions; the only core root that could lie on a wrap boundary is j=0, and it is at zero.

Core-core arcs use the circular difference of the s labels unless that difference is h, in which case the larger j lies just before the antipode when viewed from the smaller j, so the smaller j wins. Since r is odd, the antipodal partner is j+h modulo g. Core degree is therefore h-1+[j<h]. The added A beats precisely the h core labels with (s_j-r mod g)<h: at equal grid slot its perturbation is before the core, and at the opposite slot the displacement lies past the half-turn. The added B beats precisely the h core labels with s_j<h: at the predecessor slot of zero it sits just after the core, and at the half-turn boundary the perturbation places its outgoing arc just before the half-turn. Every off-boundary comparison is unchanged since j+p<Q and g+1<Q. Finally B-A=(g-1-r)/g+(p+g+1)/(gQ), with correction strictly between 0 and 1/g because p+g+1<Q (K>=2,g>=4), so A beats B precisely for r>=h. All arc decisions are independent of K, proving label rigidity.

The score formula now follows by adding the two extra arcs. Scores of A,B are h and h+1, while j in the core has one of h-1,h,h+1,h+2. The extremal triangle count at even order n is binom(n,3)-sum binom(d,2) at d in {(n-2)/2,n/2}; each of the extreme levels h-1 and h+2 contributes exactly one unit of deficit by the centered-square formula. The paired core indices j and j+h have complementary indicators in all three terms, so the extremes occur in equal numbers. For h-1 all three indicators vanish, i.e. j>=h,s_j<h,(s_j-r mod g)<h. Convert j=ps_j mod g and intersect the two half-grid intervals to obtain I. To obtain the floor sums, split ps into its bands [lg+h,(l+1)g). In the first case ps starts at kg+1 and ends at ((p-1)/2)g+h-p, so the eligible bands are precisely k through (p-3)/2. In the second case it starts at 0 and ends at (k-(p+1)/2)g+h+1-p, giving bands 0 through k-(p+3)/2. If the sum is nonempty, its terminal full band indeed lies in the interval: p<h suffices immediately; more generally r and endpoint modular constraints mean a full band is liable to truncate if h<p, but then the final endpoint lies less than one p-spaced lattice point from the relevant band edge, and no missing multiple can arise. Explicitly, the upper bound on s is h-1 or r-h-1; the final band's right endpoint is <=ph-h or p(r-h)-(h+1), respectively. Thus even if h<p the next possible integer s at or above the excluded endpoint lies strictly past that band. Counting multiples p gives the displayed ceiling differences. For p=3 k is 1 or 2 and both sums empty. If h>=p all nonempty bands have positive count.

## Exact replay (Python)
```python
from math import gcd
from fractions import Fraction
def prime(p): return p>=2 and all(p%d for d in range(2,p))
checks=0
for g in range(4,301,2):
    h=g//2
    p=next(p for p in range(3,g+2) if prime(p) and g%p)
    r=pow(p,-1,g); k=(p*r-1)//g
    I=range(r,h) if r<h else range(0,r-h)
    D=2*sum(p*s%g>=h for s in I)
    ls=range(k,(p-1)//2) if r<h else range(k-(p+3)//2+1)
    def ceildiv(a,b): return (a+b-1)//b
    assert D==2*sum(ceildiv((l+1)*g,p)-ceildiv(l*g+h,p) for l in ls)
    saved=None
    for K in range(2,16):
        if 2*K<=p: continue
        Q=K*g+p; a=(r*Q-1)//g
        V=list(range(g))+[g+1,K*g]
        pos=[v*a%Q for v in V]
        adj=[[0<2*((y-x)%Q)<Q for y in pos] for x in pos]
        if saved is not None: assert adj==saved
        saved=adj
        d=list(map(sum,adj))
        assert d==[h-1+(j<h)+(r*j%g>=h)+((r*j-r)%g>=h) for j in range(g)]+[h+(r>=h),h+(r<h)]
        assert sum((2*x-g-1)**2 for x in d)-(g+2)==8*D
        checks+=1
print(checks) # 2024
```
The exact degree/deficit comparisons were replayed with integer JS over these 2,024 boards; no computational assumption enters the proof.

Archive lenses: [HYP-3093 permanent antipodal ties](https://github.com/eliottcassidy2000/math/commit/1b42b5a0cb01137bfa0cc827fde347540c53c94e), [one tie destroys completeness-based Hamilton gaps](https://github.com/eliottcassidy2000/math/commit/a90d79e8faa6103edd6c423b6f9a78fe845cd246), [two-shore score incidence](https://github.com/eliottcassidy2000/math/commit/8e26daad21542d47efe901aa75009ad43e21457d). The companion [Cauchy self-converse flip result](https://github.com/eliottcassidy2000/each-problem/commit/6df312af52913c59f4e8cf1204c0de321f230bc9) similarly distinguishes score-neutral moves from actual class changes: here the entire orientation is fixed while clearance varies with K.
