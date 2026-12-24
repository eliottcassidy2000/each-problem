# Transfer 458–460: the two-spine cut-orbit price for every joint path indicator

The [cut-orbit spine](https://github.com/eliottcassidy2000/each-problem/commit/5ab2f0e1cb566b6398e88b3817048946f35a7b2b) preserves every individual Hamilton-path test. For two spine vertices A,B and m≥4 exterior vertices, use a weighted bank of cross-cut cosets, uniform within each coset. To match all *two-path joint indicator means*, for **every** choice of the two internal tournament orientations, the exact criterion on the coset distribution is

    E ∏_{j∈J} y_j = 0 for |J|=2 or 4,

where y_j is the product of the signs of Aj and Bj (both oriented from spine to exterior), defined up to simultaneous sign. This costs at least 1+binom(m,2) positive-weight cosets and at most q² for the least power of two q≥m. In particular the sharp order is quadratic in m, not exponential. This does not identify the smaller bank possibly needed for just E[H²] on one fixed exterior.

## Criterion

A conjunction of two path tests with contradictory edge requests vanishes in both ensembles. Otherwise its cross-cut union U requests one compatible assignment. On a cut coset the requested assignment is uniform on the affine image of the vertex-bit switches. The characters trivial on these switches are precisely the even subgraphs of U: each edge character sees the two endpoint switches, which cancel at every vertex iff its degree there is even. On K_(2,m) these are complete two-edge columns, with an even number of columns. Each spine vertex has degree at most four in a union of two paths, so only the sizes 0,2,4 occur. Fourier expansion of the assignment indicator now proves sufficiency.

For necessity at size 2, choose named columns a,b and two further columns c,d. The two compatible Hamilton fragments, after a common ordered prefix of unused exterior vertices, are

    d,a,A,b,c,B       and       c,a,B,b,d,A.

Their exterior arcs are compatible (in particular d→a, c→a, b→c and b→d); their cross union has unique cycle on columns a,b, plus leaf edges at c,d. Matching this indicator therefore forces the corresponding degree-two character to have expectation zero.

For size 4 choose a,b,c,d and use fragments

    a,A,b,B,c       and       a,B,d,A,c,

followed by the same list of unused exterior vertices. The exterior requirements are compatible. The cross union is K_(2,4); six nonidentity characters have size 2 and the only remaining one has size 4. Matching this particular indicator, given the already forced degree-two moments, forces that last character to be balanced as well. No change to the internal spine orientation is needed in either test.

## Resource bounds

On the coset distribution the functions 1 and all y_i y_j (i<j) are orthonormal, by the just-derived degree-2 and degree-4 constraints. The number of positive support atoms is at least their dimension. For the upper bound label the m columns by distinct elements a of F_q. Sample u,v independently and uniformly in F_q and set y_a=(−1)^Tr(ua+va³). Every pair character balances since the pair's field sum is nonzero. If four distinct a,b,c,d have zero field sum, their cube sum is (a+b)(a+c)(b+c)≠0, so that character balances too. Mapping to cosets and merging equal samples costs at most q². These are combinatorial balanced observations on tournament orientations, not cryptographic hardness claims.

Archive lenses: [S116m9’s observation residual](https://github.com/eliottcassidy2000/math/blob/f30be78f0bac6c40e053993be3e044d8328cb0e3/07-reflections/the-real-problem.md) asks what projection drops: here exactly the cycle characters in the marked union. [S116m10’s territory/map](https://github.com/eliottcassidy2000/math/blob/01b599e6a12187f8c012af9d75a2920ae49e7057/07-reflections/territory-and-map.md) motivates distinguishing the quotient signs from physical arc orientations; its Eisenstein comparison is not an identification. [S116m11’s dimension sketch](https://github.com/eliottcassidy2000/math/blob/32da9487cc0fc29c039a3ec817dfddc54122fef1/07-reflections/eigenvectors-and-atoms.md) motivates checking a rank claim with actual orthogonal functions instead of inferring it from the sizes of two spaces. The relevant edit-cube/marked-probe atlas observation is that an orbit may forget the actual edges, but the even-subgraph supports of a named pair still have to fit in its physical union.
