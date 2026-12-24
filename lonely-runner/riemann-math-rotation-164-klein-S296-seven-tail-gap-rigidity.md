# Pass 164 — S296: seven-tail middle transfer via gap rigidity, and no bounded-wrap shadow bank

Source [Klein S296](https://github.com/eliottcassidy2000/math/commit/a0419d22c1e0fe30e3d1b645ecdc5ad15b2c7b67), AP shadow gaps. For reduced k/q, q<=13, absence of a multiple of q is equivalent to a strict anchor witness; at q=14 one gets a weak witness, possibly exact boundary. This arithmetic does not prove the claimed covering rigidity. Instead the following resolves a new large-base cluster stratum: seven fast runners, beyond the six-tail Bonferroni cutoff.

## 1. Seven-phase packing stability

Let D={d_1,...,d_7} be seven distinct nonnegative integer offsets with min=0, max=B. For t real, let g_1,...,g_7 be the circular gaps in sorted phase list d_i t modulo 1, retaining multiplicities (zero gaps allowed). Their sum is one. Write p=1/7. The strict good x-length for all seven shifted phases is

    S(t)=Σ(g_i−p)_+=Σ(p−g_i)_+.

The sum equality holds because seven intervals have total uncapped length one. Every oriented circular distance between two named phases is a sum of consecutive gaps. Its deviation from the corresponding integer multiple of p has absolute value at most S(t), because the total positive and negative deviations of all gaps each have magnitude S(t). In particular

    S(t) >= dist(B t, (1/7)Z) = ||7 B t||/7.

When S>0 at least one gap is below p, so some gap has excess at least S/6. Its reflected midpoint is an x-phase keeping all seven x+d_i t at distance at least 1/14+S/12. This is a marked packing-stability bound: exact coverage by seven equal arcs requires all gaps exactly 1/7, hence genuinely equally spaced phases. It is not merely a pairwise overlap estimate.

## 2. Physical transfer into any prescribed strict core interval

Let J=(L,R) have width W>0. In its central half choose t0 maximizing dist(Bt,(1/7)Z). Such a point is a half-lattice location if present, otherwise an endpoint of the central half (all rational when J is rational). The supremum over an interval of length BW/2 is at least

    δ=min(BW/4,1/14)>0.

By section 1 select a reflected gap midpoint x0 with all seven distances at least 1/14+δ/12. Choose t nearest t0 with a t mod1 = x0. Then |t−t0|<=1/(2a). For a>2/W this lies in J. Each physical speed a+d_i has phase x0+d_i t differing from x0+d_i t0 by <=B/(2a). Consequently

    a > max(24/W,84B)

suffices for a strict simultaneous witness in J. Indeed this inequality ensures a>6B/δ, as well as the interval containment. This direct selection uses one fast phase and preserves all other offsets; no equidistribution or lower-runner conjecture is required.

**Thirteen-speed corollary.** Suppose V consists of any six positive core speeds (including 1 if using S296's formulation) and seven tail speeds a+D, distinct from the core. By the union bound, the core good measure is at least 1/7. Each speed c has c circular bad components; their union has at most Σ c components and its strict complement has at most that many intervals. Thus a strict interval of width W>=1/(7Σ_core c) exists, wholly in the middle if 1 is included. Consequently

    a > max(168 Σ_core c,84 B)

certifies strict loneliness of all 13 speeds. This extends the simultaneous seven-tail branch with arbitrary offset patterns of sufficiently small relative width, not just an AP block. It does not assume or prove the full 13-speed conjecture. If the core already has an explicit wider safe interval, use that instead.

**The seven vs eight boundary is literal.** For eight offsets D={0,...,7}, every t in the open interval (6/49,1/7) has all circular gaps max(t,1−7t)<1/7. Hence no x is safe there, regardless of a, for this eight-runner block. The theorem cannot be extended to eight arbitrary offset phases in every prescribed window. This is not a counterexample to global LRC.

## 3. Bounded later-entry flags cannot solve the whole residual

The previous [first-entry bank](https://github.com/eliottcassidy2000/each-problem/commit/8e631977de42b8546b322c1ea1c244fe3e4cd53e) fails on V_N={1,3,...,13,N}, N multiple 360360, even though explicit strict witnesses exist. The same family defeats any fixed K budget of forward/backward wraps per speed on anchors of denominator q<=13. At every such anchor there is a core multiple c<=13 (q>=2); to be strictly safe its displacement must satisfy |Δt|>1/(14c)>=1/182. Since N is divisible by every q, its phase has traversed more than N/182−1 full periods. Taking N>182(K+1) defeats all bounded-wrap charts. Hence later-entry flags must be compressed by a periodic representation or physical block jump, not enumerated with a uniform finite wrap depth. In contrast, the seven-tail transfer above constructs such a jump from one phase explicitly.

## 4. Exact rational replay

1,800 seeded windows and seven-offset sets (span below 150) with a=1+floor(max(24/W,84B)) all gave strict rational witnesses. An additional 240 random six-speed cores including runner 1 (speeds <=54) were paired with seven-offset tails (span <=54) at a=1+max(168Σcore,84B); exact endpoint sweeps found a core interval of the required width, and every constructed phase passed all 13 inequalities. Seed 296. The gap-selection routine:
```python
from fractions import Fraction as F
from math import ceil,floor
p=F(1,7);r=F(1,14)
def dist(x):
    x%=1;return min(x,1-x)
def choose(D,L,R,a):
    W=R-L;B=max(D);assert min(D)==0
    l=L+W/4;h=R-W/4
    k=ceil(7*B*l-F(1,2));q=F(2*k+1,14*B)
    t0=max([l,h]+([q] if l<=q<=h else []),key=lambda t:dist(7*B*t))
    delta=dist(7*B*t0)/7
    assert delta>=min(B*W/4,F(1,14))
    s=sorted((d*t0)%1 for d in D)
    gs=[(y-x,x,y) for x,y in zip(s,s[1:]+[s[0]+1])]
    assert sum(max(F(0),g-p) for g,_,_ in gs)>=delta
    g,x,y=max(gs);assert g-p>=delta/6
    phase=(-(x+y)/2)%1
    j=floor(a*t0-phase+F(1,2));t=(j+phase)/a
    assert L<t<R and min(dist((a+d)*t) for d in D)>r
    return t
```

Three fresh lenses: [joint wedge/circular component credit](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/joint-wedge-owner-phase-component-credit-euclid.md) treats the exact survivor and not only marginal mass; our deviation identity keeps consecutive named gaps. [7 as Fibonacci branch phase and Heawood torus face count](https://github.com/eliottcassidy2000/numerology/blob/main/7/fibonacci-phase-floor-versus-Heawood-torus-faces.md) distinguishes a sevenfold affine clock from a rotation-system count; the equality configuration here is a literal seven-phase lattice. [Gilbreath two-boundary arrival marks](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-sign-source-to-two-boundary-arrival-chart.md) suggests naming the two physical endpoints of a necessary separation rather than only a support count. [Fermat's four center redundancy](https://github.com/eliottcassidy2000/each-problem/commit/9bf0be8e5c0741bac53407b0ffbf828f210d52c1) asks how later-entry certificates remain physically eligible. The bounded-wrap impossibility above answers one version, while the constructive gap jump avoids enumeration. Can more than seven tail phases clear a core window using a nontrivial constraint on their offset residues? The eight-phase obstruction shows the need for such a constraint.
