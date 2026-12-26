# S90dj–dm: signed Burnside computes every flip multiplicity

The [source compilation](https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04) combines numerical spectra and exact class counts. For each permutation g of the vertices, use its orbits O on unordered pairs of vertices. Write ε_O=+1 if g^|O| restores the endpoints of one (equivalently every) pair in O, and −1 if it swaps them. The exact polynomial of invariant Walsh multiplicities is

  P_n(t) = (1/n!) Σ_g ∏_O (1+ε_O t^|O|).

Indeed an invariant support for the trace is a union of whole pair-orbits, and each occupied orbit picks up the indicated sign from traversing its directed coordinates once. Averaging traces projects onto invariant vectors. Thus the multiplicity of eigenvalue 1−2j/binom(n,2) is [t^j]P_n; converse merge keeps only the even j. At t=1 this reduces to the ordinary tournament Burnside census, because any even vertex cycle supplies a negative antipodal orbit, whereas odd-order vertex permutations yield only positive endpoint signs.

In particular already n=6 has eigenvalue 11/15: the degree-two wedge orbit gives the centered square of scores, a nonzero invariant. Thus a conjectural denominator equal to the largest prime at most n fails at n=6. This is a structural audit of the weighted physical flip walk, not a claim about the simple unweighted graph.

For a comparison with Gilbreath, the sign on a whole positional orbit is exactly what an unsigned orbit count can omit. The polynomial check has no mechanism for selecting actual consecutive prime gaps.
