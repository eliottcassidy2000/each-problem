# Positive first path homology forces distinct-vertex H₂=0

In a tournament, use integral path chains with the usual alternating deletion boundary, retaining only chains whose boundary is allowed. Distinct-vertex paths are a subcomplex of regular GLMY paths. Degree two is the same in both: repeating a vertex in a length-two allowed path would require opposite arcs. The two versions have the same H₁, but degree-three boundaries can differ.

**Theorem.** If integral H₁ of a tournament is nonzero, then its distinct-vertex H₂ is zero. There is no claim here about distinct-vertex H₃. The proof uses the [canonical round decomposition](https://github.com/eliottcassidy2000/each-problem/commit/b1569c34ec5b5923a07599300f2f855cb674a9aa) and the [regular GLMY vanishing theorem](https://github.com/eliottcassidy2000/each-problem/commit/41cdd07050f58962741604544188f6a0a5378337).

## The exact degree-three difference

Every allowed regular but non-distinct 3-path in a tournament is \(vabv\), a based directed triangle. Its two interior faces are forbidden: \(vbv\) and \(vav\). They cannot occur as faces of distinct paths or as end faces of allowed paths. Thus the repeated part of an allowed 3-chain independently has zero signed row and column sums for each \(v\), in the bipartite graph of contacts \(a\to b\) from outneighbors of \(v\) to inneighbors of \(v\). In fact the quotient of the degree-three chain groups is the direct sum of the integral cycle spaces of these contact graphs. The additional degree-two boundaries have the form \(\sum_{a,b}x_{ab}(abv-vab)\) for zero-marginal matrices \(x\).

## Filling one rectangle without repeats

Suppose \(a_0,a_1\) and \(b_0,b_1\) form a full contact rectangle; relabel so \(a_0\to a_1\). Put
\[
 P=va_0a_1b_0-va_0a_1b_1,\qquad
 Q=a_0a_1b_0v-a_0a_1b_1v.
\]
Their paths are distinct-vertex and allowed. The only potentially forbidden face in either difference is common to its two summands and cancels. Alternating deletion shows \(\partial(P+Q)=-\sum_{i,j}(-1)^{i+j}(a_ib_jv-va_ib_j)\), exactly the negative of the repeated rectangle boundary. No edge between the two \(b\)'s is used.

## Round quotient with arbitrary fibers

By the canonical theorem the tournament is a substitution over a strong round quotient. For root \(v\) in one fiber, a directed triangle through \(v\) either lies wholly inside that fiber or uses three distinct fibers (uniform cross-arcs exclude the other case). The external contact graph is Ferrers: put the quotient root first; its outshore precedes its inshore, and each outshore vertex sees an initial segment of the inshore. Blowing up vertices with arbitrary positive multiplicities preserves nested neighborhoods. Any integral zero-marginal matrix in a Ferrers graph is a sum of rectangles: choose an outshore row with largest neighborhood, and move every other row's zero-sum differences to it via rectangles; its residual vanishes by the column sums.

Internal contact cycles give distinct-vertex 2-cycles inside the root fiber. Each bounds in the full tournament by appending a single vertex of any outneighbor fiber to every path: this cone introduces no repeated vertex, and its boundary is the original cycle up to overall sign. Thus all new regular degree-two boundaries already occur in the distinct complex. Every 2-cycle bounds regularly by the cited theorem; replacing its repeated contribution by these fillings proves the result integrally. The step comparing degree-two boundaries does not compare degree-four boundaries or resolve HYP-299 as stated for distinct H₃.

## Three older lenses

- [Relation-count rather than mass](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19238-L19246): retain a literal signed relation to see why an aggregate projection is insufficient.
- [Dichotomy recursion atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46781-L46789): decompose into genuinely different regimes; external repeat boundaries have a two-shore repair, internal ones use a cone.
- [Fixed-ray four-comb](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74203-L74218): retaining a common chart (here a largest row) converts varying local supports to uniform relations.
