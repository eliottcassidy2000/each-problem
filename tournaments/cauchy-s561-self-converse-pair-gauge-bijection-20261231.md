# S561 transfer: direct pair-gauge bijection for the self-converse mirror

Source: [S561 resend and direct small-order census](https://github.com/eliottcassidy2000/math/commit/cff998f38308e8daf29ad80efc68dc0fafb6c2ec). The census certifies the anti-Burnside sequence independently. The immediately preceding [S560 supplement](https://github.com/eliottcassidy2000/each-problem/commit/95644741b0bc52522b093e280409c81b20be5bb6) obtained the even and odd coloured-tournament formulas arithmetically. Here is an actual isomorphism-class bijection, including the hidden automorphism centralizer.

Every tournament automorphism has odd order: an even order element has a power of order two, and a nontrivial involution interchanges two vertices while preserving their directed edge, impossible. Every self-converse tournament T has an anti-automorphism alpha whose square is an automorphism of odd order; if k=ord(alpha^2), then alpha^k is an anti-involution. Such an involution has at most one fixed vertex (two fixed vertices would force their connecting edge to reverse).

All anti-involutions of T are conjugate under Aut(T), by an elementary argument avoiding any group-extension assumption. If alpha,beta are anti-involutions, g=alpha beta is an automorphism of odd order r and alpha g alpha=g^(-1). Hence g^k alpha g^(-k)=g^(2k)alpha. Choose 2k=-1 mod r and obtain beta. In particular a marked anti-involution has just one orbit under the actual automorphism group.

Now fix alpha, with pairs P_i={i+,i-}, and the sole fixed vertex o if order is odd. Choose the sign gauge uniquely so i+ -> i- inside each pair. Introduce on the m pair labels an ordinary tournament X with
    i -> j iff i+ -> j+ in T.
Attach to each unordered pair ij a binary colour
    b_ij=1 iff i+ -> j- in T.
The anti-involution relation makes b_ij=b_ji, since i+ -> j- iff j+ -> i-. If o exists, attach a binary vertex colour b_i=1 iff i+ -> o. All other arcs are forced: minus-minus arcs are converses of plus-plus, the two cross-pair contacts are determined by the common b_ij, within-pair directions are gauge-fixed, and o-minus arcs are complements of the corresponding o-plus relations. In particular every (X,b_ij,b_i) gives a literal self-converse T by this construction.

Isomorphisms preserving the named anti-involution necessarily permute its pairs and preserve the unique signs of their within-pair arcs; the fixed vertex, if any, must remain fixed. Hence they correspond exactly to colour-preserving isomorphisms of X. Conversely any isomorphism of underlying self-converse T,T' transports alpha to an anti-involution of T'; compose with an automorphism of T' to conjugate it to the chosen alpha'. Therefore forgetting the chosen anti-involution gives a bijection on isomorphism classes, not a weighting by the number of involutions.

Consequences:
* SC(2m) is literally enumerated by edge-two-coloured tournaments of order m; SC(2m+1) by those with an additional vertex two-colouring.
* C_Aut(T)(alpha) is isomorphic to the colour-preserving automorphism group of X.
* Number of anti-involutions in T is |Aut(T)|/|Aut_col(X)|. It is odd; the full anti-automorphism coset has |Aut(T)| elements.
* An isomorphism-class rooted colour polynomial from the preceding transfer has an intrinsic interpretation in T: count pairs whose within-arc source beats the lone fixed vertex of an anti-involution. Conjugacy makes the count independent of the chosen anti-involution. At odd order this fixed vertex may itself vary under Aut(T), but the marked-pair count is invariant.
* Every anti-involution is actually the only anti-automorphism if and only if Aut(T) is trivial. A unique anti-involution is a weaker condition: it occurs exactly when Aut(T) centralizes alpha.

The marked gauge avoids arbitrary choice of representatives in the actual tournament, and shows why the edge colours are symmetric, rather than a second unrelated tournament. It does not imply the automorphism group of T itself equals that of the compressed pair board: only the centralizer is recovered.

Archive lenses: [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886). This identifies the exact marked compression behind the earlier arithmetic mirror, and connects the quotient to the user's ordinary automorphism-tower research without assuming an isomorphism of full automorphism groups.
