# Math transfer 5326–5328: exact second dyadic digit of the r=13 rainbow cycle tier

- [5326 / S266](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S266.md): weighted edge atlas and electrical core defects give distinct frequency-resolved invariants.
- [5327 / S267](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S267.md): source-depth flags and finite Newton support separate formal row debt from physical lift.
- [5328 / S268](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S268.md): the 2r−2 exterior threshold for detecting the first genuine path-cover response difference.

[The canonical strong-graft inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798074580832429) is the peer analogue: one extra physical restriction can force an entire normal form. Here the next digit forces harmonic edge coefficients to be integral, collapsing the projected mod-2 lift.

## Exact second layer

In each of the 256 fully nontrivial 3-cycle characters of the (13,1^13) profile, the dyadic top quotient is exactly
  (Z/4)^16 ⊕ (Z/2)^26
(with the corresponding modules after unramified base change). Thus this tier supplies precisely 4,096 order-four factors and 6,656 order-two factors to the full dyadic top quotient. The other tiers have not been enumerated. The top eigenvalue is 12, so the local dyadic classification is complete for this tier at the second digit.

Proof. In the [ten-site cycle model](https://github.com/eliottcassidy2000/each-problem/commit/fe8e4da8138b0ea6f00496f7394fd163ec727e56), write an integral zero-sector vector f as the five-set edge read W x of a rational harmonic pair vector x. Suppose its residue modulo 4 lies in the primitive top lattice's reduction. Every lower inclusion form must then vanish mod4. At rank two the exact coefficient is 20x, so x is integral. At rank three the coefficient is 10 times the triangle-sum of x, so every triangle sum of x is even. Thus x at mod2 is a coboundary u_i+u_j with even total vertex weight.

Choose a harmonic lift x₀=D ũ−8J ũ of that coboundary exactly as in the preceding note (zero-sum ũ with last coordinate zero, J its root-star lift). The five-set read of x₀ is divisible by four: D ũ contributes 4 times the vertex sum, and the correction contributes −8 times the root-star sum. So f≡2W((x−x₀)/2) mod4; the latter edge vector is integral and harmonic. Conversely, twice the five-set read of every integral harmonic edge vector lies in both reductions, since the rank-two, rank-three and rank-four factors 20,10,4 are all even before the extra multiplication. The common mod-4 reduction is **exactly** twice the rank-26 binary geometry. It follows that no nonzero overlap residue lifts as itself to mod4, although its double survives.

By the embedded-lattice criterion the recoverable mod-4 subspace of the rank-42 top module is that elementary order-two subgroup of dimension26. Extending its binary basis to a full rank-42 basis computes the quotient: 26 order-two factors and 16 order-four factors. The transform by the eight disjoint 3-cycle projectors is unit-denominator dyadic algebra; base extension does not alter Smith multiplicities, and the remaining characters cannot remove these summand factors.

Exact modular check: use the literal 252-coordinate 5-set block; lowest-valuation elimination at 2^12 computes the true primitive kernel bases (ranks of operators 210, 217). Concatenating those bases mod4 yields 51 unit pivots, 26 pivots of valuation 1, and 0 vanishing pivots among its 77 columns. Hence the intersection has size 2^26 and its projection to the mod-2 intersection is zero, directly confirming the analytic lift.
