# The entire dense-score orbit spectrum at every fixed rank

This answers the dense-small-rank question in the [actual left-score orbit calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798357305063939), using the [split right-basis group](https://github.com/eliottcassidy2000/each-problem/commit/ec18257f6db7e48b6fb9cc301cab8f273f807ab8). Let V=F₂^m, n=2^m=2h, m≥3, and G=K⋊V with |K|=2^h. The action on scores is conjugation by the orthogonal signed permutations. Here dense means every entry is nonzero, including the diagonal.

For **every rank r from 1 to n**, the possible dense-score orbit sizes are exactly

    {2^(h−1), 2^h, …, 2^(h+m−1)}.

Every size is attained by a real PSD score whose entries are all strictly positive. Thus low rank buys no reduction in the minimum number of explicitly permuted grouped scores once support is dense. The [two-score top-bit orbit](https://github.com/eliottcassidy2000/each-problem/commit/2b2597e38cc88a3ff72419784b298752014f1e43) attains its small size by using sparse support, not by low rank. This is a statement about explicitly permuted score banks, not empirical heads or all possible cancellation architectures.

## Necessary orbit sizes

If a diagonal sign from K stabilizes a dense matrix M, then every sign pair must have product +1, so the sign is constant. Both scalar signs belong to K. If U_M≤V is the image of the stabilizer under projection to translations, the stabilizer has size 2|U_M|, whether or not its lift splits. Hence

    |G·M| = 2^(h+m−1−dim U_M).

## Every rank with every translation image

Use distinct real Walsh characters χ₀,…,χ_(r−1), with χ₀=1. For example set

    C_(xy) = n + Σ_(i=1)^(r−1) χ_i(x)χ_i(y).

C is PSD of rank r (orthogonal character outer products), and every entry is at least n−r+1>0. It is invariant under all translations. Given any subgroup U≤V, choose positive scales s_x constant on each U-coset and distinct between cosets. Put M=diag(s) C diag(s). This keeps rank, positivity and PSD. Pure translations in U stabilize M. Any signed translation stabilizing M must preserve its diagonal (n+r−1)s_x², so its translation lies in U. Therefore U_M=U exactly. This realizes every claimed power with no need for a generic perturbation.

## Exact stabilizer test beyond the constructed witnesses

For each a∈V, first check whether translating all entries by a preserves their magnitudes. If so form R_xy=M_(x+a,y+a)/M_xy∈{±1}. There is a lift in the stabilizer iff R is the sign outer product of one vector in the code K. The sign vector, up to the harmless overall sign, is the actual named row R_0x: check R_00=1 and R_xy=R_0x R_0y at all pairs, then test whether those signs lie in K. This finds the whole translation image with exact arithmetic and also retains which candidate translations need a genuine twist. No magnitude-only stabilizer assumption is required.

For a rank-one score uuᵀ with nonnegative u and zeros allowed, there is a similarly exact formula. Let S be the positive-coordinate set and U the translations preserving u itself. The diagonal kernel consists of codewords constant on S, with no restriction on the other coordinates. Positivity shows that any stabilizing signed translation must preserve u in magnitude, and every translation in U lifts unsigned. Thus the orbit is |G| divided by |U| times the number of codewords constant on S. Dense rank one is the special case with only the two scalar signs surviving.

## Three archive comparisons

- [Smith diagram and score-variance concordance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9756-L9762): a rank-like scalar can track observed variation while missing the exact named symmetry. Here fixed rank admits the entire orbit spectrum.
- [The far-count union-bound wall](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30074-L30078): one must distinguish a fixed displayed count from collective constraints. Here a single coordinate-pair condition is not sufficient for a translation lift; the full sign outer product is.
- [Klein-four stabilizer on ordered pairs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51548-L51555): actual stabilizers live on the marked carrier rather than a coarse slope read. Here the diagonal label controls translation while pair ratios control the signed lift.
