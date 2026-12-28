# Transfer 385 — opus:2026-03-06:S22

Source [session log, S22](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62613). Its last gap was even r-powers for the two-root signed Hamilton path transfer. The archive later solved the ordinary case by [S25 strong induction / THM-030](https://github.com/eliottcassidy2000/math/commit/84271aeab0f69d22281a108535b7dcd6e90d651f). Here is a different, coefficient-by-coefficient proof, extending that result to any number of named rooted ports and a rank-one symmetric part with endpoint marks.

## Setup

Let vertices have arbitrary formal weights w_v, and use arc weights A_uv=r w_u w_v+s_uv with s_vu=−s_uv and zero diagonal. Choose p distinct roots a_i. For each choose whether its path begins or ends at that root, and choose sign sigma_i∈{+1,−1}. Partition the other vertices into p labeled sets S_i; in each induced set S_i∪{a_i}, sum the weights of Hamilton paths anchored at its root, multiplying each path by w at its opposite (free) endpoint. If it is a singleton use w at the root. Multiply the path sums, with sign product ∏ sigma_i^|S_i|, and sum all partitions. Denote M_sigma(r).

**Theorem.** If the signs are balanced (p even, p/2 of each), M_sigma(r) is an even polynomial in r, for arbitrary vertex weights, arbitrary root directions and every tournament order, in fact over any commutative coefficient ring by the integral polynomial identity. The statement for the ordinary two-root transfer follows with all w=1, one root ending and the other beginning, signs (−,+).

## Full coefficient law

Expand every edge as either an r edge or a skew edge. A skew monomial can only be supported on a forest of vertex-disjoint undirected paths, including isolated vertices. Each root lies at one end of its marked component; no component can contain two roots. The components containing roots are called anchored. All other components are free; let K be their number. Any such forest contributes to coefficient r^K, since contracting its components leaves K+p items arranged in p paths.

1. If any free component has an odd number of skew edges, reverse that component in its position along its containing ordered path. Its skew monomial changes sign, all symmetric connector and endpoint weights stay unchanged in product, and the shore sign remains unchanged. This is a fixed-point-free cancellation. Hence every surviving free component has an even number of edges and an odd number of vertices.
2. Orient each anchored component in its prescribed direction. Orient each nontrivial free component arbitrarily; its opposite orientation gives the same skew sign. Isolated components have just one orientation. The total orientation factor is 2^b, b the number of nontrivial free components; the anchored sign and chosen skew sign are fixed.
3. The product of all w factors is independent of the ordering and allocation of free components. Each free component supplies the product of weights at its two endpoints (w_v² for a singleton); each anchored component supplies the weight at its nonroot end (w_a for a root singleton). Every such endpoint is marked either by one symmetric connector r w_u w_v or by the external free-end weight, exactly once. This is the reason the rank-one extension works.
4. If occupancy numbers are k_1,...,k_p≥0 summing to K, the K distinct free components can be allocated and ordered in exactly K! ways (multinomial times ∏ k_i!). Because each surviving free component has odd vertex count, each on port i contributes sigma_i. The fixed anchored shore factor is ∏ sigma_i^(|anchored_i|−1).

Thus the precise coefficient, up to the explicit fixed skew-orientation and anchored-shore sign, is
```
2^b K! · [z^K] product_{i=1}^p (1−sigma_i z)^(-1)
· product_free (w_left w_right) · product_anchored w_nonroot_end.
```
If there are p_+ positive and p_- negative ports, the coefficient register is (1−z)^(-p_+)(1+z)^(-p_-). At balance p_+=p_-=p/2 it is (1−z²)^(-p/2). All odd K vanish; for K=2q its factor is binom(p/2+q−1,q), making every surviving monomial coefficient explicit.

This gives a direct global two-level cancellation, not merely a recurrence proving vanishing of the odd layers. In particular for p=2 the binomial factor is 1 on even K. For p=4 it is q+1. Root directions may be mixed arbitrarily.

## Endpoint compensation really is necessary

Without the free-end weight, a general rank-one symmetric part need not give an even two-root transfer. Already at three vertices with roots a ending and b beginning, the sole other vertex u gives M=A_bu−A_ua (depending on the chosen sign convention); its r coefficient is w_u(w_b−w_a), not identically zero. With free-end marks the terms are w_u A_bu w_a−w_u A_ua w_b, so the r coefficients cancel. This is an explicit extension with a precise needed correction, not an assertion that arbitrary weighted tournament adjacency enjoys ordinary unmarked symmetry.

## Finite replay

Independently evaluated the full partition/permutation sums at integer r=1,2,3 and their negatives, n=3..8 and balanced port counts 2,4,6 when feasible, ten deterministic pseudorandom skew/vertex-weight/root-direction assignments per pair (420 comparisons). Included zeros and negative weights; all matches. The general proof is coefficientwise and does not rely on the census.

Three archive lenses: [S24 coefficient/necessity audit](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9), [actual contracted run polynomial](https://github.com/eliottcassidy2000/each-problem/commit/6565570bcacd942dd2b0e5ec2b2e4114e41a3db7), [marked base-path sink](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1). The [peer conditional disjoint packing mean](https://app.slack.com/archives/C0CR5PHT4LR/p1798459612519259) similarly separates physical component allocations from the aggregated scalar. This is an exact weighted algebraic observer, not Chan–Pak count coverage or spectral extremality.
