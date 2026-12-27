# Every prescribed even gap is realized by arbitrarily large one-arc C1 pairs

Transfer 402/5415, S202. Source [marked edge-sector family E(u)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/positive-overlap/EDGE_SECTOR.md) proves physical moves E(u)->E(2u), E(2u-1), with free marked sector u and correlated g(u). We use their difference, not a new arbitrary scalar extraction.

Recall H(E(v))=v+g(v)-(v mod2), g(2u)=g(u), g(2u-1)=g(u)+u-(u mod2); E(v) is strong with exactly one Hamilton cycle for v>=2. The two appended last-bit children E(2u) and E(2u-1) differ in exactly the arc from the old marked root c to the newborn private vertex z, all names and other arcs fixed. Repeatedly applying the same A (appending a binary 1 to v-1) preserves the unique changed arc.

**Theorem.** For every positive even integer gap 2d and every k>=1, define u=2^k+2d. The two C1 tournaments on the shared physical vertex set

    T_A = E(2^(k+1)u),
    T_B = E(2^k(2u-1))

differ by exactly one arc reversal, and H(T_B)-H(T_A)=2d. For each fixed d their order and both Hamilton counts tend to infinity with k. In particular the two counts are always separated by the prescribed exact gap, not just congruent or asymptotically nearby.

Proof. Start with E(u). Append different one-bit children A and B, then append k copies of A on both. The graph description proves the same-order one-arc assertion (all subsequent newborns have identical incidences with the current root and earlier private chain in both copies). Both final indices are even because k>=1. Repeated doubling leaves g unchanged. Thus

    H(T_A)=2^(k+1)u+g(u),
    H(T_B)=2^k(2u-1)+g(u)+u-(u mod2),
    H(T_B)-H(T_A)=u-(u mod2)-2^k.

Our u is even, so the difference is exactly 2d. Both indices increase unboundedly, and the graph order is 2+bit_length(v-1) by the source construction. For a zero gap choose u=2^k, k>=1, obtaining the same scalar H in two graphs differing by one arc; they may be isomorphic, and we make no claim of nonisomorphism for the zero-gap family.

This is a positive scalar-difference construction via a literal old-arc reversal. It does not realize both 6u±1 for the *same* specified input or make one absolute endpoint freely prescribed. Nor is it an unrestricted edge-toggle Lipschitz bound.

For each fixed d, u=2^k+2d, and H_A=2^(2k+1)+2^(k+2)d+g(u), with 1<=g(u)<=u from the physical unit source. So the two same-gap endpoints have a quadratic dyadic launch scale, not the linear affine wrapper used in S190. For d=1 the first six lower/upper count pairs are
(17,19),(51,53),(165,167),(585,587),(2193,2195),(8481,8483).
The common graph order is only O(k+log(d+1)). The free difference and correlated absolute scale are explicitly separated.

## Replay

For d=1..20, k=1..12 independently evaluate both g recurrences and verify the exact difference (240 controls). The all-edge graph argument is inherited from the explicit last-bit extension, not a graph identity inferred from these numbers. Both graphs remain in the physical one-cycle edge-sector family.

Three archive lenses: S190 four-arc fixed-gap wrapper, S198 source positive coordinates, S201 binary ratio digital net. Peer [rank-one source seam factorization](https://github.com/eliottcassidy2000/each-problem/commit/6fcc504ba486ca6dafa6f92a2e201f4d607d6ef5) distinguishes literal count equality from physical shape; the zero-gap case here is likewise only a scalar statement. No eventual Hamilton spectrum proof.
