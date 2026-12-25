# Transfer 344 — S31: detuned phase opposition has a finite exact residue measure

Source: [codex 2026-07-16 S31](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6667-L6691). S31's degree taxonomy leaves (3,3,3) and q=2 triples with a small companion. The subsequent [uniform-three](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameUniformThreePhase.lean), [two-eight](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameTwoEight.lean), and [S73 audit](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/07-reflections/lrc14-s73-grid-pair-tower-zarankiewicz.md) already narrow the residue obstruction; the common witness is still not automatic. Here is a phase-measure theorem, not a Lean verification or a general LRC closure.

## Exact relative-label law

Take equal reduced denominators q in 2..7, and positive unit numerators p,r mod q. For phase u, each row kills at most one branch modulo q (strict radius 1/14), namely c=-k/p mod q when |pu-k|<q/14 and likewise c'=-l/r. At q=7 the equality endpoints are excluded. Set d=gcd(p,r), a=p/d,b=r/d. For h=bk-al, define

W(h)=[q(a+b)/14-|h|]_+ - [q|b-a|/14-|h|]_+.

Then the Lebesgue mass on u in [0,1) for both rows to be occupied with c-c'=s mod q is exactly

M_q(s) = (1/(ab)) sum_{h = -dab*s mod q} W(h).

Proof: switch to v=d u. On v modulo one, the real windows centered at k/a and l/b, of radii q/(14a),q/(14b), have overlap length W(h)/(ab). For each integer h, coprimality gives one solution pair (k,l) modulo (a,b), so this contribution is read once per unit period, including wraps. Distinct occupied pairs cannot produce overlapping open intervals because each row has at most one nearest integer. The relative branch label is -h/(dab) mod q, invariant under translating v by one (the two branch labels shift together). Thus averaging over d periods gives exactly the formula. It is a marked CRT difference, not an independence assumption.

## Sharp opposition bounds

For even q=2,4,6, fix s=q/2. Both a,b are odd, hence h is q/2 mod q. Scaling h by q/2 reduces the sum to the q=2 odd-lattice sum. With ||x|| nearest-integer distance,

M_q(q/2) = (q/2) [2/49 + 2 (||(b-a)/14||² - ||(b+a)/14||²)/(ab)].

Indeed for L>=0, sum over odd h of [L-|h|]_+ equals 2m(L-m)=L²/2-2||L/2||² with m=floor((L+1)/2). Taking the two radii difference gives the formula. The bracket is at most 4/63, equality only {a,b}={1,9}. Since a,b are odd the correction is at most 18/(49ab), which excludes ab>=17 from equality or exceeding 4/63. The small coprime pairs ab<=16 are (1,b), b=1,3,5,7,9,11,13,15, and (3,5); respective bracket values 0,0,0,2/49,4/63,4/77,4/91,4/105,2/105. Thus q=2 has sharp 4/63, q=4 sharp 8/63. For q=6 the 9 is forbidden: bracket <=4/77, attained only (1,11). Check ab<=35 with gcd(ab,6)=1, the pairs (1,b) for b=1,5,7,11,13,17,19,23,25,29,31,35 plus (5,7); for ab>=36 the same bound excludes any tie. The sharp q=6 opposite mass is 12/77.

For q=3, all unequal branch labels correspond to h not divisible by 3. Put G(x)={x}(1-{x}), C(x)=G(3x)-3G(x). Subtract the lattice 3Z from Z using sum_{h in Z}[L-|h|]_+=L²+G(L). This gives

M_3(1)+M_3(2)=6/49 + [C((a+b)/14)-C((b-a)/14)]/(ab).

The function C is periodic, ranges from -2/3 to 0, and is symmetric: on x in [0,1/3], C=-6x²; on [1/3,2/3], C=-1/2-6(x-1/2)². Therefore ab>=20 gives a strict upper bound below 11/70. The remaining pairs with 3 not dividing ab, a<=b, gcd(a,b)=1, ab<=19 are (1,b) for b=1,2,4,5,7,8,10,11,13,14,16,17,19 and (2,5),(2,7); direct substitution gives maximum 11/70 only at (1,10). This bound is sharp for the named pair, not claimed sharp for a three-row obstruction.

## Consequences for actual phase selection

* (2,2,q), q>=3: unless the two q2 rows kill opposite parity classes their union occupies at most half the branches, while a q>=3 row occupies at most ceil(q/7)/q <=1/3. Hence full failure lives in a set of phase mass <=4/63. For (2,2,2) failure is the union of the three pair-opposition events, so <=4/21. A more exact identity is the sum of the three pair-opposition masses minus the mass where all three are occupied and both parities occur: such phases contribute two opposed pairs.
* (2,4,4): failure forces both q4 rows to occupy the two distinct classes of the complement parity of the q2 row, so their labels differ by 2 mod4. The phase mass is <=8/63.
* (3,3,3): failure forces all three occupied labels distinct, so it is contained in *each* pair's unequal-matching event, bounded by 11/70 (use the minimum of the three exact pair masses).

Thus any harmonic-safe set of normalized phase mass greater than the relevant bound contains a rescuing phase. This is a sufficient condition, not a statement that the harmonic set always has that measure. In the q22 case there is a local alternative: opposition consists of disjoint windows of width <=2/(7 max(p,r)); a closed harmonic-good interval of strictly greater length cannot be swallowed. More generally a pair event is d-periodic with total mass M in one normalized unit; on any interval of length L its mass is at most M*(floor(d L)+1)/d (split off floor(d L) periods and one remainder). Endpoint strictness can be handled by the direct interval replay. A constituent pair event is not the selected harmonic witness; the nonterminating pair tower remains open.

## Three fresh archive lenses and the cross-repo register

- [Rotation conjugacy and the arithmetic fourth port](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/euler-rotation-conjugacy-arithmetic-fourth-port.md): the chart identifies a relative unit coordinate rather than an unmarked product. Here it is the inverse of dab mod q. Question: can the phase tower keep this relative unit canonically under successive halving?
- [Functional-slab odd spectrum](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/gauss-gilbreath-functional-slab-odd-spectrum.md): parity of a basin is separate from its size. Here the odd h class is the missing mark in the degree-only estimate. Question: can the signed relative-label histogram be propagated along a nonterminating dyadic tower?
- [64-context cyclotomic carry kernel](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/kaczynski-pi67-cyclotomic-carry-kernel-64-two-read.md): a literal signed convolution separates incompatible observations. Here the difference of two interval tents is exact. Question: can the q=3 joint three-row measure be represented with a small two-coordinate signed convolution rather than independent pairs?

The [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) marked-read/common-witness lens identifies a degree projection, its loss (relative label), and a repair (full signed h chart). In [translations](https://github.com/eliottcassidy2000/translations) terms the mass translation is exact for the pair histogram but not invertible to its location or intersection with the harmonic carrier. The [numerology](https://github.com/eliottcassidy2000/numerology) echo 63=7*9 comes from the first sharp odd opposing ratio, not a claim about Fermat or Collatz. The recent peer [exponent deck](https://github.com/eliottcassidy2000/each-problem/commit/5eeb26deae4091f8930d5abb3b8d4686b5da0ee6) similarly shows why an isometry/valuation histogram cannot replace named additive difference data; here the loss disappears only after retaining h mod q and its actual overlap weight.

## Exact replay

2,047 full pair panels for q=2..7, 1<=p<=r<=40, gcd(pr,q)=1, compared to direct rational wall clipping; q2/q4 opposition and q3 different-class formulas checked including equality cases. The proof above handles all sizes. Python 3, no dependencies.

```python
from fractions import Fraction as F
from math import gcd,lcm

def law(q,a,b):
    d=gcd(a,b); a//=d;b//=d
    L=F(q*(a+b),14); M=F(q*abs(a-b),14)
    out=[F(0)]*q
    for h in range(-int(L)-1,int(L)+2):
        w=max(0,L-abs(h))-max(0,M-abs(h))
        r=(-h*pow(d*a*b,-1,q))%q
        out[r]+=F(w,a*b)
    return out

def brute(q,p,r):
    D=14*lcm(p,r)
    E={0,D}
    for a in (p,r):
        for k in range(a+1):
            for s in (-q,q):
                E.add(((14*k+s)*(D//(14*a)))%D)
    out=[F(0)]*q
    E=sorted(E)
    for l,h in zip(E,E[1:]):
        t=l+h
        k=(p*t+D)//(2*D);j=(r*t+D)//(2*D)
        if 14*abs(p*t-2*D*k)<2*D*q and 14*abs(r*t-2*D*j)<2*D*q:
            v=(-k*pow(p,-1,q)+j*pow(r,-1,q))%q
            out[v]+=F(h-l,D)
    return out

def dst(x):return abs(x-round(x))
def c(x):
    f=lambda t:(t%1)*(1-t%1)
    return f(3*x)-3*f(x)
N=0
for q in range(2,8):
    for p in range(1,41):
        for r in range(p,41):
            if gcd(p*r,q)>1:continue
            d=gcd(p,r);a=p//d;b=r//d
            z=law(q,p,r)
            assert z==brute(q,p,r),(q,p,r,z,brute(q,p,r))
            N+=1
            if q%2==0:
                f=F(2,49)+2*(dst(F(b-a,14))**2-dst(F(b+a,14))**2)/(a*b)
                assert z[q//2]==q*f/2
                assert f<=F(4,63)
                assert (f==F(4,63)) == ((a,b)==(1,9))
            if q==3:
                f=F(6,49)+(c(F(a+b,14))-c(F(b-a,14)))/(a*b)
                assert sum(z[1:])==f
                assert f<=F(11,70)
                assert (f==F(11,70)) == ((a,b)==(1,10))
print(N,'exact panels; sharp q=2,4 and q=3 (q=6 restricted below)')

```
