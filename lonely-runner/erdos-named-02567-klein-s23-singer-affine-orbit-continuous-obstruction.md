# A perfect Singer design is not a tight continuous runner carrier

Named transfer 285/5399, zero-based index 2567, klein:2026-06-29:S23. [Source HYP-3705](https://github.com/eliottcassidy2000/math/commit/615e60b9417c216dd2adfe599c6bc4ffd6d3793a). The identity n/Φ₆(n)≥1/n is correct; it supplies no continuous optimality. Here is an exact hostile test of the proposed Singer bridge, with all affine presentations of one specific perfect design.

## Exact finite witness
Take F_13[x]/(x³−2), a field since 2 is not a cube in F_13. The element 7+x has order 2196 (check its 2196th power and the exponents 2196/2, /3, /61). The trace-zero quotient points give the following set D⊂Z/183:
    4,7,32,50,52,61,85,91,101,108,122,123,127,135.
Its 14·13=182 ordered nonzero differences are each distinct modulo 183. This can be verified directly without the finite-field construction. Thus its translates form a symmetric (183,14,1) design and every affine unit presentation aD+c retains the exact design, full autocorrelation and all nonzero Fourier squares 13.

Use the canonical positive representatives 1,...,183 of each affine presentation as actual runner speeds. Let M(S)=max_{t∈[0,1]} min_{s∈S}||st||. **Among the 7320 distinct positive speed sets in this orbit, the exact minimum M is 24/169 (unique speed set), and maximum is 46/167 (unique speed set).** Minimizer a=10,c=60:
    9,11,14,31,42,49,55,100,121,129,130,155,178,182
with t=50/169. Maximizer a=7,c=144:
    2,7,10,22,49,83,90,118,119,128,142,168,172,174
with t=57/167. In particular all these canonical lifts are strictly above 14/183, the archived numerical floor, when interpreted as M. This is not a census of every nonisomorphic projective plane or every possible speed lift.

There are exactly 560 presentations with 0 in the residue set (speed 183); on the entire 183-grid they have M_grid=0, although actual M>0. The maximum grid score numerator over the orbit is 30 out of 183. Thus even the full difference set does not identify grid feasibility, much less continuous extremality. The projection lost both the named location of the zero residue and the actual speed heights. A projective-plane covering number in an abstract pair universe is not the continuous LRC quantity.

## Exact replay (Python, integer-only)
The piecewise-linear lower envelope of the distance-to-integer functions has any positive maximum at the intersection of an ascending and a descending linear segment (allow the same speed for its own cusp). Hence a maximizer can be taken at t=h/(s_i+s_j), after reflection 0≤t≤1/2. The following exhaustive loop compares integer cross products, never estimates maxima by numerical sampling.

```python
from math import gcd
v=183
D=(4,7,32,50,52,61,85,91,101,108,122,123,127,135)
assert sorted((x-y)%v for x in D for y in D if x!=y)==list(range(1,v))
boards={tuple(sorted((a*d+c)%v or v for d in D))
        for a in range(1,v) if gcd(a,v)==1 for c in range(v)}
assert len(boards)==7320
def read(S):
    bn,bd=0,1
    for den in {a+b for a in S for b in S}:
        for h in range(1,den//2+1):
            m=den
            for a in S:
                z=a*h%den
                m=min(m,z,den-z)
                if m*bd<=bn*den: break
            if m*bd>bn*den: bn,bd=m,den
    g=gcd(bn,bd)
    return bn//g,bd//g
from fractions import Fraction
lo,hi=Fraction(1),Fraction(0)
L,H=[],[]
gridzero=0
for S in boards:
    z=Fraction(*read(S))
    if z<lo: lo,L=z,[S]
    elif z==lo: L.append(S)
    if z>hi: hi,H=z,[S]
    elif z==hi: H.append(S)
    if v in S: gridzero+=1
assert lo==Fraction(24,169) and len(L)==1
assert hi==Fraction(46,167) and len(H)==1
assert gridzero==560
```
I ran the equivalent integer within-set candidate scan in JavaScript on all 7320 distinct sets; cross-set fractions are also separated since denominators≤366, and the extremal comparisons can be replayed exactly as above.

## All-height obstruction
Given *any* distinct positive canonical lift S of any design modulo v, put S_L={L+s:s∈S} for multiples L of v. Its residue design and every v-grid score remain identical. At t=1/(2L+s_min+s_max), its minimum distance is (L+s_min)/(2L+s_min+s_max), tending to 1/2. Hence no function of the unmarked difference-set design, even supplemented with the full grid score deck, recovers actual M. This extends the [peer AP residue-register failure](https://github.com/eliottcassidy2000/each-problem/commit/b3e9a514141beddb71e1ee07e5a01d1f627d0474) from interval to perfect Singer patterns. It does not disprove a one-sided lower bound for arbitrary runners using other hypotheses.

## Cross-topic mechanisms
- [Seven-adic phase and size distinction](https://github.com/eliottcassidy2000/math/commit/1ac8fdfe856e1fccef92632361404b71106f9da3): local equioscillation requires a separate global read.
- [A primitive polynomial Smith remainder](https://github.com/eliottcassidy2000/math/commit/084fe644370fd8cc2e530d2243d701eec0bfe2c1): a residue degree can determine the unit slots but loses metric height.
- [A000568 q-Burnside and Fibonacci ring](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c): a group orbit count is exact in its own carrier, not an extremum in a different ambient space.

Open bridge: do any physically realizable covering-min certificates force a design-shaped carrier *and* a height-sensitive inequality? The projective design construction alone does not enforce such a certificate. No general Lonely Runner proof.
