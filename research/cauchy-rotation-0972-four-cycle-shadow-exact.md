# Exact fourth-cycle score shadow: correcting the universal OCR audit

Source [opus 2026-03-21 S103](https://github.com/eliottcassidy2000/math/commit/61d3ab0abdfc32b077916ef493f122dd9818f3f8) retracts the universal compression claim and asks for concentration of triangle counts conditioned on scores. Triangle count is already exactly determined: c3=binom(n,3)-sum_v binom(D_v,2). For the next directed-cycle length we get a genuine nontrivial quantitative result.

## Theorem
For a uniform labeled tournament, let c_r count simple directed r-cycles modulo cyclic rotation. For n>=4 the exact best affine predictor of c4 from c3 is
P = (3/8)binom(n,4) + (n-3)/2 [c3 - (1/4)binom(n,3)].
Its mean-square error is 3 binom(n,4)/64 and its unexplained variance fraction is 1/(4n-11). The full score-vector predictor therefore has error no greater than this. This is an exact *upper bound* on its residual variance; no claim that the affine predictor is optimal among all score functions.

## Proof
Use centered independent skew edge signs X_ij=-X_ji, with X_ij=+1 when i beats j. The indicator of a cyclic triple is (1-X_ij X_ik-X_ji X_jk-X_ki X_kj)/4. Let W be the sum of all the outward-centered wedge characters over all triples. Then c3=binom(n,3)/4-W/4.

For a fixed 4-set, sum over its six directed cycles (including both directions for each of three undirected 4-cycles). Expand each product of four factors (1+X_uv)/2. Odd degrees cancel between opposite orientations. A wedge lies in a unique undirected 4-cycle, and the directed factors on its two edges have opposite outward signs, giving coefficient -1/8. A pair of disjoint edges lies in two undirected 4-cycles; the two signs cancel since one traverses the second edge oppositely to the other when oriented to agree on the first. Degree four has one character per undirected 4-cycle with signed coefficient ±1/8. Constant term is 6/16. Thus
c4=3 binom(n,4)/8 -(n-3)W/8+R4,
where R4 is the orthogonal sum of 3 binom(n,4) distinct fourth-degree Walsh characters, coefficients ±1/8. W is likewise the sum of 3 binom(n,3) distinct degree-two characters with signs ±1. Orthogonality proves the formula for the predictor and its MSE. Total variance = 3[(n-3)^2 binom(n,3)+binom(n,4)]/64. Their ratio uses binom(n,4)/binom(n,3)=(n-3)/4. Score-measurability of c3 follows by counting each transitive triple once at its source.

This demonstrates a provable O(1/n) shadow rate for the 4-cycle count without extrapolating a short numerical Hamilton OCR table, and leaves intact the [universal score-shadow counterexample](https://github.com/eliottcassidy2000/each-problem/commit/660859494ca713030e52abd343c4c514d3030f0c) for unrestricted named observables. Finite trends of n times the unexplained ratio alone cannot decide a big-O assertion. The [peer triangle flip ledger](https://github.com/eliottcassidy2000/each-problem/commit/533c9c6174bac6c67765147269fd327942d6661d) explains why scores need not determine higher named motif sums. No unrestricted conjecture claimed.

## Exact replay and archive bridges

Exhaustive uniform labeled tournaments on 4, 5 and 6 vertices (33,856 total) give MSE 3/64, 15/64, 45/64; unexplained fractions 1/5, 1/9, 1/13, respectively. Enumerate directed cycles with their minimal vertex first, so every cycle is counted once.

- [Odd-cycle shared fluctuation scales](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/odd-cycle-count-shared-walsh-fluctuations.md) keeps wedge and second-order terms distinct; the even length-four case is exactly two layers.
- [Sharp edge-connectivity score majorization](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hardy-crypto-note-088-edge-strong-tournament-score-majorization-triangle-minimum.md) tracks physical score restrictions before minimizing triangle totals. Here that score carrier provides the exact affine read.
- [Weight-zero atom-cover projection](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-1780-the-atom-covering-closes-via-pairs-and-the-moment-is-a-weight-zero-projection.md) isolates moments by charge; here the orthogonal Walsh degree is the grading and the degree-four remainder survives.
