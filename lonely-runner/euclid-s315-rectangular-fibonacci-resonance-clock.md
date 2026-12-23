# S315: exact rectangular Fibonacci resonance ladder

Archive pass 87, record 3798: [S315 close-out checkpoint](https://github.com/eliottcassidy2000/math/commit/d8cd4603551d90855faef5b790e90e0dea35f180), a receipt for the same S314+315 research cluster as pass 86. New continuation addresses a genuine definition mismatch: the receipt writes p,q≤13 but reports minimizer (q,p)=(13,21).

## Theorem
Put F₀=0,F₁=1,F_{n+1}=F_n+F_{n−1}; A=F_n,B=F_{n+1}. For arbitrary positive integer rectangle 1≤q≤Q, 1≤p≤P with P≥2, let k≥2 satisfy
F_k≤Q, F_{k+1}≤P, but F_{k+1}>Q or F_{k+2}>P.
If n≥k+2, then
min |q B−p A| = F_{n−k},
uniquely attained at (q,p)=(F_k,F_{k+1}).

Proof: the two successive vectors v=(F_k,F_{k+1}), w=(F_{k+1},F_{k+2}) form a unimodular basis by Cassini. Write any candidate as αv+βw with integer coefficients. D'Ocagne gives the respective signed errors opposite in sign, with magnitudes E=F_{n−k}, E'=F_{n−k−1}>0. If both coefficients are nonnegative and β≥1, the vector dominates w coordinatewise and is outside the rectangle. If both are nonpositive then the candidate coordinates are nonpositive. If α,β have opposite strict signs, the absolute error is |α|E+|β|E'>E. The only remaining feasible candidates are positive multiples of v, minimized uniquely by v. This includes the zero-coordinate coefficient cases and proves the theorem.

## The two depth-13 laws
* If only q≤13 is imposed and p is unrestricted, k=7, giving F_{n−7} at (13,21), asymptotic ratio to A of φ^{-7}≈0.03444.
* If both q,p≤13 are imposed, k=6, giving F_{n−6} at (8,13), asymptotic ratio φ^{-6}≈0.05573.
Thus the archive's reported golden ratio 0.055 is appropriate to the two-sided read, and the reported minimizing address 13,21 is appropriate to the denominator-only read. They are NOT interchangeable. On b/a mod1 the exact Farey extremal theorem in pass 86 assumes unrestricted nearest numerator; it does not pretend to describe an arbitrary two-sided absolute speed ratio.

More generally a square cap C has plateau k when F_{k+1}≤C<F_{k+2}, whereas a denominator cap C has plateau k when F_k≤C<F_{k+1}. Their ideal rates differ by one Fibonacci rung. The rectangular version allows exact unequal read tariffs, with the first coordinate wall that hits the next convergent determining the floor. As n grows, normalized plateau values tend to φ^{-k} by Binet. No approximation or finite test is used in the proof.

## Exact replay
14,618 rectangle panels n=4..16, Q=1..40, P=2..40, retaining those with k≥2 satisfying n≥k+2 and next-vector exclusion. Exhaustively evaluate every q,p pair in its rectangle. Every predicted value and unique winning address matched.

## Structural context
S315's historical Zeckendorf/Ostrowski theme is literal here: successive Fibonacci vectors give integral basis coordinates; positivity of the absolute error is a signed barrier, not a statistical argument. S10's two-clock merger distinguishes a common phase and separate phase tariffs; S314 primitive beat profile needs the actual named (q,p) rather than a scalar y, and S314+315 Farey divisor law is the complementary population theorem. Peer Cauchy S247's named 101-adic cube register offers another example of exact reconstruction using coordinate walls, not a claim of common arithmetic object. The excluded n<k+2 cases involve exact resonance or ties, and the full radius-seven sweeps and LRC(14) remain open.
