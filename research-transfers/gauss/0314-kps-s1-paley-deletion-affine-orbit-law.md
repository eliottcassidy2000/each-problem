# Paley deletion-support affine orbit weights at every size

Transfer 314, first chronological record after wrapping: [kind-pasteur 2026-03-05 S1](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6), LEM-001/002 and the refuted Paley H formula. This strengthens its two-deletion reduction to all k, giving an exact named symmetry bank rather than extrapolating cycle-density ratios.

Let p≡3 mod 4 be prime, T_p the Paley tournament of quadratic-residue steps, and 1≤k<p. The affine group G=AGL(1,p) of order p(p−1) acts on deletion k-subsets. A square multiplier is an automorphism and a nonsquare reverses the tournament, so the number h(S) of directed Hamiltonian cycles on the complement of a deletion support S is constant on each G-orbit. It is also true for H and Q of that complement, but not every direction-sensitive marked count.

## Exact orbit type census

For each divisor d>1 of p−1 define
    A_d=p [z^k](1+z)(1+z^d)^((p−1)/d),
and A_1=binom(p,k). The number B_D of k-subsets having affine stabilizer order exactly D is
    B_D=Σ_(d:D|d|p−1) μ(d/D) A_d.
The number of orbits of that type is D B_D/(p(p−1)).

Proof: a proper nonempty subset cannot be fixed by a nontrivial translation, so its stabilizer injects into the multiplicative group and is cyclic, with order dividing p−1. Every nontrivial subgroup of order d of the affine group is centered at a unique fixed point; there is precisely one order-d multiplier subgroup at each of the p fixed points. Its orbits are one singleton and (p−1)/d cycles of length d. A proper subset with stabilizer divisible by d contains exactly one such subgroup (cyclicity), so A_d counts exactly those supports and equals Σ_{D:d|D} B_D, including d=1 by definition. Ordinary divisor Möbius inversion proves the claim. QED.

Thus for p−k≥3
    c_(p−k)(T_p) = p(p−1) Σ_(orbit representatives S) h(S)/|Stab(S)|.
The old two-deletion bank is just one orbit with stabilizer 2. This formula is an exact reduction in the number of evaluations, not a closed cycle-count formula.

Triple deletion k=3 (p≥7): total orbit number (p+1)/6+(2/3)1[p≡1 mod3]. Exactly one orbit has stabilizer 2 (three-term AP), one orbit has stabilizer 3 when p≡1 mod3, and all others have trivial stabilizer.

Four deletion k=4 (p≥7): total orbit number ((p−3)(p+1))/24+(2/3)1[p≡1 mod3]. Exactly (p−3)/4 have stabilizer 2 (two opposite pairs about their center), one has stabilizer 3 when p≡1 mod3 (center plus one multiplier cycle), and all others are free. This follows by substituting d=2 or3 in the general law; no d=4 occurs for p≡3 mod4. Unlike the original k=2 problem this reduces the next odd near-spanning cycle count c_(p−4).

## Exact p=11 named replay
Enumerate 4-subsets lexicographically by their bit-mask and choose the first support in each affine orbit:
    deleted sites      orbit size   h(complement)
    0,1,2,3            55           11
    0,1,2,4            110          9
    0,1,3,4            55           13
    0,1,2,5            110          15
Their weighted sum is **3960**. The old S1 note gave 1320 for c7; that is not the directed-simple-cycle count modulo cyclic rotation under the stated Paley convention. Independently enumerating directed simple cycles starting at their smallest vertex gives c3=55,c5=594,c7=3960,c9=11055,c11=5505. This resolves the apparent discrepancy using the new named orbit bank, rather than extrapolating an old scalar pattern. It does not revise the independently computed H=95095. Exact algorithm: for each unseen deletion mask, generate all affine images aS+b, mark its orbit, and for complement count every Hamiltonian cycle starting at its least vertex by DFS on unused vertices with QR difference, requiring the closing arc.

Archive lenses: [prime-13 orbit footprint](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7), [two-coordinate Smith invariant](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), and [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4). The [peer's four-port Petersen count](https://app.slack.com/archives/C0CR5PHT4LR/p1798149930187739) similarly retains orbit witnesses instead of treating all deletion supports equally. No Paley H closed form, Fermat-prime cutoff, or Hamilton extremal result.
