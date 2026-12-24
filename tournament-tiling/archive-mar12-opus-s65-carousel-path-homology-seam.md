# Carousel versus Paley: the surviving homology read is degree one, not four

[Opus March 12 S65](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1) asks for β₄ of the seven-vertex carousel in comparison with the archived β₄=6 for Paley. In ordinary regular path homology both have β₄=0. The real distinction is the **integral geometric winding cocycle** at degree one.

For interval steps 1,…,m on Z/n, n>2m, define L(x→x+s)=s. On a transitive 2-path with shortcut step s+t≤m the boundary pairs to zero. On a signed combination of 2-paths with a forbidden shortcut, every possible lift of that shortcut has the same integer s+t: the range is 2,…,2m<n, so there is no modular ambiguity. The forbidden coefficients cancel, so L still vanishes on the entire Ω₂ boundary. Thus L reads a cohomology class and evaluates to n on the unit-step cycle. In fact L/n on cycles is integral: each edge step is congruent to the difference of vertex labels and the signed boundary of a chain cycle is zero. This is a canonical winding read once the positive chart is chosen.

[Tang–Yau, Theorem 3.15](https://arxiv.org/html/2602.04140v2#Thmtheorem3.15) gives a strict chain retraction of the interval step complex onto the unit-step directed circuit, and a chain homotopy equivalence, over every field. Thus the marked winding cocycle identifies the unique degree-one class over Q, and every higher class vanishes. Independently, [the integral doubling-cycle calculation](archive-mar09-opus-s56-integral-doubling-norm.md) gives Paley(7) no positive degree group, even integrally: there the merge 4+4→1 wraps through 7 and blocks the same integer step 1,2,4 cocycle. Explicitly on the transitive two-step path 0→4→1, the proposed lifted step sum on the boundary is 4+4−1=7, not zero.

## Literal order-seven replay

The carousel step set is {1,2,3}, and A_d counts all allowed d-edge regular words; J_d denotes the forbidden face matrix; D_d is full. The exact ranks are:

| d | A_d | rank J_d | rank D_d |
|---:|---:|---:|---:|
| 1 | 21 | 0 | 6 |
| 2 | 63 | 21 | 35 |
| 3 | 189 | 105 | 133 |
| 4 | 567 | 399 | 455 |
| 5 | 1701 | 1365 | 1477 |
| 6 | 5103 | 4431 | 4655 |

So β₁,…,β₅ are 1,0,0,0,0 over Q directly. Compute each row by enumerating words with adjacent allowed steps, retaining all nonconsecutive revisits, and eliminating integer columns fraction-free. The claimed comparison of Paley and carousel *allowed four-step counts* cannot hold for this regular model: both have 7·3⁴=567. Different regular chain ranks are possible, but are read only after imposing forbidden-face cancellation.

Three archive roots: S54's raw regular/simple guard, S56's doubling norm, and S62d's distinction between lifted displacement and directed winding. The key local obstruction is the exact 4+4−1 seam, not the tournament's total number of walks.