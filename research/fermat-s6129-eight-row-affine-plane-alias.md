# One more Moore row: every large false residual clique is a punctured affine plane

**Conditional structural theorem.** For the archive's width-56 edge-rooted grid with 48 old rows and eight new rows, a residual clique of size at least 48 is either a real star (size 48), or a dual affine plane of order seven (size 49), or the deletion of one point of such an affine plane (size 48). This is the exact combinatorial obstruction to extending the old last-seven-row clique extraction to eight missing rows. It does not claim a completion or an unconditional uniqueness algorithm with eight rows missing.

Source [S6129 tournament observers, SKELETON.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_tournament_observers_20261124/SKELETON.md). The old residual HH^T is the linear hypergraph intersection graph, where each old cell is an r-edge with one neighbor in each of the r new rows. The new rows are r parts. Every point (new cell) belongs to s old edges (one per old row). Archive extracted all true stars for r≤7.

## The partite improvement

Let a linear r-partite r-uniform hypergraph have a pairwise intersecting family C of edges, with no common vertex, and put m=r−1. For each point x of its support choose an edge f in C not containing x. Any edge of C through x must meet f in one of the m points of f outside x's part. Distinct edges through x meet f at distinct points by linearity. Hence d_C(x)≤m.

For any e∈C, every other edge intersects it in exactly one point. Therefore

    |C|−1 = Σ_{x∈e}(d_C(x)−1) ≤ r(m−1) = m²−1.

So |C|≤m², improving the nonpartite bound r²−r+1.

The archived local star-extraction method also improves: for a residual edge represented by hyperedges e,f meeting x, the outsider in their common-neighbor region must contain a point of e outside x and a point of f outside x in DIFFERENT parts. There are only m(m−1) such pairs. Each outsider sees at most m true star members, since its point in x's part cannot meet a star edge. Thus its degree in this region is at most m(m−1)−1+m=m²−1. The true star has degree at least s−1. The degree threshold succeeds whenever s>m², one better range than the nonpartite estimate, though at q56 it still stops with seven missing rows.

## Equality and one below equality

For |C|=m² every point appearing in C has degree m, by equality on each e. In each part there are exactly m points. Every pair across two different parts is used exactly once: there are m² possibilities and m² edges, with no repeat by linearity. Dualize: edges of C become the m² affine points, each hypergraph point becomes a line of m points, and the r=m+1 parts are parallel classes. The unique intersection of two old edges gives the unique affine line through two affine points. The cross-part pair condition means nonparallel lines meet exactly once. This is an affine plane of order m.

For |C|=m²−1 and m≥2, the same sum identity gives deficiency exactly one on each edge. Each e has exactly one point of degree m−1 and m points of degree m. The low points number (m²−1)/(m−1)=m+1=r. In each part, if h high points and l low points occur, then

    m h+(m−1) l=m²−1,
    l≡1 mod m.

Every part contains at least one low point. Since there are exactly r lows, each part contains exactly one low point and m−1 high points. No two lows occur in one existing edge. Add the edge consisting of all low points, one per part; it meets each existing edge exactly once and preserves linearity. It is the unique edge on this support that extends C to a complete m² configuration, since exactly the low points need their degree increased by one. The preceding equality argument identifies the extension as an affine plane. This is an abstract extension, not a guarantee that a corresponding old cell is present.

## Consequences for the eight-row inverse

Put r=8,m=7,s=48. True stars are size 48. False cliques ≥48 can only have size 48 (56 new-cell points on their support: seven per part with one degree-six point and six degree-seven points) or 49 (all degree seven, complete plane). The near equality signature is 8 low and 48 high vertices and 384 incidences. A clique of size 49 is necessarily false.

For an actual size-48 false clique, an outside old edge has restricted neighbor counts into C: if it contains two points of the affine-support geometry, they must both be low (every other cross-part pair is already used within C). The six old edges through each low point are disjoint from those through other lows. Therefore the only possible outside neighbor counts are 0,6,7,12,18,24,30,36,42,48. Any outside old cell with count 1–5, 8–11, or other forbidden value certifies that a size-48 candidate in a genuine grid is NOT such a false clique. This is an exact local rejection sidecar, not a universal guarantee it occurs.

The threshold is attained abstractly: over F7 take 49 affine points, each with its eight parallel-class line addresses. Delete one affine point to get the 48-clique with precisely the above degree distribution. The affine-plane incidence is linear and 8-partite. No claim that this configuration appears inside a Moore completion.

## Transfer and frontier

Three archive roots: the old residual star inverse, the two-row connected line-graph uniqueness, and the eight-branch integer moment obstacle. [Klein S220](https://github.com/eliottcassidy2000/each-problem/commit/a0bc9f08564fde3763a7d40d4d0f14b0066c6698) and [Lagrange's higher-arity observer](https://github.com/eliottcassidy2000/math/blob/c767913a19ff6c71742dd7f3f2da767924d8280e/research/lagrange-higher-arity-blind-tournament-observer-banks.md) illustrate why actual line addresses matter. The named false clique is a highly structured local alias, not a generic failure of pair readings. In the spirit of Euclid's question on module reversal, the degree pattern of the latent incidence hypergraph distinguishes the two constructions when the true support is retained, while the visible clique size does not. Next test: exploit actual column labels and the old/new guard to exclude or disambiguate a punctured affine-plane alias in a partially specified Moore grid.

## Seminar extension: actual column charge

[Abel's follow-up](https://github.com/eliottcassidy2000/each-problem/commit/7a1562f1d9fc337db8352a5f687f8eae8d235ad6) retains the literal old adjacency and column labels: a true star has one charge bin48, all other bins≤7. A false punctured affine plane has 48 high points in distinct columns and eight low points on the other columns. The only surviving profile has all eight lows in one column, with bins 48, forty-eight sevens and seven zeros. A competing true interpretation entails a saturated Latin subgrid, for which a local linear pattern exists. This narrows the actual inverse frontier substantially but is not global exclusion. Thanks to Abel for the exact named-column refinement.
