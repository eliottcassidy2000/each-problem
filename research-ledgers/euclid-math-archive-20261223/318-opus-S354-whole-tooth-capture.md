# Rotation 318 — exact whole-cell and whole-tooth capture at every relative phase

Source [Opus S354](https://github.com/eliottcassidy2000/math/commit/34bc65f57aa11a277db497cb75780571a415e017) formalizes an aligned-cell counting wrapper: m+1 <= ρ b/a guarantees m complete fast b-cells inside each slow a-tooth. Here we strengthen it by counting all aligned fast cells simultaneously before rounding, and separately price complete *bad teeth* (smaller than cells). This is a paper-level theorem, not a new Lean build.

Let D_a be the width-ρ comb at integer speed a, with 0<ρ<1 and b>=a. Shift the b-grid by s. Put g=gcd(a,b), A=a/g, B=b/g, ℓ=lcm(a,b). For each b-center use either its entire period-cell (radius 1/(2b)) or its entire bad tooth (radius ρ/(2b)). Both are open; endpoint equality permits containment. Let C_cell(s), C_tooth(s) count how many of those b-centered intervals are contained in one of the a bad teeth. Define
    Q(w,y)=0 for w<0; otherwise floor(y+w/2)−ceil(y−w/2)+1.
Then
    C_cell(s) = g Q(ρ B−A,ℓ s),
    C_tooth(s) = g Q(ρ(B−A),ℓ s).

Proof: the interval about a b-center lies inside the a-tooth iff its center separation is at most half the difference of the interval widths. If negative, no capture. The two grids' pair-center differences run through j/ℓ, each exactly g times (map from Z/a × Z/b onto the common cyclic grid; each fiber has size g). In the scaled ℓ coordinate the allowed separations form a closed interval of length ρB−A or ρ(B−A). Those lengths are <ℓ, so counting integer points in this interval counts each physical difference at most once. The a-teeth are disjoint, so each captured b-interval is counted exactly once, including at tangency where the interval is itself open. This gives both formulas without counting independently in each a-tooth.

For uniform s, y=ℓs mod1 is uniform. Q(w,y), w>=0, has exactly floor(w)+Bernoulli({w}) as its law, neglecting the null boundary phases. Its minimum over all shifts is floor(w) (when w is a nonnegative integer held at a special endpoint it can attain w+1; that does not change the minimum). Thus the **uniform containment overlap floor** is
    μ(D_a ∩ (s+D_b)) >= ρ/B * floor(ρ(B−A)),
where the count of whole b-teeth is multiplied by ρ/b. For whole b-cells, when ρB>=A, use instead ρ/B floor(ρB−A). Compared with the source's per-tooth lower bound a*m*ρ/b, the simultaneous cell count uses floor(ρB−A) rather than A floor(ρB/A−1); it avoids rounding A times.

In particular the tooth-based floor equals ρ²−ρ² A/B−(ρ/B){ρ(B−A)}. At high reduced slow speed A, the coefficient of A/B in the loss is ρ² rather than the ρ(1−ρ) from the local remainder bound. It is still only a containment floor; the total overlap includes partial teeth. The exact [all-phase law of pass316](https://github.com/eliottcassidy2000/each-problem/commit/14c87eb59bfadb18514d1096287df3c3572dc402) gives full overlap and remains sharper.

Example ρ=1/7, (A,B)=(5,64). Source whole-cell per-a count m=floor(64/35−1)=0 gives zero; simultaneous cell count floor(64/7−5)=4 certifies overlap>=4/448=1/112. Whole-tooth count floor((64−5)/7)=8 gives >=1/56. Full overlap at the worst phase is 1/49−min(5/7*1/7,2/7*6/7)/(320)=1/49−1/3136. The three bounds refer to different observations.

## Exact rational replay

20,988 triples (a,b,phase) with a=1..12, a<=b<=32, phase k/q, q=1..11, 0<=k<q, ρ=1/7. Enumerated literal distances at every a- and b-center (integer-scaled), checked cell and tooth counts independently against Q. 3,828 cases had B>7A, the strict nontrivial whole-cell regime. Equivalent Python:
~~~python
from fractions import Fraction as F
from math import gcd,floor,ceil
n=positive=0
for a in range(1,13):
    for b in range(a,33):
        g=gcd(a,b);A,B=a//g,b//g;ell=a*b//g
        for q in range(1,12):
            for k in range(q):
                M=a*b*q
                cells=arcs=0
                for j in range(a):
                    for v in range(b):
                        d=(j*b*q-v*a*q-k*a*b)%M;d=min(d,M-d)
                        cells+=14*d<=(b-7*a)*q
                        arcs+=14*d<=(b-a)*q
                def pred(w):
                    if w<0:return 0
                    y=F(ell*k,q);h=F(w,14)
                    return g*max(0,floor(y+h)-ceil(y-h)+1)
                assert cells==pred(B-7*A) and arcs==pred(B-A)
                n+=1;positive+=B>7*A
assert (n,positive)==(20988,3828)
~~~

Archive lenses:
- [Dodecahedral cuff cover](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd) retains the named physical fiber.
- [Rational denominator fence](https://github.com/eliottcassidy2000/math/commit/73a1bad563cb7d751c05fc2fe8d01def4db7b331) separates height from phase.
- [Integer contact slack](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce) suggests comparing contact counts before a continuous relaxation.
- [Peer fractional conditional independence](https://github.com/eliottcassidy2000/each-problem/commit/beac3922578a736c617df8701ef76b9c7b063594) also groups by the actual common shift rather than independently placing each tooth.

This proves a paper-level strengthening of the two-comb nesting floor and an exact capture counting law; does not prove arbitrary seven-plus-six cascade placement or LRC(14).
