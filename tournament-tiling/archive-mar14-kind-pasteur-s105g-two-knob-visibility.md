# Two independent visibility knobs recover the Fourier support census

Source: [March 14 S105g](https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb) separates the two quartic magnitudes by counting the vertices touched by four arcs. The distinction extends to arbitrary levels through a two-parameter observation model.

In a uniform random labelled tournament, retain each vertex independently with probability x. Among pairs whose endpoints both survive, reveal each orientation independently with probability y. The mask is known and independent of the orientations. Normalize by M=E[H]. Averaging the explained centered variance over masks gives the polynomial

    V_n(x,y)=Σ_(j≥1) Σ_(k≥1) [c!/n!] binom(c,k) binom(j−1,k−1) 2^k · x^(2j+k) y^(2j),
    c=n−2j.

As usual, terms with infeasible j or k vanish. Proof: given the mask, conditional expectation keeps precisely the Fourier monomials whose arcs are all revealed. Each surviving level-2j forest with k nonsingleton paths has 2j+k actual endpoints and survives with probability x^(2j+k)y^(2j). Orthogonality gives its squared coefficient, and the exact count of that stratum is S73. This works even though two arc revelations are dependent before conditioning on their endpoint survival.

In particular at x=1/2,y=1 a wedge survives with probability 1/8, but x=1,y=1/4 has the *same marginal edge visibility* and gives 1/16. More generally at fixed marginal r=x²y∈(0,1), each term is proportional to r^(2j)x^(k−2j). Since k≤j, all terms are strictly decreasing in x for n≥3. Thus clustering the same expected number of revealed arcs into an induced subboard (x=√r,y=1) retains strictly greater expected H variance than revealing edges independently (x=1,y=r). This is an exact comparison between two observer families at equal cost in expectation; it does not claim optimality among all data-dependent read policies.

The polynomial separates all (j,k) because the power of y reads j and the remaining exponent of x reads k. For a general tournament statistic that is a signed linear combination on the same forest supports, the same experiment would recover the total squared weight in each stratum, not the named coefficients. For H, retaining the quartic term gives a concrete calibration: its two strata are proportional to x⁵ and (n−5)x⁶ at fixed y.

Roots S70 exact supports, S75 induced observer, S105 equal quartic split. Gauss S196 similarly distinguishes clone banks by shared named triangle hubs rather than marginal slot counts; here clustering creates a proven visibility advantage without any claim about clone configurations or target occupancy.
