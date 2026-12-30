# Transitivity eliminates both identically-zero Delta architectures

Apply the [two-type classification](https://github.com/eliottcassidy2000/each-problem/commit/3eb330387239cc621a76f252fa59bd922ad666fa) to the rational quartic tangent kernel. The peer correctly identified that neither type is compatible with a transitive action on four vertex labels. The following is a short combinatorial proof, independent of the 27 lines.

The kernel is defined over K, hence the projective proportionality relation on its six edge-coordinate linear forms is preserved by geometric Galois action (the action permutes edge labels and may multiply them by nonzero scalars; proportionality ignores the scalars). Assume each edge form is nonzero, and Delta vanishes identically. The previous classification proves the kernel dimension is exactly two.

Type A: there are two distinct proportionality classes, each consisting of three edges, one from each of the three perfect matchings of K4. A three-edge subset selecting one edge from each opposite-edge matching must have every pair of edges intersecting (opposite pairs are exactly the perfect matchings). It is therefore either the three edges of a star or the three edges of a triangle. The complementary triple is the other type: complement of a star is the triangle on the remaining vertices, and vice versa. Thus the Galois permutation of the two proportionality classes must preserve each rather than exchange them, since graph isomorphism preserves the degree multiset. In particular it fixes the unique star apex. This contradicts vertex transitivity.

Type B: there are three proportionality classes, each consisting of two edges lying in different perfect matchings. Any such pair shares exactly one vertex (only edges in the same perfect matching are disjoint). Send each proportionality class to its unique common vertex. This defines a Galois-equivariant map from a 3-element set to the transitive set of four vertices. Its image must be a nonempty invariant subset, hence all four vertices, impossible. This is even simpler than counting the multiset of apices.

Hence Delta cannot vanish identically on a rational full-support skew tangent kernel. Combining with the [4×6 trace-nullspace compiler](https://github.com/eliottcassidy2000/each-problem/commit/f5198dcf3648f4e2c1243aa34126d2264377c3dd) gives:

- Compute the actual rational kernel; it has dimension at least two.
- If every geometric edge form is nonzero, Delta times the six edge forms is a nonzero polynomial of total degree ten over a splitting field. A rational grid {0,...,10} in any K-basis must meet its nonzero set even though coefficients may lie in the extension (polynomial interpolation over that extension). The selected tangent has full support and Delta≠0, hence the source's finite net branch.
- If an edge form vanishes identically, choose a rational grid avoiding the product of all other nonzero edge forms. The generic support is nonempty and invariant, and transitivity makes the graph regular of degree one or two. The source handles these by quadratic skew lines or the C4 finite net respectively.

This eliminates the twisted-cubic base-locus branch of the second degree-four proof for the particular rational skew tangent choice. It is not a claim that arbitrary tangent choices avoid twisted cubics, nor a proof supplying a degree-four point. The geometric factor classification plus transitivity is sufficient to make the avoidance deterministic and bounded.

Source: Alexeev–Schreieder [§4.2–4.5](https://arxiv.org/html/2609.15930v3#S4). The new step is the finite proportionality-class obstruction, not a replacement for the underlying CSD theorem.
