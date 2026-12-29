# Synchronized one-parameter square-sum subdivisions work at density one

Extend the [fixed-label induced two-subdivision compiler](https://github.com/eliottcassidy2000/each-problem/commit/fdc03b3e59c82d6f46f07c2602841531189e4c55) and Euler's polynomial-height improvement (Slack 1798520898.653599). The latter chooses a separate parameter for each edge inside a common interval. Here one common parameter suffices for the entire prescribed graph, at asymptotic density one for any fixed finite labelled instance.

Let a_i,b_i (1≤i≤E) be the prescribed distinct-endpoint edges, with no repetitions as unordered pairs. Fix distinct nonnegative offsets d_i with d_i≡a_i+b_i+1 (mod2), e.g. d_i=2i+((a_i+b_i+1) mod2). Let W run through positive even integers, and define
    w_i=W+d_i, u_i=(w_i²−a_i−b_i−1)/2,
    x_i=u_i²−a_i, y_i=w_i²−b_i.
The intended paths a_i–x_i–y_i–b_i are always square-sum paths once W is large.

**Theorem.** For a set of even W of relative natural density 1, all labels above are distinct except for intentionally shared original endpoints, every new vertex has exactly the intended contacts among all original vertices and all new vertices, and the entire two-subdivision is induced (with original edges preserved). The maximum new height is O_{instance}(W⁴). No independent parameter choice, CRT for cross-edge conflicts, or independence assumption is required.

Proof. All u_i are integral by the parity selection. For large W, the x_i are in a quartic band and y_i in a quadratic one. Distinct d_i give x_i−x_j of order W³ and y_i−y_j of order W, so labels are distinct; original labels are bounded. Each unintended original contact is excluded eventually by the nonzero fixed offset from u_i² or w_i², as in the original compiler.

For mixed-bank contacts between distinct paths, write
    x_i+y_j=(u_i+1)² +(y_j−y_i).
Here the last offset is a nonzero linear polynomial in W with leading coefficient 2(d_j−d_i), while the nearest distinct square offsets at (u_i+1)² have order W². Consequently none of these cross-contacts survives beyond a finite threshold.

It remains to exclude x_i+x_j and y_i+y_j for i≠j. The square-root expansion gives
    sqrt(y_i+y_j)=sqrt(2) W+β_ij+O(1/W),
    sqrt(x_i+x_j)=W²/sqrt(2)+α_ij W+γ_ij+O(1/W).
Indeed the first radicand is a quadratic polynomial with leading coefficient 2, and the second a quartic polynomial with leading coefficient 1/2. Matching the leading three coefficients gives the second displayed expansion with real constants. On W=2n, both displayed polynomial parts have irrational leading coefficient. Weyl's equidistribution theorem says their fractional parts are uniformly distributed. For the exact root to be an integer the respective polynomial part must be within O(1/W) of an integer. For any fixed ε>0, all sufficiently large such W have fractional part in [0,ε]∪[1−ε,1]; their upper density is at most 2ε. Thus the exceptional set has relative density zero. Taking a finite union over named pairs proves the theorem. No claim about a joint independent distribution of the phases is used; a single marginal estimate for each bad event suffices.

The quartic height statement follows directly from the formula. Constants and the onset of the density guarantee depend on the fixed instance. This does not replace Euler's uniform bound for a growing graph, or prove a least-height asymptotic.

**Archive lenses.** [Erdos #25 irrational Beatty coverage](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/erdos25_irrational_slope_beatty_reciprocal_covariance_erdos_20261211.md) warns that quadratic frequencies can be resonant even when individual rotations are uniform; here no joint independence is needed. [Gilbreath parabola zero-carry law](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/erdos-gilbreath-parabola-zero-frequency-and-many-lag-law.md) supplies the same polynomial equidistribution mechanism, but distinguishes retained slope relations from independent clocks. [Berggren quartic-wall finite replay](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/experiments/berggren_ap_square_nonregular_20261019.py) uses exact integer/rational polynomial signs rather than a rounded root: here the asymptotic irrational coefficient proves a density statement about literal perfect squares, not a numerical proximity test.

This gives a synchronized induced arithmetic encoding of any fixed finite graph, hence also a family of exactly marked relative forest complexes, not a proof of a consecutive-window Hamilton path conjecture or Pollock's global positive representations.
