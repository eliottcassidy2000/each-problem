# April 4 S6: n−2 negative Hessian conjecture fails at nine

Source [Opus S6](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56) extrapolates from n=5,6,7 that the transitive-point fixed-spine Hamilton polynomial Hessian has exactly n−2 negative eigenvalues with a prescribed reflection split. Use the exact [disjoint coefficient formulas](https://github.com/eliottcassidy2000/proven-conjectures/commit/8ccc9817bfef93604e097f34319273c6662480d0) and shared-end formulas of [THM290](https://github.com/eliottcassidy2000/proven-conjectures/commit/aca1fc4da60c98ace38af815ba95f67c4b3911d3), not floating eigenvalues.

Let free upper pairs (a,b), b−a>=2 be in lex order. Q_ee=0 by multilinearity; Q_ef=H(e,f)−H(e)−H(f)+1. Reflection R sends (a,b)↦(n−1−b,n−1−a), and Q commutes with R. For each orbit i<j use e_i+e_j in the symmetric block and e_i−e_j in the antisymmetric block, fixed tiles e_i in the symmetric block. The bases are mutually orthogonal under Q and together invertible, so Sylvester's inertia law applies to the two Gram matrices.

## Exact order-nine counterexample

At n=9 the blocks have sizes16 and12. Exact fraction-free LDL elimination on their integer Gram matrices has no pivot swaps or zero pivots. The signs of the successive pivot ratios are

    symmetric:     +++--++-++++-+++
    antisymmetric: -++---++++++

Hence symmetric inertia (12+,4−,0), antisymmetric (8+,4−,0), full inertia (20+,8−,0), contrary to n−2=7. Independent direct subset-DP construction of all 378 pair coefficients (without the closed formulas) and exact elimination reproduced the signs. The two terminal determinants are respectively +276818438037752700317229645824 and +41831653388367928754176, ruling out rounding ambiguity.

Replay algorithm: with previous pivot d=1, at each active leading diagonal p update every trailing entry q_ij to (p q_ij−q_ik q_kj)/d, then replace d=p. For nonzero pivots the sign of p/d_old is the real congruence-pivot sign. All divisions are exact. If all remaining diagonal entries are zero but an offdiagonal is nonzero, apply congruence e_i↦e_i+e_j to obtain a nonzero diagonal; if the remaining matrix is identically zero, its dimension is the nullity. This handles the small singular orders; no such operation is needed at nine.

## Exact finite census, without extrapolation

Formula-based integer eliminations through n=20:
| n | symmetric (+,−,0) | antisymmetric (+,−,0) | total negative | log-H total negative |
|---:|---|---|---:|---:|
| 3 | 0,0,1 | 0,0,0 | 0 | 1 |
| 4 | 1,1,0 | 0,0,1 | 1 | 1 |
| 5 | 2,2,0 | 0,1,1 | 3 | 3 |
| 6 | 4,2,0 | 2,2,0 | 4 | 5 |
| 7 | 7,2,0 | 3,3,0 | 5 | 6 |
| 8 | 9,3,0 | 6,3,0 | 6 | 7 |
| 9 | 12,4,0 | 8,4,0 | 8 | 8 |
| 10 | 15,5,0 | 12,4,0 | 9 | 9 |
| 11 | 20,5,0 | 15,5,0 | 10 | 10 |
| 12 | 24,6,0 | 20,5,0 | 11 | 11 |
| 13 | 30,6,0 | 24,6,0 | 12 | 12 |
| 14 | 35,7,0 | 30,6,0 | 13 | 13 |
| 15 | 42,7,0 | 35,7,0 | 14 | 14 |
| 16 | 48,8,0 | 42,7,0 | 15 | 15 |
| 17 | 56,8,0 | 48,8,0 | 16 | 16 |
| 18 | 63,9,0 | 56,8,0 | 17 | 17 |
| 19 | 72,9,0 | 63,9,0 | 18 | 18 |
| 20 | 80,10,0 | 72,9,0 | 19 | 19 |

The first contradiction to the total claim for n>=5 is n=9. Through n9..20 the new observed law is n−1 negatives and no zero eigenvalues. This is only a checked finite range, not an all-order theorem. At n5 the total is3 but the reflection split is two symmetric and one antisymmetric negative, not the extrapolated opposite.

The log-H Hessian at origin is Q−gg^T, with g_e=2^(skip(e)−1), because H(0)=1. The rank-one update is entirely in the symmetric sector; by inertia interlacing it can add at most one negative direction. The finite log-H column shows this happens at n6,7,8, but not at n9..20. Neither matrix's inertia can be inferred from negativity of individual anchored log-couplings.

Three archive lenses: [exact independence locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [two-staircase boundary cap](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d32900d1806a44633d636440ab95e21f962c960), [Gram rank fence](https://github.com/eliottcassidy2000/each-problem/commit/2f886e30d13a93127ba4a1e65c36b630378d9c85). The original recursive exchange has n−2 sites, but that count is an analogy, not an inertia formula. The exact asymptotic inertia is a distinct open question.
