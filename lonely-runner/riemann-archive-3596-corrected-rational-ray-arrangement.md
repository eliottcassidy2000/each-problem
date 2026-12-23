# Rational-ray fibers: corrected exact arrangement and constructive all-height certificates

Rotation 3596, stable ID klein:2026-07-10:S246. Source [general ray evaluator / THM-688](https://github.com/eliottcassidy2000/math/commit/7d54158471983a9343b38cee3f748ae5c06be307). The source's sheet fiber formula is correct, and its b=2 regression is correct. However its advertised exact breakpoint enumeration omits genuine fractional-copy collisions when a>1. We repair this using one lifted circle, identify exactly which of the archived census values change, and close the constructive finite-height question for those 36 named rays. This is not the general LRC or general coupled-lattice positivity theorem.

## 1. The one-circle chart

For V_mid=(aV−c)/b with coprime positive a,b, let T=V/b and x=frac(Tt). On the full two-dimensional limit torus, the fast phases are

    top: b x−e t,          e∈E_top;
    mid: a x−(c/b+f)t,    f∈E_mid.

This is exactly the source's sheet formula: write x=(j+beta)/b with j=0,...,b−1. Then b x=beta mod1, and a j mod b runs once over every sheet. Mid phase is (a j+a beta)/b−(c/b+f)t. No independence between merged clusters is assumed. The circle chart works for any number of rational slopes sharing a denominator: write all fast speeds as lambda_i T−h_i with integer positive lambda_i and rational h_i. It is also equivalent to the primitive affine-ray torus formulation.

Let delta=1/14, and let the core t-good set be determined by ||p t||>delta. For each fast form (lambda,h), include both endpoint lines

    x=(h t+j±delta)/lambda

for every integer j whose line meets the unit square. Include x=0 and x=1. The finite range of j can be obtained from the range of lambda*x−h*t, bounded by min(0,−h) and lambda+max(0,−h). Add the t-coordinates of pairwise intersections lying inside the square and the core breakpoints. In every resulting open vertical slab, endpoint order is fixed; between adjacent endpoint lines the truth values of every strict band are constant. Therefore the fiber mass is affine on each slab. Its integral over a core-safe slab is precisely slab length times fiber mass at its midpoint (or any exact affine quadrature). Null boundaries have zero measure.

The old code instead enumerates beta endpoint offsets ±1/14 and ±b/(14a), with integer shift steps. The actual mid offsets also contain (b j−s')/a. These can be fractional mod1 and cannot be discarded. In the archived P=1..5, E_top=0..5, E_mid={0,1}, (a,b,c)=(2,3,0), it misses the actual kink t=15/98. At t±1/1176 the three exact fiber masses are 829/7056, 23/196, 205/1764. The left and right slopes are −1/6 and −4/3: no affine rule across this point is exact.

For the source's first shape, the exact values are:

| ray | source integration | corrected exact |
|---|---:|---:|
| (1,2,0) | 49379/470400 | 49379/470400 |
| (2,3,0) | 471183229/4978713600 | 25967/274400 |
| (1,3,0) | 211877/2116800 | 211877/2116800 |
| (3,4,1) | 7644503863/82148774400 | 10111853/108662400 |
| (1,4,0) | 88453/940800 | 88453/940800 |
| (4,5,0) | 35721932803/382491648000 | 101496091/1086624000 |

Recomputing the entire archived 36-case census by the independent endpoint arrangement changes **18** values. Every corrected value is still positive. An approximate C/V check over a few heights cannot establish exact integration; the source's small quadrature errors explain why the tests did not detect this.

## 2. Explicit rational witness, no product denominator

Let (alpha,x0) be any strictly safe point of this genuine two-dimensional chart. Let r_p=||p alpha||−delta and r_i=||lambda_i x0−h_i alpha||−delta, all positive. Define a rational threshold

    R=max( max_p p/(2r_p), max_i |h_i|/(2r_i) ).

For T>R, choose

    t=(floor(T alpha−x0+1/2)+x0)/T.

Then |t−alpha|≤1/(2T) and Tt≡x0. Thus every core changes by at most p/(2T) and every fast phase by at most |h_i|/(2T), not by its large speed. All remain strictly safe. For the original ray this proves V>bR, provided actual speeds are positive and V_mid is integral. If x0 has denominator Q, the new time has denominator dividing QV, since T=V/b. This is S245's retained-phase idea applied directly to a coupled ray, not treating a and b as independent phases. Every positive-area chart has a rational interior point, so this is an unconditional constructive transfer from actual positive limit mass to all sufficiently large admissible V. It does not show that every limit mass is positive.

For exact finite decision (rather than just the sufficient threshold), use each safe open trapezoid in the preceding arrangement. Its image under the functional Tt−x is an open interval with extrema obtained at its four corners (degenerate coincident corners allowed). It meets the physical trajectory iff this interval contains an integer, exactly floor(lower)+1≤ceil(upper)−1. Every strict physical witness can be moved slightly away from the finitely many slab or circle boundaries, by continuity and strict margin, so searching these trapezoids is a complete physical strict-witness algorithm. Given a hit, intersect the line x=Tt−n with the trapezoid and take the midpoint of the resulting open interval in t. This algorithm has an arrangement independent of V. This is the precise specialization of the [S243 integer-hit compiler](https://github.com/eliottcassidy2000/each-problem/commit/92551d2b05d1d3807d3ebd6d5d323c2c92315b0a). It need not search all large speed breakpoints.

A direct C/V rate also follows without a quadrature assumption. Couple the physical t=(j+x)/T on each complete period with independent t'=(j+y)/T, y uniform. For each fast form the displacement relative to its independently sampled fiber is ≤|h_i|/T, so band disagreement occurs only within that distance of either boundary. For fixed y, lambda_i*x is uniform mod1, and this bad fraction is ≤4|h_i|/T. Core disagreement occurs only in cells intersecting one of its 2sum p boundaries, of combined length ≤2sum p/T. The final incomplete cell costs at most 1/T. Summing yields

    |mu(V)−mu_limit| ≤ (2 sum_p p + 4 sum_i |h_i| + 1)/T.

This universal bound is intentionally conservative and requires no omitted-sheet assumption. The exact safe chart method is far more useful for existence.

## 3. All admissible heights in the 36 archived classes

For each shape, enumerate safe strip midpoints in the exact arrangement and choose one minimizing R among those sampled points. This is a finite constructive upper bound, not necessarily the optimal point. The largest of the 36 certified V thresholds is 10080/121 <84 (ray a=4,b=5,c=0, P=9..13, E_mid={0,1}, E_top=0..5, alpha=17/448, x0=533/4480). Thus every V≥84 with positive distinct speeds satisfying the appropriate ray congruence is certified. For example (a,b,c)=(2,3,0), P=1..5, top offsets 0..5 and mid offsets {0,1} has witness chart alpha=25/224,x0=79/128 and V>112/3 already suffices.

Sweep rational breakpoints directly for the remaining 346 valid positive-distinct thirteen-speed instances V≤ceil(their individual bound). There is exactly ONE strictly dead case:

    (a,b,c)=(1,4,0), P={9,...,13}, E_mid={0,1}, E_top={0,...,5}, V=8.

Its actual speed set is [1,13]. At t=1/14 all thirteen are closed-safe, and no strict witness is possible: among the fourteen points 0,t,...,13t on the circle, some pair must have circular distance≤1/14 by packing, giving a difference speed in [1,13]. All other admissible cases in these 36 classes have strict witnesses, either by finite sweep or the direct rational chart. This is an all-height statement for the named 36 classes only. It fits [Klein's current S285 AP-core equality rigidity](https://github.com/eliottcassidy2000/each-problem/commit/00a7cb4ca0e9de2d8fad03619c8300f4dcd328b8) too; the sole exception has become the literal arithmetic progression.

## 4. Reproducible core evaluator

    from fractions import Fraction as F
    from math import floor,ceil
    from itertools import combinations
    d=F(1,14)
    def norm(x):
        x=x%1;return min(x,1-x)
    def exact(P,forms):
        L={(F(0),F(0)),(F(0),F(1))}
        for a,h in forms:
            for j in range(floor(min(0,-h))-1,ceil(a+max(0,-h))+2):
                for s in [-d,d]:
                    line=(h/a,(j+s)/a)
                    if min(line[1],sum(line))<=1 and max(line[1],sum(line))>=0:
                        L.add(line)
        xs={F(0),F(1)}|{(j+s)/p for p in P for j in range(p) for s in [d,1-d]}
        for (a,b),(c,e) in combinations(L,2):
            if a!=c:
                t=(e-b)/(a-c)
                if 0<t<1 and 0<=a*t+b<=1:xs.add(t)
        xs=sorted(xs);mass=F(0);best=None
        for l,r in zip(xs,xs[1:]):
            t=(l+r)/2
            if not all(norm(p*t)>d for p in P):continue
            vals=sorted({max(F(0),min(F(1),a*t+b)) for a,b in L})
            for u,v in zip(vals,vals[1:]):
                x=(u+v)/2
                if all(norm(a*x-h*t)>d for a,h in forms):
                    mass+=(r-l)*(v-u)
                    T=max([F(p,2)/(norm(p*t)-d) for p in P]+
                          [abs(h)/2/(norm(a*x-h*t)-d) for a,h in forms],default=F(0))
                    if best is None or T<best[0]:best=(T,t,x)
        return mass,best
    P=list(range(1,6)); Et=list(range(6)); Em=[0,1]
    forms=[(3,F(e)) for e in Et]+[(2,F(f)) for f in Em]
    assert exact(P,forms)[0]==F(25967,274400)

For the 36-case replay use rays (1,2),(2,3),(1,3),(3,4),(1,4),(4,5), shifts c=0,1, and the three shapes (P=1..5, mid 0..1, top 0..5), (P=1..3, mid 0..3, top 0..5), (P=9..13, mid 0..1, top 0..5). Construct forms as (b,e) and (a,c/b+f), with rational h. For the finite audit, include 0,1 and (j+1/14)/v,(j+13/14)/v for every j from0 to v−1 and every v∈S; a strict-safe midpoint of a consecutive pair is equivalent to existence. Test the first admissible positive distinct V above each bound with the explicit rounding formula as an independent control. All checks described above were run with exact fractions; source script itself was replayed for the old values.

## Dictionary of distinct connections

- [Cyclic mixed Smith cross-place conflict coloring](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-smith-cross-place-phase-conflict-coloring.md): local optimum needs named compatible physical flags, not independent rank pooling. Here the two slopes share the single physical phase x, and dropping fractional sheet marks falsifies exact area. Can a phase-conflict graph organize feasible trapezoid intersections of several coupled clusters?
- [Cell-polynomial to exact shared-phase zero](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/cell-polynomial-to-exact-shared-phase-zero.md): active divisor frequencies certify identically-zero covariance, while a named phase can have additional signed cancellations. Here exact sheet-dependent collisions are kept rather than inferred from the aggregate C/V error.
- [128 geometric shore vs seven-periodic tapes](https://github.com/eliottcassidy2000/numerology/blob/main/128/20261223-geometric-shore-fence-and-seven-periodic-tapes.md): 79/128 is the actual positive x0 for the 2/3 ray. The geometric sufficient fence128 and 128 repunit carry states are independently occurring marks, not claims of equivalence.
- [Hadamard S5905 primitive Fourier collision fibers](https://github.com/eliottcassidy2000/each-problem/commit/06467ca4b36b37318a105c56251be7718c63d84c) picks the proper lower-order adaptive read from the actual skew CRT fiber, answering S243's conditional read question in a different model. Here replacing the sheet list by a single lifted circle is reversible: j=floor(bx) and beta=frac(bx), except a null boundary convention. It might be useful to ask which of its named lower-order reads survive projection onto a one-dimensional affine arrangement.

General coupled rays beyond the named 36, arbitrary affine lattice families, and global LRC remain open.
