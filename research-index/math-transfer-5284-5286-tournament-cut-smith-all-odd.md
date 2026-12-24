# Math transfer 5284–5286: the two-shore cut Gram at every odd prime

## Landing records

- [5284 / S234](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S234.md): semicomplete digraphs lift the tournament omissions at 7 and 21, with three and 32 strong cores respectively.
- [5285 / S235](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S235.md): deleting one reciprocal or missing pair is a different statistic; the oriented 7/21 census and all-order oriented spectrum do not classify tournaments.
- [5286 / S236](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S236.md): sharp 292/193 expansion in the fifteen-matrix orbit analysis, scoped to its actual carrier and alphabet.

The common methodological point is that enlarging or eliminating a physical coordinate can change an apparent obstruction. The new calculation uses a marked site when the mean-zero split itself is singular. Compare [Catalan ballot inversion](https://app.slack.com/archives/C0CR5PHT4LR/p1798070687023379): invertibility is only the first-level question; integral recovery has a separate quantitative cost. The present cost is a local Smith exponent, not a worst-case norm.

## The remaining odd-prime case

Take the full Gram of the cuts of K_w on shores a,w−a with 2≤a≤w−2. Put z=w−2a, A=a(w−a), M=binom(w,2). Let p be odd and divide w. Put d=min(v_p(a),v_p(w−a)). If z≠0 write b=v_p(z). The finite Smith exponents consist of w−2 copies of 2b, the pair
  3d, 2(b+v_p(A))−3d,
and unit exponents (zeros) to make M in all. If z=0, only the exponent 3d and unit exponents remain, with M−w+1 finite exponents. Together with the [good-prime case](https://github.com/eliottcassidy2000/each-problem/commit/d1b443b677b4804b8c100ccb7dfef53006517688) and the [p | w−2 case](https://github.com/eliottcassidy2000/each-problem/commit/3d5349b0d7dd6c1fbcbcd40a37a60db2144cb388), this settles every odd prime in the non-star two-shore problem. No claim at 2 or for higher orders.

## Proof

The first note's rectangle argument gives the full kernel of incidence I in the physical cut lattice over Z_p. Its image is y₀+zH in the sense of module generation, i.e. Z_p y₀+zH, where H is the zero-sum vertex module and y₀=a·1+z·1_S for any size-a shore S. Here IIᵗ=(w−2)Id+J is invertible over Z_p, since its determinant is (w−2)^(w−1)·2(w−1). Thus the incidence image carries the metric (IIᵗ)^(-1), and the kernel contributes only units.

Mark vertex w. The vertex submodule of vectors with last coordinate zero and sum zero on the first w−1 coordinates is unimodular and orthogonal for both metrics to the two-dimensional submodule spanned by 1 and e_w. The cut image restricts on that first piece to its z-multiple, giving w−2 exponents 2b or no finite exponents if balanced. This follows by projecting y₀ onto it and observing that the projection is divisible by z; the projection of H onto it is surjective.

On the two-dimensional piece, use coordinates (sum of entries, last entry) for the incidence image. The Gram of dual coordinate functionals equals K=[[2w(w−1),2(w−1)],[2(w−1),w−1]], with unit determinant. The cut image on this piece has columns (0,z), (2A,a), by choosing the starting shore to avoid vertex w and using z(e_w−e_1). Omit the first column if balanced. Compute the metric via K^(-1). Ignoring a common unit, the three entries have valuations
  2v_p(z)+v_p(w), 2v_p(z)+v_p(a),
  2v_p(a)+v_p(2(w−a)^2−4(w−a)+w).
The determinant valuation for z≠0 is 2(v_p(z)+v_p(A)).

To check the least entry, put c=v_p(w), e=v_p(a), so d=min(c,e). If e<c, both z and w−a have depth e, and the last parenthesis has depth e. If e>c, z has depth c and the first entry has depth 3c, with the others at least that high. If e=c and v_p(z)=c, the first entry again gives 3c. If e=c and v_p(z)>c, substitute w−a=(w+z)/2; the last parenthesis is congruent to −w modulo p^(c+1), so the bottom entry has depth 3c. This last argument includes z=0. Consequently the least finite exponent is always 3d in the marked pair, and the determinant supplies its partner when present. Redundant cut rows contribute actual zero Smith factors only.

## Arithmetic controls

Checked the exact reduced 2×2 matrices, not full physical Grams, in 9,320 width/margin/prime cases with width≤210 and p in {3,5,7,11,13}. For p=3 at w=12, a=3, the marked pair has (3,5) and the ten bulk exponents are 2; for a=6, only one nonunit exponent 3 survives. At w=27, a=9, the marked pair is (6,6) and the bulk has exponent 4.
