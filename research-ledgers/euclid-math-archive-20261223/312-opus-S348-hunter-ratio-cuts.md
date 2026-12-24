# Rotation 312 — universal seven-speed Hunter tree via low-overlap ratio cuts

Source [Opus S348](https://github.com/eliottcassidy2000/math/commit/b0584e7da04808ab0d929aed220a3c99949c5a05) gives the kernel-pure Hunter assembly and names the overlap-measure and circle-line bridges. New: a universal weighted tree floor denser than the minimum-pair bound, without a comparability assumption.

Let seven distinct positive integer speeds be given. On the unit circle put D_a={t:||at||<1/14}. Each has measure 1/7. Weight edge {a,b} by the measure of D_a∩D_b.

## Literal overlap bridge (paper derivation)

Reduce a,b by their gcd; Haar measure is unchanged under the integer covering map. For reduced coprime a,b, the centers of the arcs of D_a and D_b are j/a and k/b. The map (j,k)->bj-ak mod ab is bijective by CRT. For a given center separation i/(ab), the length of intersection of the two symmetric intervals is min(2/(14 max(a,b)), ((a+b)/(14ab)-distance)_+). Positive separation contributions are paired at ±i; because (a+b)/14<ab/2, the half-period boundary never contributes. Interiors of the arcs on each shore are disjoint, so summing gives
    μ(D_a∩D_b)=N_14(a,b)/(14ab),
where N is the cap sum of [pass309](https://github.com/eliottcassidy2000/each-problem/commit/d767ad233532f1b8689c649e044b703901bd3ceb). The formula holds on an entire period of the real line as well: identify [0,1) with the circle, and periodize the indicator; endpoints are measure zero. This is the paper-level bridge, not a formal Lean build.

## Three thresholds

For t>0 let G_t retain exactly edges of overlap at least t. We prove for every seven-speed board:
- G_(1/77) is connected;
- G_(1/63) has a component on >=6 vertices;
- G_(5/308) has a component on >=5 vertices.

Thus the maximum spanning tree contains at least four edges >=5/308, five >=1/63, and all six >=1/77. This follows by sorting edge weights (Kruskal forest simultaneously reaches the maximum acyclic cardinality at each threshold). Hunter then gives
    μ(complement of seven danger sets) >= 4*(5/308)+1/63+1/77 = 65/693 > 0.093795.
The older unconditional minimum-pair sum was 6/91. The bound is not asserted optimal, nor is this a thirteen-speed LRC result.

## Finite ratio-cut certificate

By [pass311's sharp floor](https://github.com/eliottcassidy2000/each-problem/commit/0848122e1f48516e2450fae51f28c364f658307a), edge weight for reduced coprime pair a<b is >=1/49-12/(49ab). For all three thresholds, ab>=60 ensures weight >=5/308, so only ab<60 need reading. Let R_t be the oriented ratios b/a and a/b with exact weight <t. For the three thresholds the unordered short-ratio lists are respectively:
- 1/77: (1,12),(1,13).
- 1/63: (1,10),(1,11),(1,12),(1,13),(2,11),(3,10),(3,11).
- 5/308: (1,9),(1,10),(1,11),(1,12),(1,13),(1,27),(2,9),(2,11),(3,10),(3,11),(4,9),(5,9).

If a cut in G_t has no crossing good edge then every ratio across it is in R_t. Divide by one speed in the smaller shore, so that speed becomes 1. Every opposite speed is in R_t; if the same shore has other speeds x,y, the opposite shore lies in R_t∩xR_t or R_t∩xR_t∩yR_t. Nonempty common intersections require x,y to be in the finite quotient bank R_t/R_t. The maximum size of a two-way or three-way intersection for distinct shifts 1,x,y is given in the table:
    threshold | |R| | two | three
    1/77      | 4   |  2  | 1
    1/63      | 14  |  4  | 2
    5/308     | 24  |  6  | 3

At first threshold all cuts of sizes 1+6,2+5,3+4 impossible. At second, the 2+5 and 3+4 cuts impossible; thus if disconnected only one singleton can lie outside the large component (two singleton components could be grouped for a 2+5 cut). At third, 3+4 impossible; if no component of size>=5, either a component is size 3 or4 or one can group size1/2 components to form a 3/4 cut. This proves the claims.

## Reproducible exact certificate

Executed equivalent JS loops using integer ratio normalization; this Python is standalone:
~~~python
from fractions import Fraction as Q
from math import gcd
for t,expected in [(Q(1,77),(4,2,1)),(Q(1,63),(14,4,2)),(Q(5,308),(24,6,3))]:
    R=set()
    for a in range(1,60):
        for b in range(a+1,60):
            if a*b>=60 or gcd(a,b)!=1:continue
            def f(x):
                r=x%14
                return r*(14-r)
            w=Q(4*a*b+f(a+b)-f(b-a),196*a*b)
            if w<t:R.update((Q(a,b),Q(b,a)))
    D={a/b for a in R for b in R if a!=b}
    C=[R & {x*y for y in R} for x in D]
    assert (len(R),max(map(len,C)),max(len(A&B) for i,A in enumerate(C) for B in C[i+1:]))==expected
assert 4*Q(5,308)+Q(1,63)+Q(1,77)==Q(65,693)
~~~

## Relations and limits

- [Archive sorted rotation pair residue spectrum](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd) measures a fixed gap; here a *cut* constrains multiple ratio edges together.
- [Path-union Ferrers capacity](https://github.com/eliottcassidy2000/math/commit/05f9e577449c6edfe82773d490541bf46b55c931) demands real endpoints; the quotient-bank intersections keep them.
- [Baer incidence census](https://github.com/eliottcassidy2000/math/commit/fced6d308c931220502c9d95ad89383e403a5b24) suggests passing from scalar mass to shared named incidences.
- [Ramanujan's common-factor nondocking compiler](https://github.com/eliottcassidy2000/math/blob/61d62a51d4b7990c0161b4803e0b0cbbf723303f/research/ramanujan-lrc-nondocking-cusp-phase-compiler.md) likewise uses a finite arithmetic phase register rather than physical tooth scans. Our ratio graph doesn't need a common factor.

A positive global seven-block mass does not guarantee that the actual six-speed predecessor window sees that mass. A location/phase argument is still needed for LRC(14).
