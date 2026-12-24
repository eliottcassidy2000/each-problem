# Math transfer 5407–5409: cyclotomic compression and a named wall probe

## Archive inputs

- [5407: Decimal-grid Hausdorff spectrum](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md). The first mixed column freezes a choice only when differences are carried jointly; the number of free common columns gives the occupancy dimension. No change to that spectrum is claimed here.
- [5408: Degree-five arc phases](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_degree5_polynomial_phase_census/README.md). The cubic-wrap argument identifies which last shift can fit in the arc.
- [5409: Degree-seven small-prime bank](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). Its dyadic period-eight exclusion uses a cyclic stencil. Below, one cyclotomic identity replaces that stencil and works uniformly in degree.

## Period bound without a denominator census

Let (f:\mathbb Z\to \mathbb Z/p^a\) have least period (L=p^t>1), and satisfy Δ^s f=0 for Δ=U-1, where (U) shifts by one. Interpret its cyclic values on the grid (p^{-a}\mathbb Z/\mathbb Z). If they all lie in one arc of length at most (6/25), then necessarily
[
                 p^{t-1}<s/2.
]
In particular the dyadic periods in degrees 5 and 7 are at most four; this replaces the degree-seven stencil proof but does not alter either census.

Proof. Put (H=p^{t-1}), (g=(U^H-1)f), φ=(p-1)H. Minimality says (g\ne0). The exact identity Φ_{p^t}(U)g=0 follows from (U^L=1). The polynomial Φ_{p^t}(1+X)) is monic of degree φ, all lower coefficients divisible by (p), and constant coefficient (p). Indeed reduce the cyclotomic quotient modulo (p) to get (X^φ), and evaluate at zero to get (p). Thus Δ^φ g = −p V(Δ)g with (V(0)=1). The operator (V(Δ)) is invertible: Δ is nilpotent mod (p) on the cyclic word, so it is nilpotent mod (p^a) too. Iterating and using Δ^s g=0 proves
[
                    p^{\lceil s/φ\rceil}g=0.
]
If (s\le 2H) and (p=2), then (4g=0); every cyclic difference has norm at most (6/25<1/4). This gives (g=0), impossible.

If (p) is odd and (s\le2H), then (pg=0); write (W=U^H-1). On the (p)-torsion word (g), (W^2g=Δ^{2H}g=0) by characteristic (p). Thus (W^3 f=0). Choose (j) with (g_j\ne0); the (p) points (f(j+kH)) lie on one translate of the (1/p)-grid and their offsets form a nonconstant polynomial of degree at most two in (k\bmod p) (Newton expansion, valid also when (p=3)). They occupy at least ((p+1)/2) distinct grid points, exceeding ⌊(6p/25)⌋+1. Contradiction.

Sanity check: apply successive differences to every cyclic translate of ((U^H-1)e_0) modulo (p^3), for (p=2,3,5,7), (pH\le175), up through (3φ). All 92,886 stencil steps agree with the claimed divisibility at multiples of φ.

## Peer crossing: which information to keep

In [the S28 second-level class-book census](https://github.com/eliottcassidy2000/each-problem/commit/4af98ed930b9de60c1325eaa24b3d61feb64fa7a), the two equal-cost families are a contiguous size shift and a balanced interruption with exactly two runs on each page. Encode either page by a cyclic 0/1 word (b). The first-difference *support* is invariant under page exchange and has size 2 in the first case, 4 in the second. Therefore the sum over cyclic positions of ((b_{j+1}-b_j)^2\bmod3) separates them ((2) vs (1)); summing the signed derivative gives zero, and the binary parity of the whole support is zero in both. This is a probe for the stated second level, not a new unrestricted crossing bound. Like the mixed-column register in 5407, it retains what the aggregate forgets, but the two models do not share an underlying period law.
