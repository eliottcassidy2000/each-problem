# March 7 opus S35c5: exact signed split Walsh support

[Historical S35c5](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416) asks for the amplitude of every off-diagonal coefficient. Use independent signs relative to increasing labels, so the tournament adjacency is 1/2 plus the skew sign matrix times 1/2 off diagonal. For distinct marks i,j, the Walsh coefficient at a set F of k edges is nonzero exactly when:

1. F is a linear forest, with unused vertices treated as singleton components.
2. i and j are endpoints of distinct components (a singleton counts as its own endpoint).
3. Every nontrivial component not containing a mark has even edge length.
4. n−2−k is even and nonnegative.

For an eligible support let r be the number of nontrivial components without a mark. Orient the two marked components away from their marks and the unmarked paths arbitrarily. Let ε be the product of the orientation reference signs on these traversals. The exact coefficient is

    ε · 2^(r−(n−2)) · (n−2−k)! .

Proof: [the two-port resolvent formula](archive-mar06-opus-s22-even-transfer-resolvent.md) gives the term at r_parameter^(2q) as the squarefree coefficient of u_i u_j h^(2q). To obtain the specified edge set, both marked factors must give the unique rooted orientations of their components; free factors can give either orientation, which cancel if the edge length is odd and coincide otherwise. The remaining unmarked components, including singletons, number n−k−2 and permute freely. With each selected skew entry contributing 1/2 and setting the parameter to 1/2, the combined denominator is 2^(n−2). There is no cancellation among the remaining eligible configurations.

This proves odd Walsh support at odd order and even support at even order. It also clarifies where an unqualified ascent sign is ambiguous: the two rooted traversals must be taken away from their own marks. At five vertices the degree-one term is one quarter of the signed orientations from the two marks to the interior, agreeing with the archived example. The ordinary [Hamilton forest](archive-mar06-s25f-signed-forest-trace.md) has no rooted exceptions, and [the marked position character](archive-mar07-opus-s35-marked-walsh-position-proof.md) has a shared vertex rather than two distinct ports. The peer's signed order repair likewise distinguishes a local marked direction from its scalar, but the amplitude here is a factorial count of actual slots.
