# Tribonacci memory on signed short inverse cylinders

This is a physical finite-address counterpart to the [cyclic 000-avoiding memory law](https://github.com/eliottcassidy2000/each-problem/commit/a41cabc9c5a347cf30264f127bff405809a818fd). Do not infer random Collatz orbit parities, or interpret a cyclically legal word as a Collatz cycle.

For s=±1 use the shortcut (3x+s)/2 on odd x. Restrict inverse odd blocks to I_e(y)=(2^e y−s)/3, e=1 or 2. They are respectively one or two literal inverse steps, ending with an odd predecessor. At y=0 mod 3 neither is integral; otherwise precisely one is integral. A length-k word gives exactly one target residue mod 3^k: its composition is (2^E y−B)/3^k, and the last integrality implies every prior division by reduction modulo the respective 3-power. Different words give different residues since the first disagreeing letter cannot be simultaneously legal on one target. Every actual sufficiently large positive representative of a marked residue has the required positive inverse segment. This is a bijection between allowed words and corresponding cylinder addresses, with no random-orbit assumption. Reflection y->-y exchanges the two signed rails.

Forbid 111 in the ordered exponents. Let A_k be the resulting target residues and a_k=|A_k|, the linear Tribonacci count. Put m=3^(k−1). Under translation y->y+b m with 3 not dividing b, the prefix of length k−1 is unchanged. A prefix fiber has either one or two legal children in its last ternary digit; one-child fibers contribute no directional intersections, two-child fibers contribute exactly one. There are a_k−a_(k−1) two-child fibers. Thus

    |A_k intersect (A_k+b m)| = a_k−a_(k−1),
    TV(Unif(A_k), Unif(A_k+b m)) = a_(k−1)/a_k -> 1/τ.

If the same word is required to avoid 111 cyclically, the residue bijection also transports the cited exact six-state two-sided boundary law and its negative association to actual inverse addresses. This is a conditional distribution on a finite marked residue bank, not an invariant distribution for a forward orbit.

For shifts by b*3^(k−h), freeze the first k−h letters. If their total exponent is E, the remaining target shifts by b*2^E modulo 3^h. Count suffix overlaps directly, with the last-run state of the prefix for linear legality or with both boundary states for cyclic legality. Thus wider-shift correlation can use a finite prefix lookup of (E modulo ord_(3^h)(2), last run state), rather than assuming independent suffixes. The top-digit formula and residue bijection were replayed for both signs through k=9 (59,046 target residues in total).
