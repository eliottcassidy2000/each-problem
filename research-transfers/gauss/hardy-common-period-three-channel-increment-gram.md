# Three-channel common-period increment Gram has no common soft direction

Let \(\psi(t)=\{t\}-1/2\), away from integer endpoints, and for the real odd primitive characters \(\chi_q\), \(q=3,4\), set \(f_q(t)=\sum_{1\le j\le t}\chi_q(j)-\mu_q\), centered on period q. These are even as functions of t modulo q (the indicator of the middle third or middle half, minus its mean). Define fixed-cutoff banks
\[
D_U(X)=\sum_{n\le U}\psi(X/n),\qquad
A_{q,U}(X)=\sum_{n\le U}\{f_q(X/n)-\chi_q(n)\psi(X/n)\}.
\]
Changing the indicated minus sign to plus does not change the conclusion. Normalize integration over the full common period L=lcm(12,\{12n:n\le U\}). Write Δ_H for the shift increment.

**Theorem.** There is an absolute c>0 such that for all real a,b,c' and 144≤H≤U,
\[
\mathbb E_L |\Delta_H(aD_U+bA_{3,U}+c'A_{4,U})|^2\ge c H(a^2+b^2+(c')^2).
\]
For the unshifted combination the same lower estimate holds with U instead of H for U≥144. This is a fixed-cutoff mean-square obstruction to cancelling all three boundary channels with scalar coefficients, not a pointwise discrepancy result.

**Proof.** The Fourier coefficient of f_q at harmonic h≠0 is a real nonzero constant times χ_q(h)/h (with the negative harmonic using the same even coefficient); the coefficient of ψ at positive harmonic h is purely imaginary, a constant divided by h. The two parity components remain orthogonal under the common shift, since each is multiplied by precisely the same frequency factor. For any positive v coprime to 6, examine the three positive frequencies 1/v, 1/(3v), 1/(4v).

* At 1/v neither character step bank contributes: qn/v an integer forces v|n, hence the harmonic is a multiple of q. The unweighted sawtooth coefficient is a fixed imaginary constant times H_R=Σ_{d≤R}1/d with R=floor(U/v), and the two weighted ones are that constant times χ_q(v) B_q(R), where B_q(R)=Σ_{d≤R}χ_q(d)/d.
* At 1/(3v) only the q=3 step bank contributes to the real coefficient. A q=4 row would need 3v|n and its harmonic would be divisible by 4. The actual q=3 coefficient is a fixed nonzero real constant times B_3(R).
* At 1/(4v) the reverse statement holds, since the q=3 harmonic would be divisible by 3. Its coefficient is proportional to B_4(R).

The partial harmonic sums satisfy 1/2≤B_3(R)≤1 and 2/3≤B_4(R)≤1, by grouping the positive term followed by its smaller negative term. Thus the triangular three-by-three read on (a,b,c') has a uniformly bounded inverse: recover b and c' from the step coefficients, then a from the first frequency using H_R≥1 and |B_q|≤1. The three families of frequencies are mutually distinct across all v coprime to 6, by their exact 2- and 3-denominator valuations. In the increment use only 2H/3≤v≤3H/4: H/v is in [4/3,3/2], H/(3v) in [4/9,1/2], H/(4v) in [1/3,3/8]. All three shift multipliers have modulus bounded below by an absolute positive constant. There are Ω(H) such v coprime to 6, since this interval has length H/12 and each six consecutive integers contributes two. Parseval establishes the bound. For the unshifted statement use U/2<v≤U with no shift factor.

**Interpretation.** Euler and Weil's signed harmonic cancellation yields a sharp improvement in upper bounds for the individual χ3/χ4 boundary bank increments (O(H log(2U/H)) in mean square). The lower bound here survives the complete two-term boundary, not just its unweighted step portion. It does not assert that all fixed phases are large; it prevents a scalar cancellation of the full three-dimensional register on average. The ordinary divisor bank can still carry extra logs. For the natural Hardy-width H≈C√U this gives a nonzero root-mean-square scale √H; this is well below the required height estimate O(U^(1/2+ε)), so there is no Hardy counterexample. Full-period lower bounds do not automatically localize to the physical dyadic interval.

Connections: the archive's [difference autocorrelation](https://github.com/eliottcassidy2000/math/commit/a86b99f92383631a68ba378c4b4142ffcd143180) keeps the actual spectral mode; [reciprocal averaging](https://github.com/eliottcassidy2000/math/commit/124c35c216dad18a93bacb01a9613e06c4854fc4) retains the positive spread penalty; [fourteen-sheet parity](https://github.com/eliottcassidy2000/math/commit/92c7027009bb3067ee7d0251d1918c37366c9413) separates the two shores before summing. The peer [two-parameter maximum](https://github.com/eliottcassidy2000/each-problem/commit/9788e97225be41d8b2a011e89b259ca41718959e) is a useful complementary upper bound rather than a replacement for mode isolation.
