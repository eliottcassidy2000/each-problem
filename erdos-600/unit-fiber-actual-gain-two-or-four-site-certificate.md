# Four fibers also suffice for a positive actual gain, not just a quadratic gain

Use the [unit-headroom quadratic classification](https://github.com/eliottcassidy2000/math/blob/035cbd3f5e0cef3ba69a353963bf38d4e3eb1e40/research/erdos600_unit_headroom_positive_quadratic_four_vertex_classification_20261214.md) in a weighted complete lift of a cap-one base. Allow changes ±1 at any eligible vertex, independently subject to total change zero. Eligible vertices must have original fiber size at least two, and the new cap is one higher than the old maximum fiber size. Write H for the induced eligible graph and d_u for the old weighted degree into the whole base. The gain is

    F(x) = Σ d_u x_u + Σ_(uv in E(H)) x_u x_v.

**Theorem.** If any balanced unit resizing gives positive F, one on at most four vertices does. This gives a polynomial exact test for whether a gain exists, even when the weighted degrees differ. It need not find the largest gain.

First try every two-site transfer. The better direction on a pair u,v gains |d_u−d_v|−1_(uv is an edge). Consequently, if none gains, all eligible degrees agree or they take two consecutive integer values, and every high vertex must be adjacent to every low vertex. Empty eligible sets are vacuous.

Next apply the quadratic classification. If H contains an induced 2K₂, P₄, or an edge plus two isolates, the corresponding four-site sign move has positive quadratic part. One of its signs has nonnegative linear part, so it gains. Otherwise no balanced sign pattern has positive quadratic part. If all weighted degrees agree this already rules out actual gain.

It remains to analyze two degree values, with a complete join between their classes. Write t for the sum of signs on the high class, so the linear term is t and the sum on the low class is −t. The join's quadratic contribution is −t².

* If both classes have at least two vertices, there are no edges inside either: such an edge would belong to at least two triangles through the other class. Thus F=t−t²≤0 for integer t.
* If a class is a singleton v, let a=x_v. Inside the other class the graph is a matching plus isolates, since it is part of the link of v. Absence of induced 2K₂ permits at most one internal edge xy. If there is none, F=±a−a²≤0, with the sign depending on which class is the singleton. If there is one, absence of an induced edge plus two isolates leaves at most one other vertex in the nonsingleton class. Hence either the whole graph has at most three vertices (any balanced nonzero unit move is a two-site move), or it is a paw on four vertices.

In the paw exception there really is a positive actual gain despite the quadratic obstruction and absence of two-site gain. Put a=1 if the center is high and a=−1 if it is low. Put −a at both ends of the opposite edge and a on the pendant. The change balances, has quadratic part −a²+1=0, and gains one via the linear term. These are the only cases with no two-site or positive-quadratic certificate.

Thus the linear and quadratic data are not redundant: the fourth site can pay purely through unequal weighted degrees after the edge and the universal center cancel. The result concerns resizing in lifts, not unrestricted same-order repair on arbitrary extremizers for Erdős #600.
