# March 5 S3: the insertion residual has exactly zero expectation

[Historical A–B–D experiment](https://github.com/eliottcassidy2000/math/blob/4b62fc72f435f9e4e38183cd54c60920932bb363/03-artifacts/code/test_n7_ABD.py) found that near-cancellation was statistical rather than pointwise. The mean cancellation is exact at every order, without needing the intermediate triangle-weight read B.

Fix a marked vertex v in a tournament on n≥3 vertices, and let A count pairs (P,a→b) where P is a Hamilton path of T−v, a,b are consecutive and v→a→b→v is a triangle. Let N count Hamilton paths of T in which deleting v fails to leave a directed Hamilton path. For each path P, record the word with bit 1 at vertices beaten by v. Insertion at an interior gap is possible precisely at a 0→1 transition, with an additional option if the first bit is 1 or the last bit is 0. Its total is one plus the number of 1→0 transitions, by telescoping. Therefore the exact pointwise identity is

    H(T)−H(T−v) = A+N.

For a uniform labelled tournament, a choice of an ordered permutation P of the other vertices and a named gap asks for n independent prescribed arcs to contribute to A: n−2 path arcs plus two triangle arcs to v. The same order and gap contribute to N by replacing the local condition a→b, v→a, b→v with b→a, a→v, v→b. Again exactly n independent arcs are prescribed. Summing over all orders and gaps gives

    E[A]=E[N]=(n−1)!(n−2)/2^n.

Thus E[A−(H(T)−H(T−v))/2]=0 at every order. If the odd-cycle expression D for the half-difference is used, this is exactly E[A−D]=0. It does not bound the distribution or make the residual vanish board by board. The identity also works with independent edge probabilities biased by label: each gap's contribution to E[A−N] is its common exterior path probability times the difference between the two directed triangle probabilities. This specifies the precise place where a nonuniform ensemble can break cancellation. It keeps the named gap of the old experiment rather than substituting a global triangle census.
