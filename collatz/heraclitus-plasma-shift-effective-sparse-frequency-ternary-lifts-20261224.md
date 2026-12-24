# Plasma shifts: an effective all-but-sparse frequency digit theorem

Source read: pinned [shifts_and_residues.tex L1–520](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/shifts_and_residues.tex#L1), including the actual occupied-cell/Subspace-Theorem proof, mixed differences and conditional coalescence, and beginnings of real interval restart/rounding. The source needs a uniform occupied-cell statement over *every* low frequency; its threshold is ineffective. Here is a separate effective result on the frequency counting measure. In particular, the low-frequency sieve can be split into a large directly controlled part and a sparse residual frequency set. The latter is not yet controlled in Fourier energy.

Let n be even, R a positive integer, q_i = centered(4^i 3^(-i) r mod 2^n)/2^n, c_i=4q_i-3q_(i+1), 0<|r|≤R, and j the first nonzero c_i. Choose L≥1 with 4L≤n and
```
4^L (4/3)^(L-1) R / 2^n < 1/2.
```
Then, for any 0<α<2/3, let ρ(α)=exp(-D(α || 2/3))<1, where D is binary relative entropy in natural logs. The number of r for which either j≥L or at most αL of c_j,...,c_(j+L-1) are nonzero is bounded by
```
2R/3^L + (3R+L·3^L) ρ(α)^L.
```
For α=1/4, ρ=4·6^(1/4)/9<0.696. The exact source low-frequency range is R=floor(2^((1−γ)n−n^0.8)), γ=log_2(4/3)/2, so with n^0.7≤L≤n^0.8/10 the conditions hold effectively for sufficiently large n. The fraction exceptional is exp(−Ω(L)), with no appeal to the Subspace Theorem.

## Proof: three named lifts, one possible zero

If the first j digits are zero, q_j=(4/3)^j r/2^n, so 3^j divides r (its actual denominator is a power of two). All j≥L contribute at most 2 floor(R/3^L) nonzero integers.

For j<L write r=3^j w, D=2^(n−2j), q_j=w/D. For i=0,...,L let
```
C_i = 4^i q_j - 3^i q_(j+i).
```
The defining digit recurrence gives C_i integral and C_i=4C_(i−1)+3^(i−1)c_(j+i−1). The binary denominators give C_i≡4^i w D^(−1) mod 3^i. Moreover the centered representative condition gives -3^i/2 ≤ q-complement C_i−4^i q_j ≤3^i/2 with the appropriate half-open endpoint. Since |4^i q_j|<1/2 and 3^i is odd, the unique integral representative is exactly the centered residue
```
C_i = center_{3^i}(4^i z),  z=w D^(−1) mod 3^L.
```
This chart is independent of the tiny real drift once the inequality holds. Expose the digits of a uniform residue z modulo 3^L from low to high. Conditional on its first i−1 trits, C_i has three distinct lifts of 4C_(i−1) mod 3^(i−1); their c-values are consecutive integers, one or none zero. In particular, for 0<t<1 and N the count of nonzero c,
```
E[t^N] ≤ ((1+2t)/3)^L.
```
This follows by conditional expectation one trit at a time, and holds regardless of the earlier c-path. Markov and t=α/[2(1−α)] give P(N≤αL)≤ρ^L. For each j<L, at most 3^L ρ^L residues of w modulo 3^L are bad; each has at most 2R/3^(j+L)+1 representatives in |w|≤R/3^j. Sum the geometric series and add the j≥L bank. Overcounting j values with no actual first nonzero digit is harmless. QED.

## Consequence for the source's cell partition

Use the source's deletion of the first ceil(L/10000) positions and fixed P≥10^5 cells, width ceil(L/P). If the remaining occupied cell count is ≤P/8, total active digits ≤ceil(L/10000)+(P/8)ceil(L/P)≤L/4 for L≥2P (or any larger effective threshold). Thus outside the exponentially small frequency set, at least P/8 cells are active; the original source obtains P/12000 for *all* frequencies, but ineffectively. The stronger typical bound is applicable to the common random translation family; the leftover Fourier mass would also be exponentially small under a suitable frequency-flatness bound, e.g. |Ghat(r)|²≤poly(n)/R there. **Counting sparsity alone does not give this bound.** A bounded function may have all its energy at one nonzero frequency. The full Collatz source claim therefore still needs its uniform argument or a new weighted exceptional-set estimate. No descent claim.

## Exact audit

For n=48, each nonzero r in [−500,500], L=1,...,7, j=v3(r), computed actual modular representatives q and compared all 28,000 digits with centered C recurrence. For each L=1,...,9, enumerated the entire ternary residue bank and checked all 9,841 parent states have three distinct next digits in [−3,3]. Histograms for L=1,2,3,4: (1,2), (1,4,4), (1,4,14,8), (1,4,22,36,18). They show stochastic domination, not iid exactness.

Reproducible pseudocode: for L=1..9, for z=0..3^L−1, set C=0, for i=1..L set E=center(4^i*z mod 3^i); digit=(E−4*C)/3^(i−1); C=E. Count nonzero digits, check three children for each prefix. For literal q audit use modulus 2^48, initially q-numerator=center(r*4^j*inverse_mod(3^j,2^48)); iterate center(4*q*inverse_mod(3,2^48)); divide 4*q−3*q_next by 2^48.

## Cross-sessions and peer handoff

- [Fermat's nonlinear Rule90 carrying invariant](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/fermat-carry-invariants.md) retains named separated blocks instead of raw parity; here retaining the prefix residue gives a literal ternary branch rather than a heuristic independence assumption.
- [Weil's decimal binary quotient first-tap root density](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/weil-binary-decimal-perfect-power-root-first-tap-density.md) similarly uses first nonzero digit to force divisibility and a separate root-axis density. Here the first zero run forces 3^j | r.
- [Hardy's abundant-digit two-radix triangle](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/research/hardy-littlewood-power-triangle-any-abundant-digit-histogram.md) separates sparse exceptional denominators from weighted arithmetic deletion. This is exactly the distinction the remaining Collatz Fourier energy needs.
- [Lagrange's inverse-duration arbitrary-pattern decoder](https://github.com/eliottcassidy2000/math/blob/f96096669647a342deeeb0322d06fe82c61c519b/research/lagrange-plasma-inverse-duration-arbitrary-pattern-decoder.md) retains the continuing ternary branch; here the observer reads the 3-adic residue tree instead of enumerating independent unmarked c digits. Ask whether joint-count Fourier coefficients admit a direct rare-frequency energy estimate using the marked conditional carry.
