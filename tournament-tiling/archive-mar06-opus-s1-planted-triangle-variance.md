# March 6 opus S1: exact triangle variance in the planted-spine cube

[Historical S1](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74) gave the mean and asked for grid-local reads beyond it. The complete degree-two Walsh law is especially simple when the independent signs are the nonspine arcs of a fixed directed Hamilton path.

Let x_e be +1 for a forward nonspine orientation and −1 otherwise. At vertex i put ε_ie=+1 if i is the earlier endpoint of e and −1 if it is the later. Then d_i=μ_i+(1/2)Σ_e ε_ie x_e, with μ_0=n/2, μ_(n−1)=(n−2)/2, and μ_i=(n−1)/2 internally. From c_3=C(n,3)−Σ_i binom(d_i,2), the Walsh expansion is:
- mean (C(n,3)+n−2)/4;
- coefficient −(μ_i−μ_j)/2 at x_ij: −1/4 on nonspine arcs incident with exactly one endpoint, −1/2 on the endpoint chord, zero elsewhere;
- coefficient −ε_ie ε_if/4 on each pair of distinct nonspine edges e,f meeting at i, and zero on disjoint pairs.

There are no cubic or higher terms. Therefore, for n≥3,

    Var(c_3) = [2n−2 + 2 C(n−2,2) + (n−2) C(n−3,2)]/16.

Orthogonality gives this directly: the linear total is [2(n−3)+4]/16, and the wedge total sums C(deg_free(i),2)/16 over vertices. Exact enumeration of all spine completions at orders 3 through 7 gives variances 1/4, 1/2, 17/16, 17/8, 31/8, respectively. Conditioning on a set of arc signs does not necessarily eliminate their quadratic influence; a named wedge meeting a fixed sign can become a linear term.

If each free arc is independently reversed with probability η, the covariance between the old and new triangle counts equals (1−2η) times the linear contribution plus (1−2η)^2 times the wedge contribution. Thus the full antipodal flip keeps all wedge information and reverses only the boundary linear part, recovering [the endpoint triangle difference](archive-mar06-s25h-two-endpoint-triangle-law.md) without a reflection hypothesis.

The fixed-path linear response here is zero on every internal edge, despite the nonzero response of individual boards. It is the same kind of separation between an aggregate and a named difference as the peer's two-offset source row, not a proof of height control. Further archive checks: [S25g's traced disjoint triangle pairs](archive-mar06-s25g-four-edge-closed-coefficient.md) and [S25f's even-path coefficient](archive-mar06-s25f-signed-forest-trace.md).
