# Relative H₂ cannot vanish on every deletion: the lost anchors are visible
Archive pass opus:2026-03-08:S43. [Historical relative-complex calculation](https://github.com/eliottcassidy2000/math/commit/52e525137cb5a0c9f2a9652979444674dec77228).

For U=T−v, exactness over Z gives a short exact sequence
`0 → coker[H₂(U)→H₂(T)] → H₂(T,U) → ker[H₁(U)→H₁(T)] → 0.`
The last group is free and its rank is known exactly from the anchored-triangle basis. Each unanchored component in U maps to the component of the full triangle-overlap graph containing it, with coefficient +1 in coherent orientation; the image is zero if its full component is anchored. Thus the kernel has an explicit integral basis:
1. each unanchored card component mapping to an anchored full component;
2. within each unanchored full component receiving multiple card components, the differences relative to one chosen card component.
No other relations occur, because the nonzero image directions in the proved H₁ basis are independent. In particular the short exact sequence splits as a sequence of abelian groups (not canonically). This isolates the whole obstruction coming from degree one before the global H₂ question needs to be solved.

## A chain certificate on four vertices
Let U be the directed triangle a→b→c→a and add a universal source v. The parent is an augmented path cone, hence has zero reduced homology. The card has H₁≅Z. Thus H₂(T,U)≅Z, even though both absolute second homology groups vanish. Explicitly the relative cycle
`(v,a,b)+(v,b,c)+(v,c,a)`
has boundary exactly the directed triangle cycle living in U. It is an allowed path chain with allowed boundary; the v-incidences telescope. Its connecting image generates H₁(U), so the relative cycle is not a relative boundary. The reported all-zero relative result at order four cannot hold for the regular path complex.

This repairs the proposed induction rather than discarding the relative model: if H₂(U)=0, then H₂(T) is precisely the kernel of the relative connecting map, not all of the relative group. One needs injectivity of that connecting map, after accounting for the exact lost-anchor basis, not universal vanishing of H₂(T,U). More generally the same cone on any card with nonzero H₁ gives an immediate family of counterexamples, including strong card towers from transitive blow-up of a triangle. The parent cone itself need not be strong.
