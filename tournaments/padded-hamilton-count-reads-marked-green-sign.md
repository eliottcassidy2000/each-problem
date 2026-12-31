# A raw Hamilton count can read a marked Green sign after selective cloning

Combine the [cyclic-triangle decoder from one unweighted Hamilton count](https://github.com/eliottcassidy2000/each-problem/commit/fdc7b6183f152fb1458a86f24f30e28065e4bdbc) and the [polarized pair Green inverse](https://github.com/eliottcassidy2000/each-problem/commit/b8ee1b82680ae8ab63b834600bc870f95612bd23). This answers the marked recovery question, not spectrum realizability.

## One efficiently sized call per marked edge

For ordered distinct old sites u,v, append w with w→u and v→w; fix its other arcs arbitrarily. Replace each of u,v,w by a transitive module of size Q=4n, where n is the old order. Leave other sites as singletons. This keeps an induced copy of the original tournament. Cyclic triples require three distinct modules, since two names in a module have identical exterior views and each module is transitive. Thus their count is
`1[u→v] Q^3 + R`, where, with m=n−2, the nonnegative remainder is at most
`3m Q^2 + 3 binom(m,2) Q + binom(m,3) < Q^3`.
The triangle itself is cyclic exactly when u→v. First apply the cyclic-triangle decoder to this O(n)-site tournament, with its transitive blocks. One Hamilton count on the resulting O(n log n)-site strong tournament gives the triangle count and the quotient by Q³ gives the named arc. This was checked for all 10,650 board/pair choices through order five at the triangle-digit stage.

Apply this to the ordered signs needed in the Green observer: each x_i uses its internal arc, and each off-diagonal entry uses the two indicated named cross-arc signs. Then an integer triangular solve returns the marked Green entry. For a known retained route in the positive Hasse forest case, only the internal signs on that route need be read; the absolute value is already fixed by its length. A route with a deleted intermediate gives zero.

## If only one call total is allowed

There is also a much larger single-call construction. For each old vertex i add its own apex w_i with w_i→i and j→w_i for every other old j. Order the apex-apex arcs arbitrarily. Label the resulting 2n vertices by a=1,…,2n, write L=3(2n)^3+1, and put e_a=a+L a²+L² a³. All three-label sums e_a+e_b+e_c are distinct: the three base-L positions give the first three power sums without carry, and Newton identities recover the three labels as an unordered set.

Replace each vertex a by a transitive module of size 2^e_a. The binary expansion of the triangle count now marks exactly the cyclic triples of the augmented original board, at known positions, with no carries. In particular the digit for {w_i,i,j} reads i→j. Apply the same cyclic padding once and recover the entire named board and Green inverse from its single ordinary Hamilton count. This version has exponentially many sites in a polynomial in n, not a polynomial-size one-count reduction.

## Why fixed padding alone loses the marks

If old vertices are not cloned and all new arcs are fixed independently of the old edges, the full labeled outdegree vector of the padded board is fixed by the original labeled outdegrees. Its cyclic-triple count is therefore fixed as well. Any extraction that factors only through that count cannot separate two source boards with the same labeled scores. Selective cloning before the extraction is what exposes the individual arc. This does not rule out raw padded counts that exploit higher path-cover terms, and the construction does not preserve the original legal deletion rule against the added sites.
