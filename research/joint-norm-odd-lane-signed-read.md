# Joint Gaussian/Eisenstein norms: one signed read resolves the eight odd-lane lifts

This answers the coordinate question left in [Transfer 694](https://github.com/eliottcassidy2000/each-problem/commit/66011c913b0d4ad25a8f8b12b9536ed134cb26d8). Let m=2^a, a≥3, h=m/2, G=x²+y² and E=G−xy, read modulo m with G odd. Exactly one coordinate is odd. The norm fiber, if nonempty, has eight elements by that result.

## Name the hidden involution

Multiply both coordinates by 1+h modulo m. This adds h to the odd coordinate and fixes the even one. The new pair has the same G,E since (1+h)²≡1 mod m. This involution commutes with simultaneous sign and swap. Those two ordinary symmetries have orbit size four (different parities rule out the swap, and the odd coordinate rules out a fixed point of negation). The extra involution cannot act by one of them: no permutation is possible, and the odd coordinate changes by h, not by its negative difference of valuation one. The resulting free action of C₂³ therefore accounts for all eight lifts.

## Read all eight, or just the missing bit

The signed read L=x+y+x² mod m is injective on each eight-element fiber. Modulo 2, L reveals whether x is odd, so a swap changes its parity and neither of the other two generators does. Within either orientation a common negation changes L by −2(x+y)≡2 mod 4, whereas the hidden involution changes it by h (the square term changes by zero mod m). Because h is divisible by four, this separates all four readings within the chosen orientation. The refinement thus distinguishes the full fiber without increasing the modulus.

If only the orbit modulo ordinary sign/swap is wanted, one bit suffices: read G at modulus 2m and retain its additional bit. Squares modulo 2m are already well-defined for coordinates modulo m. A common sign or swap fixes this bit, but the extra involution changes the odd square by m modulo 2m, because h² is divisible by 2m. The bit is necessary and sufficient: every nonempty odd-lane fiber has two ordinary orbits.

No sign-invariant integer polynomial read modulo m can recover that bit, even if sign invariance is required only as a function on the odd lane. To see this, decompose P into its even and odd total-degree parts. Sign invariance forces twice the odd part to vanish modulo m on that lane, so the odd part vanishes modulo 2 there. At an odd/even pair the derivative in the odd coordinate of the even part is zero modulo 2; that of the odd part equals its value modulo 2, also zero. Translation by h in the odd coordinate therefore changes P by zero modulo m, since h²=0 mod m. The claim is about polynomial reads over the same ring, not arbitrary invariant functions: the extra bit above is such a function, needing one more target digit in this construction.

## When a degree-one signed read suffices

For L=ux+vy+c to see the hidden move in both orientations, u,v must both be odd. Within an orientation the four signed values use ±(ux+vy) with or without h; they are distinct by reduction mod 4 followed by the h bit. Between orientations a collision occurs iff u−v or u+v is 0 or h modulo m: the two base differences are (u−v)(x−y) and (u+v)(x+y), and x±y are odd. Thus x+3y works for all a≥4. At m=8, two odd coefficients always have either their sum or their difference divisible by four, hence no affine read works. The uniform quadratic read is minimal at the first rung.

An exhaustive replay through a=10 checked 699,040 ordered odd-lane inputs: across each modulus the eight-preimage count, both values of the invariant bit, and distinctness of the signed quadratic read were checked for every admissible fiber. The arguments above prove every a≥3. This is a finite-ring geometry statement, not a change in prime splitting or a global norm representation theorem.

Archive counterparts: [mirror witness bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18639-L18647) separates a global involution from per-fiber counting; [Galilean observer switch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34344-L34352) separates an invariant read from a named observer; [recursive metagraph extension fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57773-L57779) uses orbit grouping once the correct action is visible.
