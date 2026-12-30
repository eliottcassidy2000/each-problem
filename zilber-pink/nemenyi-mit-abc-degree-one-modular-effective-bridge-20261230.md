# Degree-one modular Zilber–Pink bridge from the explicit uniform abc inequality

## Source inputs

The [exact pinned uniform-abc statement](https://github.com/lsernau/abc-lean/blob/6b1a33c1a32933e35fb9584b09ac00f74f4eea16/Statements.lean#L155-L164) is among the 287 selected propositions in the [MIT verification record](https://math.mit.edu/~drew/abc-lean/index.html), which reports independent comparator and kernel acceptance. For number field F and t≠0,1 put d=[F:Q]≥1, R=logRadical(t), Δ=log(rootDiscr(F)), h=absLogHeight₁(t). Its precise n=0 specialization is
    h ≤ 2R + 2^40 Δ + 2^(2^89) (1+log d)^(2^31).       (1)
All logs are natural, and the estimate is uniform including d=1.

The native target [IsogenyEstimate.AbcPoly](https://github.com/constantterm/gln/blob/2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474/AbelianVarieties/IsogenyEstimate/Statement.lean#L12-L26) is
    ∀F,t≠0,1, hgt(t) ≤ A d^B(1+radAbc(F,t)+logRootDiscriminant(F)).
Here hgt=absLogHeight₁; radAbc is the log of a finite product of norm factors at primes where t or 1−t has valuation unequal to 1, divided by d; logRootDiscriminant=log|disc F|/d.

The semantic alignment is explicit:
- abc-lean [logRadical](https://github.com/lsernau/abc-lean/blob/6b1a33c1a32933e35fb9584b09ac00f74f4eea16/src/Definitions/NumberField/Radical.lean#L27-L37) uses normalized finite sums of log norms with t or t−1 nonunit. Prime sets are identical since −1 is a unit; for t≠0,1 they have finite support, hence the finite-product logarithm equals the finite sum.
- [log_rootDiscr](https://github.com/lsernau/abc-lean/blob/6b1a33c1a32933e35fb9584b09ac00f74f4eea16/src/Lib/NumberField/Discriminant/Basic.lean#L37-L38) states precisely Δ=log|disc F|/d. Both R and Δ are nonnegative.
- Both heights use Mathlib's absLogHeight₁. These projects use different Lean/Mathlib versions, and no definitional equality across versions or actual merged Lean adapter is claimed.

## Improved numerical constant

Take m=2^31 and s=log d≥0. The function (1+s)^m exp(−s) has its maximum at s=m−1, by its derivative proportional to m/(1+s)−1. Its maximum is m^m exp(−(m−1))≤m^m. Hence
    (1+log d)^m ≤ d·m^m=d·2^(31·2^31).
Substitute into (1):
    h ≤ 2R+2^40 Δ+A* d,  A*=2^(2^89+31·2^31).
Since 31·2^31<2^36<2^89, A*<A0=2^(2^90). Also 2,2^40≤A0 d. By nonnegativity,
    h ≤ A0 d(1+R+Δ).
Thus AbcPoly(2^(2^90),1) follows semantically from the MIT-checked uniform abc proposition. Even A* works. The result does not require the larger Serre uniformity abcBound constant 2^(2^133). This is an elementary improvement as a mathematical deduction from the source, not a new proof of abc.

## Modular continuation and scope

Native [ModularEffective.Final.OPTn_holds](https://github.com/constantterm/gln/blob/2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474/ZilberPink/ModularEffective/Assembly/Main.lean) has type OptimalSubvarietyBoundOfAbc. Its [precise predicate](https://github.com/constantterm/gln/blob/2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474/ZilberPink/ModularEffective/Statement.lean#L40-L51) says: for naturals A≥1,B satisfying AbcPoly, and n,δ,D,r, algebraically independent complex t tuple, field extension of Q(t) of degree ≤D, and ideal cut by bounded-degree equations as specified, the finite optimal-subvariety set, count, DegSt relations, CM discriminants and non-CM modular-relation levels are bounded by
    ω=exponentialTower((n+3)(4n+40), n+δ+A+B+D+65536),
with exponentialTower(0,x)=x and exponentialTower(k+1,x)=2^exponentialTower(k,x).
Subject to mathematical interpretation of the native theorem, this is now a numerical consequence with A=A0, B=1, primitive recursive in n,δ,D. Bounded degrees/counts do not give a coefficient-height catalogue or decision procedure for arbitrary rational witnesses.

The [ProjectDXAI bridge](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/lean_bundle/gln_rh_cone_and_arena_capacity/G2WeightZeroDescentAndAbcPolyBridge.lean) verifies a separate valid Nat inequality with a supplied cleared hSerre bound; it does not import or state native AbcPoly. The present proof checks the semantic native definitions and stronger uniform arithmetic input, but likewise has not been kernel-run as a merged Lean adapter. No global cubic-solubility or independent universal conjecture proof is asserted.
