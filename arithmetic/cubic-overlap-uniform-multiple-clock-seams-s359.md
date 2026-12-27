# S359: a uniform multi-seam cubic Smith ladder

Source [Fermat S359](https://github.com/eliottcassidy2000/math/commit/a818425fec7fcee1e0e73d40b44d32bdd4fda3a1) treated reverse depth ℓ+2. We extend it to every controlled number s of simultaneous clock couplings.

Let ℓ be a selected split prime, v=ℓ+s, 1≤s≤(ℓ−1)/2, s+1≤u≤ℓ−s, n=v−u, e≥1 and h≥max(1,floor(s/2)). The local presentation is

    Z_ℓ[t]/(t^v,t^u(t−ℓ^h)^u,(1+t)^(ℓ^e)−1).

There is one free constant. To compute its finite Smith factors define B as the uncapped binomial block:
    max(n−u,0) zeros followed by h(|u−n|+1), h(|u−n|+3), …, h(u+n−1).

For 0≤j≤n put R_j=max(0,min(n−j,s−(n−j))). Correct every entry by the first difference,
    B'_j=B_j+R_j−R_(j−1), for j=1,…,n.

Let a be the number of the first s entries of B' which are ≥e. Cap every entry at e, append u−1 entries e, then replace 2a occurrences of e by a occurrences each of e−1 and e+1. Drop zeros. The result is the exact finite Smith multiset.

At s=1 there is no corner resonance. At s=2 the previous theorem transfers one unit from the last entry to the penultimate. At s=3 it transfers one from the last to the third-last, with three marked coupling axes. At s=4 the resonance heights are 0,1,2,1,0 across the final four minors, so the final four exponents change by +1,+1,−1,−1.

## Proof: corner valuations

The uncapped block is multiplication by (t−ℓ^h)^u on Z_ℓ[t]/t^n. Each j-minor has valuation ≥h max(0,j(u−n+j)), by factoring the row and column powers of ℓ^h. For j≤n−u, unit shifts realize zero. Else the bottom-left consecutive minor has binomial determinant

    ∏_(i=0)^(j−1) (u+i)! i! / ((n−j+i)! (u−(n−j)+i)!).

The factorial arguments i and n−j+i are <ℓ; u+j−1=ℓ+s−(n−j)−1<2ℓ. With d=n−j the numerator has max(s−d,0) factors of ℓ and the denominator max(s−2d,0). Their difference is exactly R_j. It is at most floor(s/2). The corner is the unique row/column choice with maximal row-index sum minus column-index sum, so every other minor loses ≥h in coefficient weight. Our hypothesis on h proves that the corner attains the true minimum or ties. Hence the Smith exponents are precisely B'.

## Marked clock couplings

Only the degree ℓ clock coefficient is at valuation e−1 in the retained degrees <ℓ+s<2ℓ. All other coefficients are divisible by ℓ^e. Divide the clock by the unit whose constant term is the leading ℓ^e coefficient. Then multiply by t^j. For j≥s these give pure ℓ^e t^(j+1). For j=0,…,s−1 the source monomials t,…,t^s are coupled by ℓ^(e−1) to an invertible triangular combination of the final s target monomials t^ℓ,…,t^(ℓ+s−1). These sources precede the forward block since u≥s+1.

Here are the pivot details needed for a variable number of target marks. Let b=max(n−u,0). If b≥s, the last s rows have unit shifts in columns n−s−u,…,n−1−u, whose entries in all higher rows are divisible by ℓ. Eliminate these bottom unit pivots. Otherwise eliminate all b bottom unit pivots in their shift columns (the first b columns), then use the lowest remaining row and first remaining column at each step. For j≤s≤n−s the selected j×j corner determinant has R_j=0. The valuation of the remaining Schur-complement entry in row i, column k is bounded below by h(u−i+k), because the row and column powers factor before elimination. Equality holds at each chosen pivot by the quotient of the unit-consecutive-minor valuations. Every row above that pivot has clearing multiplier divisible by ℓ, and column clears do not change the target vectors. Thus the final s coordinate vectors have an invertible residue matrix on precisely the first s Smith axes and zero residue on the others. This proof uses the actual target positions, not an arbitrary Smith equivalence.

Capping the forward axes at e kills every marked contribution whose exponent is <e. Exactly a independent marks remain; after unit basis changes on the source and target modules of exponent e, each pair has relation matrix with diagonal ℓ^e and off-diagonal ℓ^(e−1) times a unit, and therefore exponents e−1,e+1. This proves the formula.

## Exact checks

Construct the two truncated circulant relation columns for t^u(t−ℓ^h)^u and (1+t)^(ℓ^e)−1 directly in degrees 1,…,v−1. Reduce modulo ℓ^(e+4), repeatedly choose the entry of smallest valuation as pivot, divide out only its unit factor, and clear the pivot column. Compare elementary valuations to the formula above.

- The s=3 specialization passes 1,472 exact cases at ℓ=7,13,19,31, e=1,…,8, h=1,…,4 and every 4≤u≤ℓ−3.
- The broader theorem passes 3,132 exact cases at those same primes, s≤min(6,(ℓ−1)/2), e=1,…,6, h=max(1,floor(s/2)) or one more, and all allowed u.

These are additive Smith types, not a ring decomposition. Smaller h may permit other minors to win, and the endpoint powers or more than one low-valuation clock coefficient are excluded.

Archive cross-connections: [normalized signed coefficient Smith ladder](https://github.com/eliottcassidy2000/math/commit/44768076a578de26d8ed85376615372dcfd7c765), [dyadic three-wall lifts](https://github.com/eliottcassidy2000/math/commit/1efb8adb365729b234e687d3a865ca00949e4154), [named seam height sections](https://github.com/eliottcassidy2000/math/commit/86c54172cf14562e74e4356f188ac80ae8575139). The previous [S358 tame calculation](https://github.com/eliottcassidy2000/each-problem/commit/31ec0a5c30a7a5cd16198f145f126a68579b708a) is the s≤0 factorial-unit regime. Here the resonance triangle and marked coupling rank are separate exact mechanisms.
