# Sharp saturated Freiman span and factorial equality classification (rotation S28)

Source: [actual June 19 S28 HYP-2640](https://github.com/eliottcassidy2000/math/commit/cc0dfeeacbb08855143308509b069c19a3f9a77d), especially its pair_relation_vectors and two-prime exact_rank routine. Rank is not a correction coefficient, but it gives a sharp FINITE span reduction.

## Determinant tariff

For a primitive integer set E={0=e0<e1<...<e_(k-1)=D}, suppose the affine pair-sum equality matrix has saturated rank k−2 (Freiman dimension 1). Then
    D <= 2^(k−2).
This bound is exact, attained by {0,1,2,4,...,2^(k−2)}. More generally, if affine relations with positive and negative coefficient mass at most M span rank k−2, then D <= M^(k−2).

Proof: each balanced integer relation of positive mass m is a sum of m signed incidence rows e_i−e_j, by matching its positive and negative copies. Every square minor of the resulting ordinary incidence matrix is 0 or ±1 (delete coordinates and use total unimodularity; elementary induction on a row with <=1 nonzero, else row sum zero). By determinant multilinearity, any square minor of r relation rows is bounded by the product of their masses, in particular M^r. Take k−2 independent rows, delete the zero coordinate, and form the signed maximal cofactors. They span the one-dimensional nullspace; hence their vector is an integer nonzero multiple of the primitive vector (e1,...,D). The minor deleting D has magnitude at least D, proving the bound. For the source's weighted collision matrix (potentially unequal masses), insert the missing positive or negative copies on the zero coordinate to balance; each side then has mass <=5. The same argument applies.

The source's equality-of-two-modular-ranks heuristic is certified in this size range. If both ranks equal r over distinct primes p1,p2, every (r+1)-minor is divisible by p1p2. If p1p2>M^(r+1) they must all vanish integrally, while a nonzero r-minor mod either prime supplies rank>=r. The historical primes 1000003,1000033 therefore certify all its k<=10 ordinary and weighted ranks. Without the determinant bound the two-probe rule is not generally exact. A single prime >M^(k−2) also suffices for the affine rank.

## Equality classification: exactly (k−2)! saturated primitive sets

Put r=k−2. If D=2^r, take the r independent pair-sum rows from the proof and restrict columns to the r interior vertices. Their determinant has magnitude D=2^r. Split each row into two incidence rows by pairing its two positive and two negative copies. Multilinearity gives 2^r ordinary incidence determinants; every one must be nonzero of the same sign to attain the bound.

Fix any interior vertex v. If in each original row at least one of the two incidence choices avoided v, choosing those rows would give a zero v-column and determinant 0. Therefore some row has both choices incident to v. A nontrivial pair equality has disjoint positive and negative supports (cancelling a common vertex would force its remaining distinct values equal), so the two edges can share a vertex only at a doubled site, i.e. a midpoint relation centered at v. No such row can serve two distinct interior vertices (two parallel edges would imply a false equality of doubled distinct points). There are exactly r rows and r interior vertices, so every row is a distinct interior midpoint constraint.

Direct the two choices from its midpoint to its two arguments. That dependency graph is acyclic: if it had a directed cycle, choose the cycle arrows for those rows, completing arbitrary choices elsewhere. The selected incidence rows would be linearly dependent, contradiction. Hence all r midpoint vertices can be generated in a topological order from the two endpoints 0,D.

Begin at scale 1 in the normalized interval [0,1]. After j midpoint insertions, all denominators divide 2^j. If any step failed to increase the maximum denominator by a factor 2, the final denominator would divide 2^(r−1), contradicting primitivity and D=2^r. At every step j the newly inserted vertex is therefore the unique vertex with 2-adic valuation r−j in the integer interval. At the next step it must be paired with one of the older vertices (all even in the current grid); no two older vertices can halve the grid. Conversely the midpoint of that unique newest odd-grid point and any older distinct point lies at an unused finer-grid point, exactly doubles the denominator, and supplies an independent midpoint relation.

Thus the entire equality family is:
    start {0,2^r};
    insert their midpoint;
    repeatedly insert midpoint of the most recently inserted point and any one of the other existing points.
There are 1*2*...*r=r! choices. Distinct choices give distinct final sets because 2-adic valuations recover the chronological order, and the older parent of a new midpoint is twice the midpoint minus the newest previous point. Every constructed set is primitive, saturated (the triangular midpoint equations are independent), and has the stated span. This proves the factorial classification at all orders, not just a finite list.

Exact endpoint bank replay using rank mod257 (certified by the same 2^r determinant tariff):
- k=3, D=2, candidate sets 1, saturated=1.
- k=4, D=4, candidate sets 3, saturated=2.
- k=5, D=8, candidate sets 35, saturated=6.
- k=6, D=16, candidate sets 1365, saturated=24.
- k=7, D=32, candidate sets 169911, saturated=120.

## Consequences for the archived sector route

A saturated Freiman-rank primitive set is contained in [0,64] at k=8, [0,128] at k=9, and [0,256] at k=10, regardless of sumset excess. The preceding S27 full span20 bank handles only part of this finite region. Extreme-span forms are not arbitrary high-rank packets: they are exactly the dyadic midpoint chains with forced newest-node participation. This is an all-order structural conclusion from the matrix rank, not a statement about the size or sign of the sector correction. Lower-rank and larger-span rows still require an independent argument.
