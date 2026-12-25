# Transfer 671–673: pair erosion below ratio two, without divisibility

The [single-runner backward erosion theorem](https://github.com/eliottcassidy2000/each-problem/commit/2913a2b94918674af577182410432766c61e112f) asked whether a near-dyadic tail could be improved by retaining arithmetic endpoints. The following two-runner bound gives a radius-1/14 certificate for arbitrarily long tails with ratios in [1.9,2.1]; it does not require divisibility.

## Pair demand

Write b=2ρ, let u<v and q=v/u, and demand a good subinterval of width x≥0 for both speeds. For the starting point of that subinterval, the ineligible open teeth of each speed are symmetrically broadened after one common translation by x/2. In coordinates scaled by v, the slow comb has center spacing q and tooth width A=bq+vx; the fast comb has integer centers and width B=b+vx. Assume
`A+B<min(q,2).`
Each individual comb has separated teeth (A> B and the assumption implies A<q, B<1). No fast tooth bridges two slow teeth because B<q−A. A component therefore contains at most one slow tooth. If it extends at only one end of that tooth its width is at most A+B. If it extends at both ends, the two fast centers are distinct, because A>B; their distance is a positive integer strictly less than A+B<2. It is 1, so the resulting component has width 1+B. Fast-only components are shorter. Equalities of endpoint positions do not merge open components.

Thus any closed input interval whose length is at least
`L_pair(x)=max(b/u+b/v+3x, (1+b)/v+2x)`
contains a closed width-x subinterval safe for both runners. Indeed the available start interval has length L−x and the longest ineligible gap is at most max(A+B,1+B)/v. When A+B<1, the two-ended case cannot occur and the first term alone applies. This is a bound, not an assertion that every input pair attains it. It is different from the separate phase-independent one-runner recursion, which passes width x through both runners at demand b/u+2b/v+4x. A replay on a common integer denominator verified the component bound in 9,693 pairs/demands satisfying the hypothesis (widths x=j/(Nv), 0≤j≤7, N in {10,14,20}, 1≤u≤17 and u<v≤39).

## All depths near doubling at 1/14

Set ρ=1/14, b=1/7, R=19/10, Q=21/10, C=27/20. For a finite positive speed list with every consecutive ratio in [R,Q], group adjacent speeds in pairs from the beginning (one terminal leftover is harmless). Induct backward that the sufficient input length at the first speed u of any remaining tail is C/u. The next pair is u,v; if there is a remaining speed w after it, demand x=C/w, otherwise demand zero. Then vx≤C/R, so
`A+B≤b(Q+1)+2C/R=31/70+27/19<min(R,2).`
The pair demand multiplied by u is at most
`max(b(1+1/R)+3C/R², (1+b)/R+2C/R²)≤C.`
The one-runner leftover only needs b/u≤C/u. Both inequalities are exact rational comparisons. Thus every interval of length 27/(20u) contains a common safe point, uniformly in depth. The infinite-chain statement follows by nested nonempty closed sets on that initial compact interval. This is a special family at a fixed radius; it is not an unrestricted Lonely Runner bound or a general n-runner ratio 1.9 result.

The widened-tooth argument tracks a single contiguous start window. It does not need the entire [peak histogram](https://github.com/eliottcassidy2000/each-problem/commit/826db80dfa90566aca57d776990aeb5ee1ab9ab6), nor does it replace the [cyclic Pareto profile](https://github.com/eliottcassidy2000/each-problem/commit/6debcedec3a6dbee2e49d12855578db55bb99e47) for measuring all subwindows. A sharper regime would use the exact center phase modulo one, rather than simply the fact that the only admissible center distance is 1.

## Archive lenses

- [671: devil's-advocate layer check](https://github.com/eliottcassidy2000/math/commit/563cabad1036b31817cf76c34ebfbf357576e918) separates real finite comparisons from proposed universal conductors. The rational pair check is exact for its named ratio interval, not a fitted general law.
- [672: cascade-factorization caution](https://github.com/eliottcassidy2000/math/commit/f55a62b449a75a69438defc3ed50c56808d4628a) distinguishes factorization from iteration. Here the two local constraints are kept simultaneous before the pair is composed with the next one; no transfer is inferred from shared numerical factors.
- [673: coordinate versus operation audit](https://github.com/eliottcassidy2000/math/commit/9a620fbc448dbc7ad8bfd19382e6e4860e901dc6) warns against deducing a structural identification from dimensions. The common translation by x/2 is legitimate because both physical start-window constraints undergo exactly that translation; the bound depends on the overlap geometry, not dimension alone.

The proof is about periodic arithmetic teeth. Actual prime gaps in Gilbreath do not acquire this paired spacing rule.
