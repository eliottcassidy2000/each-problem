# Primitive residual decorrelation is false: sharp two-fast limit and exact 144144-phase error

Rotation 3601, stable ID opus:2026-07-10:S207. Read the [historical session heading and text](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17774-L17785) and [actual Lean primitive floor](https://github.com/eliottcassidy2000/math/blob/58fb103fd92638e04224a7b86a271abc74d28cc4/04-computation/lean/TournamentH7/TournamentH7/LRCResidualMeasureFloorPrimitive.lean) preserved in the preceding S206 snapshot. The primitive measure implication is a valid CONDITIONAL reduction. The accompanying S207 assertions that the primitive residual floor is proved true by sampled minima and that mu→(6/7)^13 as max speed grows are not justified. The latter is explicitly false, including the claimed numerical tail floors. We give an actual unbounded primitive residual family with limit 0.02304, its fully resolved finite-height spectrum, and a sharp extremum in the stated bounded-core two-fast class. No global positivity proof or new Lean build is claimed.

## 1. A true primitive residual at unbounded height

Let

    P={1,2,3,4,5,7,8,9,11,12,13},       S_V=P union {V−2,V}
    V≥23, V mod70 ∈ {0,2,30,42}.

These are exactly the covering residues: P already covers all moduli 2..14 except10 and14, and at each missing modulus one of V,V−2 must be divisible. Every listed V has positive distinct thirteen speeds. The gcd is1; scale gap V>13; compression since V≤13(V−2), and the old window is exceeded. No detuned harmonic: after any deletion either1 remains or both2 and3 remain. No nonzero common residue: 1 and2 are present and their difference is1. No coarse reduction: min speed1 forces coarse L≤182/181, so L=1 and integer offsets must vanish; thirteen distinct coarse labels result. Thus this is the literal `IsResidual + tupleGcd=1` class of the pinned formalization, not a loosely described near-AP family or a nonprimitive dilate.

At slow phase t, the top two fast runners have a common phase beta=Vt mod1. Their bad arcs have length1/7 each, centered at 0 and 2t. On the whole core-safe set of P these two arcs have disjoint interiors (proved below). Therefore the common-phase fiber mass is constantly 5/7. Exactly

    mu_infinity = (5/7) mu(P) = 1565/67914 ≈ 0.02304385.

This is not iid (6/7)^13≈0.134801. It supplies arbitrarily large primitive residual speeds with lower mass than every empirical tail bound claimed in the source (e.g. 0.076 beyond Vmax80). It does NOT refute the asserted positivity conjecture, just its proposed justification and the claimed tail estimates. The previous [codimension-six theorem](https://github.com/eliottcassidy2000/each-problem/commit/002d768e4c255b66eceb11f147b199b5362cd46d) identifies exactly why: large height alone does not imply a high-dimensional limiting torus. This is a genuine dimension-two limit.

## 2. Sharp limit for all eleven-core subsets of [1,13], two fast runners

For arbitrary eleven-element P⊆[1,13] and positive integer e, let mu_inf(P,e) be the actual limit for P∪{V−e,V}. The top bad-arc overlap at slow phase t is precisely (1/7−||et||)_+. Hence

    mu_inf(P,e) = (5/7) mu(P) + integral_{G_P} (1/7−||et||)_+ dt.

This reads the common phase, not two independent fast speeds. Exact enumeration of the mere 78 cores shows min mu(P)=313/9702, uniquely at the displayed P. Its core-safe components in one period are:

    [15/154,13/126], [29/182,9/56], [29/168,27/154], [29/98,55/182],
    [127/182,69/98], [127/154,139/168], [47/56,153/182], [113/126,139/154].

The longest has length4/637. The integral overlap term vanishes iff every such component, multiplied by e, lies in one of the closed intervals [j+1/7,j+6/7]. That implies e*(4/637)≤5/7, so e≤113. All equality offsets are then determined by testing the exact rational endpoints. They are exactly

    e∈{2,4,8,14,15,16,22,26,55,65}.

Thus across the ENTIRE infinite e-family for these 78 bounded cores, the sharp minimum limit is 1565/67914, attained at precisely ten (P,e) shapes. Every shape can be made a primitive residual family by taking all sufficiently large V multiples of70 (since this P lacks only the two covering moduli10 and14, and min1 and a consecutive small pair remain). This proof is not restricted to offsets e≤100; the width bound supplies the sharp finite cutoff for zero overlap.

## 3. Exact finite-height formula for the e=2 extremizer

Because the bad intervals of the two fast speeds are disjoint on the core, the strict/closed mass difference at endpoints is irrelevant and the actual finite-height measure is simply the sum of the two individual fast-safe measures on the core minus mu(P). Let B2(x)=x²−x+1/6 on [0,1], periodically continued. If [l,u] ranges over the eight components of G_P, define

    C(n) = (1/2) sum_[l,u] (
        B2({n u−13/14})−B2({n l−13/14})
       −B2({n u−1/14})+B2({n l−1/14}) ).

The safe indicator for one fast phase is floor(nt−1/14)−floor(nt−13/14) almost everywhere. Integrating its fractional parts using B2/2 yields the EXACT formula

    mu(S_V) = 1565/67914 + C(V)/V + C(V−2)/(V−2).

Every C term is rational, periodic with D=504504, the LCM of the named component denominators. This formula holds for every V with valid positive speeds, not just asymptotically. It is another instance of the Bernoulli boundary charge but now for actual primitive residuals. It simultaneously proves convergence to the stated non-iid limit.

Combining the covering residue condition with D gives a full period T=lcm(D,70)=2522520 and 144,144 admissible phases. Exhaustive exact integer Bernoulli numerators give:

    max [C(V)+C(V−2)] = 2321/3087  at phase 1373582;
    min [C(V)+C(V−2)] = −2321/3087 at phase 139932;
    mean on the allowed phases = 0;
    max absolute individual C coefficient in the bank = 9754/11319;
    C(0)=0, C(−2)=−313/33957.

Thus the exact extreme limits of the rescaled error V(mu(S_V)−mu_infinity) are ±2321/3087. Each is attained along an infinite arithmetic progression of genuine residual heights, so a uniform O(V^-2) error is impossible even though the mean first-order error vanishes. The latter is a real phase-average cancellation, not an approximation.

### Sharp global mass extrema in this explicit infinite family

From the above constants,

    |mu(S_V)−mu_infinity| ≤ (2321/3087)/V + (2·9754/11319)/(V(V−2)).

This decreasing bound beats the observed minimum once V≥82, and beats the observed maximum once V≥315. Consequently the entire infinite family can be certified by checking only seventeen admissible V below315. Its global minimum and maximum are both unique:

    minimum 4282/315315 at V=30;
    maximum 43826/1722105 at V=142.

Both are still strictly positive. This is an exact characterization for the given ray, not a proposed universal positive floor. It refutes the source's stated numerical tail floors even far beyond the historical search's height range.

## 4. Exact reproducibility

Core intervals are produced by iteratively intersecting rational safe bands for each small speed. The following core replay reproduces the extremum and all offsets (independent of a V cutoff):

    from fractions import Fraction as F
    from itertools import combinations
    from math import floor,lcm
    d=F(1,14)
    def core(P):
        R=[(F(0),F(1))]
        for p in P:
            A=[((j+d)/p,(j+1-d)/p) for j in range(p)]
            i=k=0;B=[]
            while i<len(R) and k<len(A):
                l=max(R[i][0],A[k][0]);u=min(R[i][1],A[k][1])
                if l<u:B.append((l,u))
                if R[i][1]<A[k][1]:i+=1
                else:k+=1
            R=B
        return R
    candidates=[(sum(u-l for l,u in core(P)),P) for P in combinations(range(1,14),11)]
    m,P=min(candidates)
    assert m==F(313,9702) and sum(x==m for x,_ in candidates)==1
    R=core(P)
    cap=floor(F(5,7)/max(u-l for l,u in R))
    assert cap==113
    es=[e for e in range(1,cap+1) if all(
        F(1,7)<=e*l-floor(e*l) and e*u-floor(e*l)<=F(6,7) for l,u in R)]
    assert es==[2,4,8,14,15,16,22,26,55,65]

For the phase bank avoid float and even Fraction in the inner loop:

    D=lcm(*[x.denominator for ab in R for x in ab])
    den=12*D*D
    end=[(int(x*D),sgn) for a,b in R for x,sgn in [(a,-1),(b,1)]]
    def B(r):
        r%=D
        return 6*r*r-6*r*D+D*D
    def c(n):
        return sum(s*(B(n*x-13*D//14)-B(n*x-D//14)) for x,s in end)
    values=[(c(v+j)+c(v+j-2),v+j) for v in range(0,lcm(D,70),70)
            for j in [0,2,30,42]]
    assert F(max(z for z,v in values),den)==F(2321,3087)
    assert F(min(z for z,v in values),den)==-F(2321,3087)
    assert sum(z for z,v in values)==0
    assert max(F(abs(c(v+i)),den) for z,v in values for i in [0,-2])==F(9754,11319)
    def actual_formula(V):
        return F(5,7)*m+F(c(V),den*V)+F(c(V-2),den*(V-2))
    finite=[(actual_formula(V),V) for V in range(23,315) if V%70 in [0,2,30,42]]
    assert min(finite)==(F(4282,315315),30)
    assert max(finite)==(F(43826,1722105),142)

First phase maximum/ minimum are exhibited above; there may be other phases attaining them. 13 independent full-speed exact band-intersection replays at V=210..1400 agreed with the Bernoulli formula. The complete phase bank was evaluated using integer arithmetic, and the full-height extreme proof uses the displayed rational error fence.

## Three fresh archive links and peer bridge

- [Ordered orbit product central carry](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ordered-orbit-product-central-carry.md): only the final commutator with the marked orbit sum survives cyclic rotation. Here the entire internal fractional-part contribution cancels, leaving named endpoint differences; the aggregate mean zero conceals large opposing actual phases. Distinct mechanisms, analogous need for boundary data.
- [Interval conductor to nested two-window recurrence](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/interval-conductor-to-two-window-prefix-recurrence.md): physical comb positions cannot be recovered from just an occurrence count. Here the common-phase overlap vanishes only for ten exact detunings, not for arbitrary independent shifts.
- [313 Gilbreath reversal, resonance sample and Mondrian corridor](https://github.com/eliottcassidy2000/numerology/blob/main/313/README.md): the core numerator313 in 313/9702 is an actual smallest-measure coefficient, while p313 in the reversal histogram and corridor313/4 are separate marks. Could the named Bernoulli endpoint correction detect the reversal boundary without the full profile? Numerical echo only.
- [Fermat S5992](https://github.com/eliottcassidy2000/each-problem/commit/ac3ce4ee311a8b447c1875e1d079cc90e1102707) gives exact common-sheet pair margin with complementary slopes, explicitly not independent phases. This is the rank-two common-slope mass analogue; both have real phase correlations. [Klein S293](https://github.com/eliottcassidy2000/each-problem/commit/6aed62e62a15c84c4c0d8157a63a37d04b3acc49) retains Bernoulli boundary impulses; our rational period coefficients are an actual physical example of this boundary register.

Unrestricted LRC and positivity/uniform positivity on all primitive residual families remain open; the empirical tail assertions are refuted by a positive-mass family, not by a counterexample to LRC.
