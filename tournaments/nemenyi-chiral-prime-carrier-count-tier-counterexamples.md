# Chiral excess-minus-one carriers with count-tier failure at every odd prime

Replay kind-pasteur:2026-10-27:S8, [archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/marked_carriers_euler_characteristic_tiers_20261027.md). Its audit distinguishes signed pair-level, affine, A-set and count-tier trijections, proves count failure for the odd-theta family at p=3, and gives a chiral example with no involution witness. Here is a separate uniform chiral construction with full count-tier failure for EVERY odd prime p. It does not settle the original theta-family count question.

## Construction

Let D contain a connected oriented core with vertices A_i,B_i (i mod p), directed cycles A_i->A_(i+1), B_i->B_(i+1), and the p matched arcs A_i->B_i. Thus the core has 2p vertices, 3p marked arcs and Euler characteristic -p. Its full oriented automorphism group is C_p: A and B are distinguished by directed degrees, the automorphisms of each directed cycle are cyclic shifts, and the matching forces a common shift.

Adjoin p+1 disjoint transitive directed paths of mutually different vertex counts 1,2,...,p+1 (a one-vertex path is an isolate). These oriented paths are pairwise nonisomorphic and individually rigid. None is isomorphic to the cyclic core. They contribute p+1 to the Euler characteristic, making D a graph with exactly n-1 arcs on n vertices, where

    T=(p+1)(p+2)/2, n=2p+T.

The full automorphism group remains exactly C_p, acting only as the core rotation, so there are no involutions whatsoever. This is an actual marked oriented subgraph of K_n, not an abstract subaction chosen after the fact.

## Count-tier failure

Let B be the number of free unordered pairs, B=binom(n-1,2), because exactly n-1 edges are marked. Every nonidentity element g of C_p has order p. The fixed vertices of g are exactly the T path vertices; the fixed marked arcs number T-(p+1). Since p is odd no unordered pair can be stabilized by swapping endpoints.

Hence g fixes exactly

    F = binom(T,2) - T + (p+1)
      = binom(T-1,2)+p

free unordered pairs. The remaining B-F free pairs have orbit length p. A consistent orientation assignment exists freely for every such orbit, since no odd-order return swaps the ends. The number of g-fixed tournament completions is therefore 2^((B+(p-1)F)/p), and the ordinary marked-orbit count under the actual symmetry C_p is

    [2^B + (p-1) 2^((B+(p-1)F)/p)] / p.

Suppose it equalled the number of tournament types on SOME C_p-set X of size n-1, under its induced action (the weak count-tier comparison in the archive). Every nonidentity element has the same cycle type on X: x fixed points and p-cycles otherwise. Its unordered-pair orbit count is (B+(p-1)binom(x,2))/p, so Burnside would give

    [2^B + (p-1)2^((B+(p-1)binom(x,2))/p)] / p.

Equality forces binom(x,2)=F. But T-1>p for every p>=3, and thus

    binom(T-1,2) < F=binom(T-1,2)+p < binom(T,2).

There is no integral x at all, even before imposing x congruent n-1 mod p. The two counts cannot agree. This proves full count-tier failure (hence also A-set and pair-level failure) for all odd primes in this genuinely chiral family.

## Significance and limits

The archive's theta examples have extra symmetric components, which permit mixed odd-order Burnside terms to obscure a single bad fixed-count profile. The present rigid-path padding removes those extra terms without changing the required n-minus-one edge count. Under C_p all nonidentity marks have the same exponent by primality, so there is no cancellation or accidental compensation in the Burnside sum. The decisive obstruction is the gap between consecutive triangular numbers, rather than an involution or a probabilistic count.

At p=3 the construction has T=10,n=16. It is intentionally uniform, not a minimum-order chiral hostile (the archive's order-ten example is smaller). The construction merges S67's exact class versus presentation mass, S65's orientation-return parity, and the S56 tree hierarchy's rigid named port. It also offers an actual graph family to separate equal free-bit dimensions from equivariant reductions in the S72 operation-relative representation discussion. No claim of count failure for the original S_p×S_(p-1) odd-theta family at every p is made.
