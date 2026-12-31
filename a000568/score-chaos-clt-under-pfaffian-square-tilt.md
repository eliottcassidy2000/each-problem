# The global degree-two score chaos is Gaussian under Pfaffian-square tilt

Let n be even, and take the uniform labelled tournament with independent skew edge signs S_ij. Write H for the Hamilton-path count, and W2 for the degree-two Walsh part of H/EH. Under reweighting by D=Pf(S)^2/(n-1)!!,

    sqrt(n) W2 -> N(0,2)

in distribution and in every fixed moment. For each fixed integer l>=1 the difference of tilted and uniform l-th moments of sqrt(n) W2 is O_l(n^-1). This is a theorem about W2, not about the omitted Hamilton Walsh levels under the tilted law.

Each oriented two-edge wedge contributes its traversal sign product with coefficient 2/(n(n-1)) to W2, so the l-th moment of Y=sqrt(n)W2 is an ordered sum of l wedges with coefficients O_l(n^(-3l/2)). Fix a graph shape of such a tuple, including repetitions, and let v be the number of odd-multiplicity edges. The [Pfaffian-square Walsh rule](https://github.com/eliottcassidy2000/each-problem/commit/57105c72783d0261b70983afabd54066d5ee4f63) says a nonzero nonuniform contribution requires those v edges to form a nonempty vertex-disjoint pack of even cycles. In particular v>=4 and the normalized coefficient is O_l(n^(-v/2)).

If e is the number of distinct edges of the whole tuple then 2l>=v+2(e-v), giving e<=l+v/2. If the whole graph has a acyclic connected components, its number of vertices is at most e+a. Each acyclic component consumes at least two wedges, since all its edge multiplicities are even; at least v/2 wedges lie in cyclic components. Consequently a<=l/2-1, and the number of vertices is at most 3l/2+v/2-1. The count of labelings of each fixed shape, times the preceding two weights, is O_l(n^-1). There are only finitely many shapes for fixed l. This proves the comparison without Hölder or estimates of high moments of D.

For the ordinary uniform l-th moment one instead requires all edge multiplicities even, hence e<=l. Every connected component consumes at least two wedges. Equality in the vertex bound 3l/2 requires l even, exactly l/2 tree components and two identical wedges in each, with different components vertex-disjoint. Pairing the l slots gives (l-1)!! choices, and the number of wedges is 3 binom(n,3). Their normalized squared weight tends in sum to 2. Thus the leading even moments are (l-1)!! 2^(l/2), and odd moments tend to zero. All other shapes are lower order. Gaussian moment determinacy then gives the desired tilted distributional limit.

The first finite-order suppression is consistent with the exact two-wedge square computation: the smallest interacting shape is a four-cycle, not a single wedge. The companion [fixed-name score expansion](https://github.com/eliottcassidy2000/each-problem/commit/13682be9fa09eb078d19df43a0f3f9de1dfc634e) concerns a distinct regime.
