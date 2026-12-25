# Transfer 400 — exact full-ladder resonance aliases and the 180180 conductor

Source: [opus S326, THM-894](https://github.com/eliottcassidy2000/math/commit/257dc20c1936f9812d8a1247ebc92561f1511ee8). The archived eight-family resonance excess is a numerical ranking within that battery, not an extremal theorem. Its Kikuchi/even-cover reflection proposes higher overlap tensors as the next rung and properly does not transfer a hypergraph Moore bound to LRC. We test what the *entire* fixed-radius overlap ladder can recover.

## 1. Exact spectral counterexamples

At radius 1/13 let B_a={t∈R/Z: ||at||<1/13}, with Haar measure μ. Write p=2/13 for the common bad mass. The symmetric resonance matrix R_ab=μ(B_a∩B_b) is a genuine positive semidefinite Gram matrix. The [pair formula](https://github.com/eliottcassidy2000/each-problem/commit/fcdaa8c52b75eca051cb7f7435d60df2d3f41b6d) for reduced coprime speeds i,j has

    R_ab = (4ij+x²−13x−y²+13y)/(169ij),
    x=(j−i) mod 13, y=(j+i) mod 13.

Thus two distinct speeds have exactly independent indicators iff their 13-adic valuations differ: in reduced terms the correction vanishes iff x=y or x+y=13 (including x=y=0), equivalently 13 divides i or j. In particular **every {1,...,12,13m} has the identical entire named matrix as the tight AP {1,...,13}**. Every spectral invariant, not merely the Perron excess, is constant on this infinite ladder. Its maximin M is not constant. The archive already records the equioscillating ladder [in S317](https://github.com/eliottcassidy2000/math/blob/edf704f2a2241f045264b06090cde4d00a2ba139/07-reflections/why-the-covering-minimum-is-14-over-183.md); the new conclusion is exact blindness of the spectral coordinate.

There is a stronger refutation of global AP maximal excess: the primitive set {1,...,12,110} has M≥1/13 by t=1/13, while its excess exceeds 103/100, whereas AP13's excess is below 103/100. Certified by twelve rational positive power iterations and the Collatz–Wielandt min/max ratios, no floating point needed. Approximate bounds are [1.03184660,1.03184800] vs [1.02930580,1.02930738]. This does not contradict the original *eight-family* ranking.

## 2. Whole marked Boolean law, not just a tensor level

Let U={1,...,12}, L=lcm(U)=27720 and D=13L=360360. For a new q>12, the following are equivalent:

* B_q is independent of the entire named vector (1_B1,...,1_B12);
* q is a multiple of 180180 = D/2.

This is exact, including necessity. Consequently every full joint atom probability of the 13 named bad bits, and hence every fixed-radius mixed overlap of every order, agrees across the entire infinite progression q=180180k. In particular even a full-order Kikuchi-style read consisting solely of these overlap masses cannot recover the individual maximin.

Proof of sufficiency: the core atom intervals have boundaries at j/D. The mean-zero primitive of the single bad comb is periodic, and at phases 0 and 1/2 it is zero by reflection. If D/2 divides q then every old interval endpoint maps to 0 or 1/2 mod 1. Thus each individual interval has exactly p times its length in B_q, independently of the old bit mask. More generally for any finite positive integer core C and radius 1/m with integer m>2, taking q divisible by m*lcm(C)/2 when this is integral (or the full m*lcm(C)) gives this intervalwise independence. Repeatedly adjoining such speeds can produce arbitrary additional independent Bernoulli bits without requiring the speeds themselves to be independent.

Necessity here: already independence from B_1 requires 13|q by the pair formula. Write q=13h. The remaining atom discrepancies times the common positive denominator depend only on h mod L. For a cut r/D in [0,1], define

    F(r)=13(min(r,L)+max(0,r−12L))−2r,  0≤r<D,

extended periodically. This is 13D times the mean-zero single-comb primitive at r/D. For a core atom of mask σ, let its boundary row be Σ c_r [r], with +1 at right and −1 at left interval ends. Its discrepancy from independence, multiplied by 13Dq, is exactly Σ c_r F(qr mod D). The six named mask rows suffice to leave h≡0 mod 13860. They are listed as (mask; interval pairs in numerator units D):

    2730: (177870,182490)
    2047: (2310,2520),(357840,358050)
    1023: (2520,2772),(357588,357840)
     511: (2772,3080),(357280,357588)
     255: (3080,3465),(356895,357280)
     127: (3465,3960),(356400,356895)

The surviving h residues after each exact test are respectively 4620,420,84,28,14,2; the last two are 0 and 13860. These are genuine full atom masks, not selected artificial intervals. The following independent integer replay generates all boundaries and atom rows, and certifies exact necessity over the complete finite conductor. The 145 elementary intervals group into 52 realized masks.

```python
from math import lcm,gcd
from collections import defaultdict,Counter
from fractions import Fraction as F
L=lcm(*range(1,13));D=13*L
cuts=sorted({0,D}|{k*L//v for v in range(1,13)
                    for k in range(13*v+1) if k%13 in (1,12)})
atoms=defaultdict(Counter)
for a,b in zip(cuts,cuts[1:]):
    mask=sum(1<<(v-1) for v in range(1,13)
             if min(v*(a+b)%(2*D),-v*(a+b)%(2*D))<2*L)
    atoms[mask][a]-=1;atoms[mask][b]+=1
assert len(cuts)-1==145 and len(atoms)==52
def f(r):
    r%=D
    return 13*(min(r,L)+max(0,r-12*L))-2*r
alive=list(range(L));sizes=[]
for mask in (2730,2047,1023,511,255,127):
    row=[(r,c) for r,c in atoms[mask].items() if c]
    alive=[h for h in alive if sum(c*f(13*h*r) for r,c in row)==0]
    sizes.append(len(alive))
assert sizes==[4620,420,84,28,14,2] and alive==[0,13860]
# Independent spectral excess certification.
def rho(a,b):
    if a==b:return F(2,13)
    g=gcd(a,b);i,j=sorted((a//g,b//g))
    x=(j-i)%13;y=(j+i)%13
    return F(4*i*j+x*x-13*x-y*y+13*y,169*i*j)
def excess_bounds(S):
    R=[[rho(a,b) for b in S] for a in S]
    mean=sum(map(sum,R))/len(S);u=[F(1)]*len(S)
    def mul(v): return [sum(a*b for a,b in zip(row,v)) for row in R]
    for _ in range(12):u=mul(u)
    z=[a/b/mean for a,b in zip(mul(u),u)]
    return min(z),max(z)
assert excess_bounds(list(range(1,14)))[1]<F(103,100)
assert excess_bounds(list(range(1,13))+[110])[0]>F(103,100)
```

## 3. Maximin strictly changes on the full-law alias progression

For q a multiple of 13 with q≥169, the archived equioscillation formula is exact:

    M({1,...,12,q}) = q/[13(q+1)].

Independent proof for this range: t_*=q/[13(q+1)] equals 1/13−ε with ε=1/[13(q+1)]. Since all 1≤j≤12 give jt_*∈[t_*,1−t_*], the core is safe there; also q t_*≡−t_* mod1. For any t with core margin ≥t_*, the 13 points 0,t,...,12t have every cyclic gap ≥t_* (each pair difference is one of the named speeds). Thus the kth point in sorted circular order is within 12ε of k/13. In particular t is within |δ|≤12ε of some a/13. If a=0 or 13 the core margin is too small, since 12ε<t_*. Otherwise some core speed j∈[1,12] has ja≡−1 or +1 mod13, choosing the one whose distance decreases in the direction δ. The bound 12|δ|≤144ε<1/13 prevents crossing zero, so its margin is at most 1/13−j|δ|≤1/13−|δ|. Meanwhile ||qt||≤q|δ| since q a/13 is integral. Optimizing the minimum gives exactly t_*. For t with smaller core margin there is nothing to prove. This establishes the asserted strict change along q=180180k without relying on any unverified global covering-minimum extrapolation.

A marked interval endpoint or actual phase-resolved comb count is a different observable. It would distinguish q; no increase in the order of *unmarked time-integrated, fixed-radius* overlap tensors can do so here. The full law at another radius need not agree. This result is an obstruction to a proposed reconstruction coordinate, not to a certificate of positive good mass at a fixed radius.

## 4. Active archive transfer lenses

* [Residue aliases versus exact integer return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md): a finite modular coincidence becomes an exact equality only after the observable is specified. Here the atom boundary primitive makes the 180180 residue condition a real equality of probabilities, not equality of the times or speed vectors.
* [Numerology 13: equioscillating S317 ladder](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md), [pinned proof trail](https://github.com/eliottcassidy2000/math/blob/edf704f2a2241f045264b06090cde4d00a2ba139/07-reflections/why-the-covering-minimum-is-14-over-183.md). The numerator-one equioscillating gap survives when the entire fixed-radius law erases the ladder height.
* [Translations: quadratic signed register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) and [quaternionic A5 switching obstruction](https://github.com/eliottcassidy2000/math/commit/e4301dff8140d3547689564475b3523b0880c558): quadratic observables there recover particular root counts but not arbitrary permutation characters. The present blindness persists to *all* orders of the specified observer. No Frobenius or GRH inference.

Peer parallel: the [one marked n-primary DRT kernel](https://app.slack.com/archives/C0CR5PHT4LR/p1798241205136759) loses only one global converse bit, and [proper primary trade-distance law](https://app.slack.com/archives/C0CR5PHT4LR/p1798241312989229) retains a local error correction budget. The fixed-radius LRC observer instead loses infinitely many heights even after *every* joint moment. Could a second radius chosen adaptively, or a single named phase interval, provide a comparably sharp inverse? The unrestricted LRC(14), Erdős151 and other global targets stay open.
