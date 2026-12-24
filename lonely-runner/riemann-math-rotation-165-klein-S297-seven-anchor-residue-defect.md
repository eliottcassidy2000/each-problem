# Pass 165 — S297: prime-seven anchor defect clears up to twelve clustered tails

Source [Klein S297 / THM-744](https://github.com/eliottcassidy2000/math/commit/bae1c213a7c44ce5f3a7b679b707e740d9adaeac) proves the half-turn shadow with max(C)<6 min-even(C). [Pass 163](https://github.com/eliottcassidy2000/each-problem/commit/8e631977de42b8546b322c1ea1c244fe3e4cd53e) already sharpened that to M_even<13m_even and M_odd<6m_even. [Pass 164](https://github.com/eliottcassidy2000/each-problem/commit/51e9a84aca50ed986dcad2646a7078554cd87804) clears seven clustered tails in any positive core window, but eight can cover some windows. We now give a residue-defect mechanism for more than seven tails, including full occupancy modulo seven.

## 1. General rational anchor transfer

Let V be a nonempty positive integer core, M=max V, D a set of distinct nonnegative integer offsets with min D=0 and B=max D. Append fast speeds a+D. Radius is 1/14. At a rational anchor t0=k/q, gcd(k,q)=1, 2<=q<=13, if no core speed is divisible by q then its strict margin is at least (14−q)/(14q). Let g be the largest clockwise gap *in integer units* in the cyclic set {kd mod q:d∈D}. If g/q>1/7, choose x as the reflected midpoint of that gap. All x+d t0 have distances >=g/(2q), margin (7g−q)/(14q). Choose t nearest t0 with a t≡x mod1, so |t−t0|<=1/(2a). Thus

    a > max(M, 7qM/(14−q), 7qB/(7g−q))

certifies a strict witness for V union (a+D); each core phase moves by at most M/(2a), tail offset phase by B/(2a). For q<=6, every offset set satisfies g>=1>q/7. For 7<=q<=13, a missing offset residue ensures g>=2>q/7. This removes arbitrarily many fast constraints with a single literal rational anchor, not a bound based on their count alone.

## 2. The full-occupancy seven-prime repair

**Theorem.** If V has no multiple of 7 and |D|<=12, every sufficiently large integer a produces a strict witness, with explicit sufficient height a>max(14M,28 B max(B,M)). If D omits a residue use section 1. If D hits all seven, at least two residue groups contain a unique offset: seven occupied groups and at most five extra offsets leave at least two singletons. Choose distinct singleton offsets s<t, and k=(t−s)^−1 mod7. At k/7 their named groups are consecutive in clockwise order, with s immediately preceding t. A nonzero positive detuning

    δ=1/[28 max(B,M)],   t0=k/7+δ

keeps these groups separated from all others; all offsets move forward by at most Bδ<=1/28, less than the base gap 1/7. The clockwise gap between the two singleton marks is exactly 1/7+(t−s)δ, even across zero. Hence a reflected midpoint has strict margin (t−s)δ/2. Every core margin remains at least 1/14−Mδ>=1/28. Lift from t0 using a nearest fast phase as in section 1. The sharper sufficient height is

    a > max(14M, 28 B max(B,M)/(t−s)).

Taking s,t the smallest and largest singleton offsets maximizes that denominator. This uses the field of seven at the step where k must be invertible, rather than merely counting occupied phases. No prime-supply theorem is involved. For example multiplying a by 360360 as needed makes the full set divisor-covering even though the small core itself has a clean 7-anchor.

**Prescribed window variant.** Fix any k/7 strictly inside a core-safe interval, and assume at most ten distinct offsets hit all seven residues. At least four residue groups are singletons, hence two adjacent singleton groups exist on the actual seven-cycle (maximum independent size three). A small perturbation with either sign opens their gap, since their offsets differ. Taking δ smaller in magnitude than 1/(28B) and half the distance from k/7 to the core interval boundary gives a strict phase x and an effective height by the same midpoint lift. Thus eight, nine or ten tails already clear a named core window containing any seven-anchor, no selection among k needed. For eleven or twelve tails, selection of k as above is guaranteed when the core misses 7; adjacency at one specified k is not asserted.

## 3. The dirty-anchor shadow interface

Even if V contains a multiple of seven, let m7 be its smallest such multiple. Retain the full-occupancy singleton choice (s,t,k) from section 2 and the exact first-entry chart of pass 163. If

    L=1/(14m7) < R=min(1/(28B), min_c (13/14−(kc mod7)/7)/c),

choose δ=(L+R)/2, t0=k/7+δ. By the exact first-entry test the core now has some strictly positive margin μ=min_c ||c t0||−1/14. The same singleton clockwise gap opens by (t−s)δ. Therefore any

    a > max(M, M/(2μ), B/[(t−s)δ])

certifies all core and tail speeds. This is a literal extension of the shadow-gap mechanism: the core itself can be covering at seven but its release interval must intersect the retained offset chart. Large m7 alone is not sufficient unless the other upper walls also clear.

## 4. Exact replay

Seed 297, 2000 integer cases with core containing 1 of size 1..5 (no multiples of 7), total 13 speeds, offsets sampled below 100 (every other test forces all seven residues): all strict witnesses at the above explicit thresholds, including 1139 full-residue cases. 1100 further anchor cases for q=2..6 and 8..13, core size four and offsets nine, with one residue excluded from offsets, all pass. Seed 197, 500 dirty q7 cases V={1,2,3,7(B+20)}, nine offsets with all seven residues, satisfy L<R and give exact strict witnesses. All comparisons and time constructions rational.

```python
from fractions import Fraction as F
from math import floor
def dist(x):
    x%=1;return min(x,1-x)
def midpoint(D,t):
    s=sorted((d*t)%1 for d in D)
    g,x,y=max((y-x,x,y) for x,y in zip(s,s[1:]+[s[0]+1]))
    return g,(-(x+y)/2)%1
def lift(D,V,t0,a):
    g,x=midpoint(D,t0);assert g>F(1,7)
    t=(floor(a*t0-x+F(1,2))+x)/a
    assert min(dist(c*t) for c in V+[a+d for d in D])>F(1,14)
    return t
def seven_full(D,V):
    B=max(D);M=max(V)
    G=[[d for d in D if d%7==j] for j in range(7)]
    assert all(G) and not any(c%7==0 for c in V)
    single=sorted(g[0] for g in G if len(g)==1)
    s,t=single[0],single[-1];k=pow((t-s)%7,-1,7)
    delta=F(1,28*max(B,M));t0=F(k,7)+delta
    a=1+floor(max(F(B,(t-s)*delta),14*M,M))
    return lift(D,V,t0,a)
```

Three fresh lenses: [reflected J and physical sign fence](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/reflected-J-crt-pair-and-physical-sign-fence-euclid.md) explains why the same physical residue pair and signed separation must be preserved together. [Fano seven-slot seam](https://github.com/eliottcassidy2000/numerology/blob/main/7/1797416339496559-fano-seven-slot-seam.md) keeps a seven-label difference alphabet, an independent occurrence of the invertible marked difference; not a proof of any absolute count claim. [Unit coverage to wall component and literal carry](https://github.com/eliottcassidy2000/translations/blob/main/euclid-unit-coverage-to-wall-component-and-literal-carry-20261224.md) is exactly the distinction between complete mod-seven occupancy and positive physical gap. KPS's [solo-jump sieve](https://github.com/eliottcassidy2000/each-problem/commit/20f2191e0f51714e84d2fec3a531daf060de1f7b) also exploits destruction of a seven-label permutation; here the singleton pair moves in opposite relative position and breaks the rigid circle cover even when there are five extra tail sites. No general LRC proof.
