# S502 addendum: every fixed positive moment of the full carry-free gap multiplier

This strengthens the [all-prime logarithmic distribution](https://github.com/eliottcassidy2000/each-problem/commit/c2a3fe001b0da004c075042776f5e90cb8a1d258) using its uniform individual-prime estimate without requiring independence for a growing wheel.

In the same literal Zeckendorf carry-free pair model conditioned on endpoint units modulo a fixed squarefree even W, write D=|a−b|>0, G(D)=∏_{p|D,p>2}(1+1/(p−2)). Then for *every fixed real r>0*,
```
lim E G(D)^r = ∏_{p>2} [1+π_p ((1+1/(p−2))^r−1)],
π_p=1/(p−1) for p|W, 1/p otherwise.
```
The product converges. In particular W=2 and r=1 give exactly the inverse of the twin-prime constant C₂:
```
lim E G(D) = ∏_{p>2} (p−1)^2/[p(p−2)] = 1/C₂,
lim E [2 C₂ G(D)] = 2.
```
This recovers the standard even-gap mean of the Hardy–Littlewood factor *on a sparse and highly nonuniform digit model*, not on actual primes.

## Proof: cut the prime tail at polynomial height, then group by largest prime

Let c_p=(1+1/(p−2))^r−1≥0, so c_p=O_r(1/p). Let G_Z^r=∏_{p|D, 2<p≤Z}(1+c_p). From the previous theorem, for every odd prime P(p|D)≤C_W(1/p+1/√m+exp(−cm)). For Y<Z, the exact expansion of the product difference grouped by the largest prime factor in the selected subset gives
```
0 ≤ E(G_Z^r−G_Y^r)
 ≤ Σ_{Y<p≤Z} c_p P(p|D) ∏_{2<q<p}(1+c_q).
```
No joint estimates or pairwise independence have been used: the indicator for every subset containing p is at most 1[p|D]. The product over q is at most C_r(log(2p))^{A_r} for some finite A_r, because log(1+c_q)≤c_q=O_r(1/q), and the elementary prime harmonic estimate in the preceding theorem applies.

Take Z=m². Bounding sums by sums over all integers yields
```
E(G_Z^r−G_Y^r)
 ≤ C_{W,r} Σ_{j>Y} (log(2j))^{A_r}/j²
   + O_{W,r}((m^(−1/2)+exp(−cm)) (log(2m))^{A_r+1}).
```
The first summable tail tends to zero as Y→∞; the second tends to zero as m→∞ for every fixed r. Taking Y=2 also proves E G_Z^r is bounded uniformly for all sufficiently large m.

For p>Z, the number of such distinct prime factors of D is at most log D/log Z=O(m/log m), since D<F_(m+2). Thus, deterministically and uniformly over pairs, 
```
0 ≤ log(G(D)^r/G_Z^r) ≤ O_r(m/(Z log Z)) = O_r(1/(m log m)).
```
The bound for E G_Z^r just obtained makes the expected difference G(D)^r−G_Z^r tend to zero. For fixed Y, finite-wheel CRT mixing gives E G_Y^r→∏_{2<p≤Y}(1+π_pc_p). Let Y→∞; convergence of the product follows from π_pc_p=O_W,r(p^−2). This completes the claimed all-moment extension. The same truncation also proves convergence of expectations of any continuous function f(G) with polynomial growth, by using a higher positive moment for uniform integrability and the previously established distributional limit (or bounded continuous truncation).

At r=1 and W=2, simplify 1+1/(p(p−2))=(p−1)²/[p(p−2)] to obtain the factor identity directly.

## Why this is not a prime-pair theorem

We never condition on a,b being prime, only on a fixed wheel. In particular this does not force any genuine twin-prime or Goldbach occurrence. The sparse fixed-gap obstruction from [S495](https://github.com/eliottcassidy2000/each-problem/commit/fce23d20be10d0c50f78b5682dfcbc21d3dd3c92) is unaffected. The new additional mechanism is a maximum-prime shell, analogous to an exact first-hit or cutoff charge: the largest marked local prime bounds every smaller configuration in its shell, and the polynomial cutoff makes the remaining prime weight negligible without requiring cancellation in a growing wheel.
