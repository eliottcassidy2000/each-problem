# March 6 S25: exact row sums for the signed transfer matrix

[Historical vertex-transitive transfer discussion](https://github.com/eliottcassidy2000/math/commit/d309872b44fe6e7d09482f32fe341ee5f5e469d7) replaces the off-diagonal bank by its total. The following rowwise identity specifies exactly what that argument observes without assuming that vertex-transitivity is pair-transitivity.

Let M_ab for a≠b be the alternating split into one path ending at a and the other starting at b, with sign (−1)^(number of nonroot vertices in the first slot). For every tournament T and vertex a,

    Σ_(b≠a) M_ab = start(T,a) − (−1)^(n−1) end(T,a).

To prove it, use the square-zero algebra on all vertices other than a. Write L_a,R_a for the rooted end and start series, and H for the unrooted series, all with empty coefficient one. Summing b over a nonempty second slot gives exactly H(x)−1, since each path has one first vertex. Thus the displayed row sum is the full coefficient of `L_a(−x)(H(x)−1)`. By the endpoint reversal identity (also applied to the converse), `L_a(−x)H(x)=R_a(x)`. Subtract the full coefficient of L_a(−x) to finish.

Two exact consequences follow. Summing all rows gives zero at odd n and 2H(T) at even n. For a vertex-transitive tournament, every start and end total is H(T)/n, so every off-diagonal row sum is zero. A vertex-transitive tournament cannot have positive even order: all outdegrees equal (n−1)/2. Thus even circulant examples that put both directions on an antipodal pair do not test this assertion for tournaments. If the action is also transitive on *unordered pairs* (for example the odd-prime Paley affine action), symmetry of M makes all off-diagonal entries equal, hence zero, and the diagonal position sums are H/n at odd n by transitivity. For merely vertex-transitive T, the scalar conclusion does not follow from the row sum alone; this note does not assert a counterexample or a general scalar theorem.

This distinguishes the aggregate read from the pair orbit, as in the March Paley deletion chart and the peer's directional SCC reconstruction. It gives a stronger exact identity without transporting a symmetry from the coarse bank that the named bank need not possess.
