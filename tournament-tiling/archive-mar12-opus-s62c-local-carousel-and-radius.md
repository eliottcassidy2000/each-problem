# Maximizing one Fourier radius and maximizing Hamilton paths are different local tests

[Opus March 12 S62c](https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c) observes that the carousel is a strict one-toggle H maximum at 13, while Fourier-radius loss occurs even at smaller orders. The exact scan includes composites: at 9 it has three improving toggles, but at 15,17,19 every one-toggle move is strictly worse. These are moves in the named circulant step cube, not changes to a single arc of the whole tournament.

For odd n=2m+1, take S={1,…,m}; toggle j by replacing j with n−j. The best change at each order and one maximizing toggle are:

| n | H(S) | best ΔH | maximizing toggle |
|---:|---:|---:|---:|
| 7 | 175 | 14 | 3 |
| 9 | 3267 | 90 | 1 |
| 11 | 93027 | 2068 | 2 |
| 13 | 3711175 | -3692 | 6 |
| 15 | 198464295 | -735810 | 7 |
| 17 | 13689269499 | -61430554 | 8 |
| 19 | 1184212824763 | -5603403544 | 9 |

For 19 the full change vector in step order is (-16003312134, -19576811462, -19736510870, -18456956174, -20689486118, -17289290844, -16939635174, -13404805520, -5603403544). The best step is the boundary step m in all four tested strict cases (13,15,17,19). This is not a proof of a universal local bound or of the global circulant maximizer past the verified orders.

## Exact spectral loss formula, all odd n

At the named frequency 1 the real part is always −1/2. Put B=Σ_{j=1}^m sin(2πj/n)>0. A toggle at j with b_j=sin(2πj/n)>0 changes the imaginary part from B to B−2b_j, so the squared-radius drop is

    |λ_1(S)|²−|λ_1(S toggled j)|²=4 b_j (B−b_j).

This is strictly positive for m≥2, even when the H change is positive. More generally any nonempty proper set of toggles strictly decreases that named radius since its sine sum lies strictly between 0 and B. Maximization of that one radius therefore characterizes exactly the carousel and its converse in this chart, without claiming that all frequency radii move the same way. The local H ascent at 7,9,11 disproves the implication from this exact spectral monotonicity to H monotonicity.

Replay H by the subset/end extension DP used in S55; use exact-safe-integer checks on all intermediate entries at 17 and 19. No randomness or cosine error tolerance enters the finite H claims. Three archive roots: S59c's exact Dirichlet spectral angles, S58's higher-cycle crossover, and the named versus aggregate distinction in S62's local Hessian.