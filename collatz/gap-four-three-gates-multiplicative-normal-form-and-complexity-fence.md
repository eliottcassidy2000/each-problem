# The fixed fourteen-step gap-four gates are three literal multiplicative shifts

Use the [three named paired gates](https://app.slack.com/archives/C0CR5PHT4LR/p1798387911162049) of fourteen steps and nine odd steps. Their lower input maps are x→(P x+c_b)/Q with P=19683, Q=16384 and c_b=34159+288b for b∈{0,1,9}. The residue classes of x for these b are respectively 2299,9371,411 modulo Q. Every gate also maps x+4 to its lower output plus four.

At every checkpoint with a preceding and following gate, the variable

    v = (3299 x+34159)/288

is an integer. In fact x≡91 mod288 and v≡1161 mod3299. In these coordinates the gate is exactly

    v' + b = (P/Q)(v+b),       Q | v+b.                 (1)

Thus only one of the integers v,v+1,v+9 is divisible by Q at an allowed input. At an interior checkpoint the preceding and following names are visible simultaneously:

    v ≡ −b_previous (mod P),    v ≡ −b_next (mod Q).

For the close two-gate family, omit 9. Its map on allowed integer inputs is simply nearest-integer multiplication by P/Q (the additive correction on the b=1 branch is P/Q−1<1/2). This is a normalization of the exact rare two-residue survivor, not an assertion that rounded multiplication stays in those residues.

## Exact normalization and converse

Writing z=3299 x+34159 gives Q z'=P z+3299·288b. A preceding gate forces z divisible by 9, since P and 288 are divisible by 9 and Q is prime to 9. A following gate forces z divisible by 32, since Q and 288 are divisible by 32 and P is odd. Thus 288|z at every interior checkpoint. Inversion gives v=1161+3299 j and x=91+288 j; the two affine equations agree without rounding.

Conversely, suppose v>34159/288 lies in v≡1161 mod3299 and Q|v+b. Formula (1) yields an integer v' in the same congruence class: modulo 3299, where Q is a unit, P≡Q. The corresponding x' is a positive integer and its integrality forces the unique old input residue for b. Thus an infinite integer trajectory of (1) in that progression is equivalent to a positive trajectory using those gates from an interior checkpoint onward, with no hypothetical predecessor needed for this converse.

## A factor complexity and repetition requirement

Put r=P/Q. Every positive trajectory satisfies v_j+9≤r^j(v_0+9) and grows strictly. Let p(k) be the number of length-k factors of an infinite gate itinerary. Two checkpoints that have the same next k names have difference divisible by Q^k: under k matched shifts their outputs differ by P^k/Q^k times their integer input difference. Thus all starting checkpoints with v_j≤r^n(v_0+9)<Q^k have distinct next k names. Consequently

    p(k) ≥ [log Q/log r] k − O_(v0)(1)
         = 52.8975569137... k − O_(v0)(1).

The same exact slope is obtained using the [named backward residue](https://app.slack.com/archives/C0CR5PHT4LR/p1798387959816239). More generally, if a word of length k is marked around the checkpoint with l letters before and k−l after it, equal marked words force a difference divisible by P^l Q^(k−l). This is genuine CRT separation, but yields the *same* leading slope, not a product improvement. Indeed log(P^l Q^(k−l))=k log Q+l log r, and one must start counting at j=l. The l extra logarithmic heights cancel the l checkpoints that lack the past. This applies uniformly to all placements l, for every actual hypothetical trajectory.

There is a finite repetition cap too. If a p-letter block u occurs m consecutive times starting at j, then the one-block affine map is (P^p v+C_u)/Q^p with 0≤C_u≤9(P^p−Q^p). Hence W=(P^p−Q^p)v_j+C_u is a positive integer, and following m repeats requires Q^(pm)|W. Its upper bound P^p(v_j+9) gives

    pm ≤ (log r/log Q) j + (log P/log Q) p + log(v_0+9)/log Q.

This directly excludes eventual periodicity, and the complexity fence excludes all schedules with limiting upper complexity slope <52.89755, in particular Sturmian itineraries. For the binary two-gate system, the separate [equal-composition scalar Mahler theorem](https://github.com/eliottcassidy2000/math/commit/d771126cf32a7808b79b6d25c6bfcbccf18631b5) also excludes every nonperiodic binary uniform substitution fixed point used as its gate itinerary (and all its tails), regardless of complexity slope. The two target parity blocks have length 14 and nine odds as required. This extra statement is not claimed for arbitrary ternary automatic words.

No claim is made that every remaining itinerary is unrealizable. A finite all-script census cannot settle the existence of an infinite ordinary positive seed.

## Checked archive connections

* [Reciprocal-base ticket deficit machine](https://github.com/eliottcassidy2000/math/commit/efd342d2b183072de4c7af6ebcb3917d82384daa) motivates keeping exact digit membership after changing real coordinates; here the two allowed shifts reduce to two literal residues.
* [Contracting safe Mahler codes and logarithmic rational memory](https://github.com/eliottcassidy2000/math/commit/49de77788cf3c8152627b53df41b59a14a3097cc) is the opposite regime. Here expanding heights consume exactly the extra backward CRT separation in the linear factor count.
* [Hex/Brouwer versus the signed Collatz game](https://github.com/eliottcassidy2000/math/commit/9721b219f700b086673b3d4f0a489572b5608452) separates an infinite play under continuing external choices from an infinite deterministic orbit. Equation (1) permits only one choice at an integer checkpoint.
