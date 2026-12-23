# March 5 opus S11: an exact planted-path normalization at every path length

[Historical Paley asymptotic discussion](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539) compares Hamilton-path counts against the random expectation. The finite observations there do not prove any extremal limit. A separate exact normalization holds across the entire path-length vector for the labelled uniform model *conditioned on one Hamilton path*.

Let P be a fixed labelled directed Hamilton path on n vertices and, in a uniform tournament conditioned to contain P, let X_j count all directed paths on j vertices with ordered positions. For a uniform ordered j-tuple Q, let A be the number of its consecutive pairs agreeing with an arc of P and B the number disagreeing with an arc of P. Then

    E[X_j | P] / ((n)_j/2^(j−1)) = E_Q[2^A 1[B=0]].

This follows exactly by conditioning on the named spine: all arcs outside it retain independent fair choices. It is the same overlap observer at shorter lengths, not an approximation or Paley-specific assertion.

For an explicit sum, write the factor as a product over the j−1 steps of Q, taking (1+ε) when a step uses a spine pair (ε=+1 if forward and −1 if backward), and 1 otherwise. Expanding selects a set of named spine edges. Any selected run of r edges must appear as a contiguous block in Q in either direction. Summing the two directions cancels odd r and gives two for even r, even when j<n. For a spine-edge subset F with k edges and r nontrivial components, the vertices it requires number k+r. Choose j−k−r additional vertices from n−k−r nonrequired sites and permute the j−k collapsed objects. Thus the exact ratio is

    [Σ_F 2^r binom(n−k−r,j−k−r) (j−k)!] / (n)_j,

summing only F whose nonempty runs have even lengths, with k+r≤j. It includes the empty set as the unconditioned term. In particular the first nonzero correction (one length-two run) is exactly 2(j−2)/(n(n−1)) for j≥3, and vanishes for j=1,2. This calculation weights concrete shared path segments and leaves all other segments free; it does not replace the conditional model by a Paley law, establish the conjectured e-limit, or decide maximality. At j=n it is the same overlap expansion that the recent peer moment calculation reads at full length.
