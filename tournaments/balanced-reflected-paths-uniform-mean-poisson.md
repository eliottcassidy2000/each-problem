# Balanced reflected paths: uniform √e mean, including every overlap

Take any controller tournament C on m swapped pairs, and the [balanced lifts](converse-controller-compulsory-free-sector.md) of either parity. At i choose a uniform subset of floor(d_i/2) outgoing controller arcs as good, independently over vertices, where d_i is the controller outdegree. The terminal representatives may be fixed. Let F denote the number of reflected Hamilton paths, not the whole path count. Then

    E F / m! = √e + O(1/m)

uniformly over **all** controllers. In fact the auxiliary thinned double-test count below is within O(1/m) total variation of Poisson(1/2).

## Mean identity

For a uniform order of controller labels, an interior double occurs when the center controls both adjacent edges, a terminal double when the last label controls its predecessor. No two doubles can be adjacent. A double leaves one free bit elsewhere, as there are m tests on m bits and at most two at a bit. An interior double is consistent iff the two outgoing signs differ, and a terminal double iff its controlled edge is bad. These tests use independent choices at different vertices.

Hence the expected number of lifts of this order is the product of 1+ε_i over doubles, where for interior doubles ε_i=1/(d_i−1) at even degree or 1/d_i at odd degree (twice the opposite-sign probability, minus one). At a terminal double use ε_i=0 at even degree and 1/d_i at odd. All are in [0,1]. Keep each double independently with probability ε_i, given the order; call the count Z. Then E F/m! = E 2^Z. This thinning is a separate auxiliary experiment.

## One predecessor pays for each overlap

Write b_j=E binom(Z,j). For any j selected positions, the expectation of their product of retained indicators is ≤8^j/(m)_j, where subscripts denote falling factorials. Indeed if possible, positions are nonadjacent, not first, and j≤m/2. First expose the labels of these centers. Their immediate predecessors are j distinct noncenter positions. Ignoring all right-hand tests leaves at most ∏ d_i possible assignments out of (m−j)_j. But ε_i d_i≤2 for either type. Thus the bound before simplification is 2^j/(m−j)_j. This gives the asserted bound since (m)_j/(m−j)_j≤binom(2j,j)≤4^j. 

A random j-set of positions includes the terminal position or two positions at distance two with probability O(j²/m), by a union bound. Thus all terms involving overlaps or the terminal together contribute at most O(j² 8^j/(m j!)) to b_j. No independence of intersecting triples was used.

## Disjoint triples

A triple consists of an interior center and an unordered pair of its outneighbors, of weight ε_i. Total weight W=(binom(m,2)−number of odd d_i)/2=m²/4+O(m). Each label is incident to weight at most 3m/2: ≤m/2 as center, ≤1 at each other center as endpoint. For large m, j independent weighted triple draws have a repeated label across draws with probability ≤O(j²/m). Write D_j for the total weight of ordered disjoint triple tuples. Hence 0≤W^j−D_j≤O(j²/m)W^j.

Disjoint triples contribute exactly 2^j D_j/[j!(m)_{2j}] by collapsing ordered blocks with two possible orientations per block (zero if 3j>m). For j≤√m and large m, (m)_{2j}/m^(2j)=exp(O(j²/m)); consequently this contribution differs from (1/2)^j/j! by O(j²/(m 2^j j!)). For j>√m use the predecessor bound on **all** terms, giving b_j≤8^j/j!; the same bound holds trivially for j>m/2. We obtain

    Σ_{j≥0} 2^j |b_j − (1/2)^j/j!| = O(1/m).

Expanding E t^Z at t=1 and using the coefficient ℓ¹ norm 2^j of (t−1)^j proves the total-variation assertion. Evaluating at t=2 proves the mean. This is neither concentration of F for a random lift nor a bound on the unrestricted Hamilton maximum.
