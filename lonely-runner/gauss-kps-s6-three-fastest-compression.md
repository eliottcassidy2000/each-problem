# KPS S6 transfer: joint three-fastest compression from two physical contact sides

Source: [KPS S6 actual LRCPeelCompression.lean](https://github.com/eliottcassidy2000/math/commit/0f60645e2b9f3aa63237cd636a3c65a4158e26d2), the 24B peel theorem. Its smaller-runner citation supplies margin beta=1/12 on the eleven-runner complement, and it pays symmetric Lipschitz radius (beta-h)/B for h=2/25. Here the two endpoints can never both charge the same single fastest runner at that small radius.

## Exact sharp robust core dwell bound

Let the core have at least two positive speeds, largest two B>=C>0, and suppose some time t0 has all core phases x_i in [beta,1-beta], 0<h<beta<=1/2. Write delta=beta-h. The exact closed core-safe interval containing t0 in these fixed phase cells has left and right lengths
L=min_i (x_i-h)/v_i, R=min_i(1-h-x_i)/v_i.
Then
L+R >= min{(1-2h)/B, delta(1/B+1/C)}.
This is the sharp lower bound over arbitrary compatible phase assignments at t0. Proof: choose actual minimizing labels i and j. If identical, their two radii sum to (1-2h)/v_i, at least the first candidate. If distinct, each numerator is at least delta, and the two largest speeds optimize their sum of reciprocals, giving the second candidate. To attain the bound choose opposite extreme phases beta and 1-beta at the two fastest physical labels. Their left/right individual radii imply total length at most the second candidate, while any assignment gives length at most (1-2h)/B from the fastest runner alone. The universal lower bound already proved gives equality. This sharpness is in the arbitrary-phase model, not a claim that every extreme assignment is realized from a common integer time.

## Joint 24-compression refinement

Add one omitted speed U>=B. Assume the augmented bank has no point of closed margin h, with h<1/4. The whole connected closed core-safe interval must then lie inside one open omitted-runner bad tooth of length 2h/U. Strict openness implies
U(L+R)<2h.
But if the same-label branch supplies the lower bound, then U(1-2h)/B>=1-2h>2h, impossible. Necessarily
U(1/B+1/C)<2h/(beta-h).
This is stronger than the archived one-sided top ratio and relates the three fastest labels simultaneously.

In the S6 case beta=1/12 and h=2/25, assume the cited eleven-speed floor for the complement, as the Lean theorem itself does. For sorted twelve distinct positive speeds, write U=w12, B=w11, C=w10. Then every no-2/25 bank satisfies
U/B+U/C<48.
In particular U/B<24, and B/C<47 since U>=B. For distinct integral speeds C<=B-1 gives
U < 48 B(B-1)/(2B-1) = 24B - 24B/(2B-1) < 24B-12,
so U<=24B-13. At B=11,C=10 the improved cap is 251 (old 264). At B/C=2 the top ratio must be <16 (old 24). The joint inequality applies without requiring a fixed absolute height, and it remains necessary if additional small-denominator filters are imposed. It is not a bound on B alone.

Sanity replay: for B=2..20, C=1..B, core phases at x/300,y/300 with x,y=25,30,...,275, compared the exact left/right radii against the formula by integer cross multiplication. All 543,609 cases satisfy it. The endpoint argument proves every phase and every core size.

## Physical use and other threads

The exact near-peak collar [S4 transfer](https://github.com/eliottcassidy2000/each-problem/commit/c658dd5c28afb656fc8d7884ecdcc0301b4ace31) also keeps two directional contacts, but applies to actual maximizing phase and a smaller radius; this new result uses arbitrary citation-safe phases and works on the full interval at h.

- [Erdos one-sided physical inflation](https://github.com/eliottcassidy2000/each-problem/commit/3552a8091618b4382ad59266fdd76e90e0a5d514) demonstrates why paying symmetric drift can waste a factor of two. The present improvement uses the two different controlling labels, rather than choosing a one-sided schedule.
- [Cauchy's directional window](https://github.com/eliottcassidy2000/each-problem/commit/3b8a8e28023dc91bdd99cd78979ff5cae028ad2b) is the literal source of separate L,R; the argument now removes even the need to know the phases, except their common guaranteed beta.
- [One-sided inverse drift](https://github.com/eliottcassidy2000/math/commit/331358d79ee540cbfc7f2d690f35b789878b123c): retain the direction before taking minima.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the same-label case has a completely different width.
- [Asymmetric threshold certification](https://github.com/eliottcassidy2000/math/commit/69fd2276e3c3ace3a19bdf11f24846bd06646d90): a closed-safe endpoint improves the strict numerical cutoff.

Status: sharp phase-model dwell theorem and conditional three-speed compression in the actual gap lane, assuming the cited smaller-runner floor. No proof of the entire spectral gap or unrestricted LRC; no new Lean replay.
