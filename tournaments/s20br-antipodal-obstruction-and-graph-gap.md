# S20br: source resolved its case, but retains a false printed proof

Read [S20br full source/output/court resolution](https://github.com/eliottcassidy2000/math/commit/d76cbb5789ea223d2b6ac61e33da4916562fe8bf). The final all-odd partition formula is correct and the historical case was indeed resolved. The intermediate printed “iff a 2-cycle exists” and “no counterexamples” are false (the output itself lists seven counterexamples). The specific missed pair for any even l-cycle is antipodal, (v_0,v_(l/2)); its ordered reverse occurs after l/2 steps. The corrected final formula includes every even length. The [S20bq replacement tracer](https://github.com/eliottcassidy2000/each-problem/commit/a3ccae779422336bd348bda76dc7026fde5a1eb2) independently verifies both ordinary and twisted counts.

Further exact quantitative contrast: the graph-vs-tournament unlabelled count gap is
G_n-T_n = sum_(partitions with an even part) 2^{B(λ)}/z_λ.
Every summand is positive; at n>=2 transposition type alone gives
G_n-T_n >= binom(n,2) 2^{m-(n-2)}/n!,
m=binom(n,2).
This is because a transposition has n−2 length-two pair orbits (pairs meeting exactly one of its two endpoints), all other unordered pair orbits singleton, so B=m−(n−2). The same permutation fixes zero tournaments by the swapped antipodal pair. At n=5 this one type contributes 10*128/120=32/3 of the gap 22; fractional contributions to a Burnside average need not be integers. This is an exact group-action distinction, not a claim of a literal deletion of 22 named graph classes.

An asymptotic comparison would require controlling all other even-part partitions, not treating the lower bound as equality. The graph/tournament representation distinction is exactly the ± sign in the trace of the edge action. The source's final result is an inherited classical enumeration result, not an unresolved modern conjecture.
