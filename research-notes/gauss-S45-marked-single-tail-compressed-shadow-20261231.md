# Marked single-tail theorem and the compressed S45 shadow

Status: unconditional for a fixed finite core; exact all-height law for one special core. Does not close general LRC or the compressed covering leaf.

Archive source: [mac-mini S45](https://github.com/eliottcassidy2000/math/blob/1d0f86fb3416d2dfd92e33173a051ba76ca56c34/agents/broadcast/MSG-1679-from-mac-mini-2026-07-04-mac-mini-2026-07-04-s45-domin.md) distinguishes the dominant 182 well from the compressed 84 well, but only samples the latter. Peer [S596](https://github.com/eliottcassidy2000/proven-conjectures/commit/eaf86f0019366a2b73cfb66ec330f4b4b3e57cc0) asks for a marked peak explanation of tight-core survivors. Its range extension through 50 is separate. Other lenses: [THM-618 killer offset](https://github.com/eliottcassidy2000/math/commit/818221eed823e92c9bf1a38a3759b14e9c9bb06d); [reciprocal supports and Kakeya](https://github.com/eliottcassidy2000/math/commit/887185a9a13d22ca4b278544207c473026e599fb) (preserve support pieces rather than mass); [low-anchor reflection](https://github.com/eliottcassidy2000/math/commit/860afcb5c784efc97fbf7d4c6fe4dc7fc2ef9140) (directional threshold shifts); [cumulative vs per-pattern](https://github.com/eliottcassidy2000/math/commit/eccd4d8585ed9f42123d3b2426af1a4fbc0f14d4) (retain actual marks).

## Exact compressed single-tail solver

Write f(t)=min_{v in V} ||vt|| on [0,1/2]. Obtain an affine partition using denominators 2v and v+w, |v-w| for distinct members v,w. Indeed a tent changes branch only at j/(2v); equality of two signed affine branches has denominator v+w or |v-w|. On every nondegenerate subinterval f is affine with nonzero slope ±h, h in V. Orient each piece from its higher endpoint x toward its lower endpoint, t=x+σu, 0≤u≤L, σ=±1, so f=M-hu.

For N>max V the maximum of min(f,||Nt||) on each such piece can be found from two endpoints and at most one new candidate:
* If ||Nx||≥M the maximum is M at x.
* Otherwise let θ be the signed representative of σNx modulo 1 in (-1/2,1/2), so |θ|<M. The first intersection on the piece is at u=(M-θ)/(N+h), if this is ≤L. Its value is M-hu.
* If that intersection is beyond L no interior maximum can exceed the endpoints.

Proof: before the first intersection the signed phase θ+Nu stays between the moving walls -(M-hu) and M-hu. The lower wall cannot catch it because N>h. The rising phase reaches the upper wall at the stated u without wrapping, since M≤1/2. Before this point ||Nt||=|θ+Nu| is convex, so its maximum is at an endpoint; after it f is decreasing, bounding every later value by the intersection. When the intersection lies beyond L the same convexity controls the entire piece. Thus the *entire* augmented maximum is the maximum of a finite bank of rational candidates, independent in size of N. The slope, direction, endpoint phase and affine length are the complete marked records; a scalar peak height alone is not sufficient.

Corollary: on a fixed core, for sufficiently large N in a residue class modulo the lcm of global peak denominators, only global peak neighborhoods matter. If some global peak survives, the maximum is unchanged. Otherwise, for each global peak x and its two outward slopes h_σ, the local candidate loss is h_σ(M-θ_σ)/(N+h_σ), θ_σ= signed(σNx). Take the least loss. To justify eventuality choose fixed disjoint neighborhoods in which the two affine branches hold; the complement is compact and bounded strictly below M. All the first-crossing shifts tend uniformly to zero. In the full-clock class (N divisible by every peak denominator), θ=0 and the eventual exact law is M N/(N+h_min), where h_min is the smallest outward slope among global peaks. This is a marked-reflection and actual-height statement, not a density estimate.

## Complete law for the S45 compressed shadow

Let B={1,...,11,13} and X≥12 not in B. Then

* if 12 does not divide X: M(B∪{X})=1/12;
* if X=12 or 24: M(B∪{X})=1/14;
* if 12 divides X and X≥36: M(B∪{X})=X/[12(X+5)].

In particular on the actual one-lcm-down covering ladder X=84m, the minimum is uniquely X=84, exactly 7/89; compressed X≤169 leaves X=84,168 with values 7/89,14/173. This is a proof on this one core, not a claim that every compressed covering family has that bound.

Proof: the core has maximum 1/12 by the consecutive 1..11 bound and t=1/12. If X is not a multiple of 12 this mark stays safe. For a multiple X>13, the only affine pieces that can exceed 1/14 on the half circle are:
```
[1/13,1/12]   slope +13
[1/12,1/11]   slope -11
[2/5,5/12]    slope +5
[5/12,3/7]    slope -7
```
All have high endpoint 1/12 and low endpoint zero; the rest have maximum ≤1/14, with equality at t=1/14. The finite claim has the exact rational replay below. All high endpoints are killed by the multiple of 12. The crossing rule bounds each piece by X/[12(X+h)], and h=5 attains the best of them (the shift 1/[12(X+5)] fits the piece). At X=24 this is below 1/14, which is attained at t=1/14 since ||24/14||=2/7. X=12 gives the consecutive 1..13 case (pigeonhole via 14 phase points). For X≥36 the five-slope value is strictly above 1/14. This proves the result.

For the peer exceptional V*={1,...,11,13,24}, the half-circle global peaks are exactly 1/14,3/14,5/14 with outward slope pairs (1,13),(5,9),(3,11). Full-clock tails have smallest binder 1, so the 15/211 at tail 210 is the same phenomenon as AP, not an anomalous new formula. An exact check at 420 gives 30/421.

## Rational replay for the finite cores

```python
from fractions import Fraction as Q
from itertools import combinations

def norm(x):
    r=x%1
    return min(r,1-r)
def f(V,t): return min(norm(v*t) for v in V)
def bank(V):
    d={2*v for v in V}
    for v,w in combinations(sorted(V),2):
        d.update([v+w,w-v])
    return sorted({Q(j,k) for k in d for j in range(k//2+1)})
def pieces(V):
    p=bank(V); out=[]
    for a,b in zip(p,p[1:]):
        va,vb=f(V,a),f(V,b)
        h=(vb-va)/(b-a)
        assert abs(h) in V
        if out and out[-1][-1]==h:
            out[-1]=(out[-1][0],b,out[-1][2],vb,h)
        else: out.append((a,b,va,vb,h))
    return out
def compact(V,N):
    assert N>max(V)
    ans=Q(0)
    for a,b,va,vb,h in pieces(V):
        ans=max(ans,min(va,norm(N*a)),min(vb,norm(N*b)))
        x,M,sgn=(a,va,1) if h<0 else (b,vb,-1)
        if norm(N*x)>=M: continue
        theta=(sgn*N*x+Q(1,2))%1-Q(1,2)
        u=(M-theta)/(N+abs(h))
        if u<=b-a: ans=max(ans,M-abs(h)*u)
    return ans
B=list(range(1,12))+[13]
P=pieces(B)
assert len(P)==54
high=[(a,b,h) for a,b,va,vb,h in P if max(va,vb)>Q(1,14)]
assert high==[(Q(1,13),Q(1,12),13),(Q(1,12),Q(1,11),-11),
              (Q(2,5),Q(5,12),5),(Q(5,12),Q(3,7),-7)]
assert f(B,Q(1,14))==Q(1,14)
assert compact(B,84)==Q(7,89) and compact(B,168)==Q(14,173)
V=B+[24]
P=pieces(V)
M=max(f(V,t) for t in bank(V))
assert M==Q(1,14)
marks=[(a,p,q) for (l,a,vl,va,p),(b,r,vb,vr,q) in zip(P,P[1:])
       if a==b and va==M]
assert marks==[(Q(1,14),1,-13),(Q(3,14),5,-9),(Q(5,14),3,-11)]
assert compact(V,210)==Q(15,211) and compact(V,420)==Q(30,421)
```

Independent hosted integer rational replay: 600 random fixed cores (2–9 sampled speeds, at most 26) and larger tails agreed exactly with the ordinary full augmented denominator bank. The 54-piece core, three V* marks, 210 and 420 values were separately computed. The proof does not use random checks for completeness.
