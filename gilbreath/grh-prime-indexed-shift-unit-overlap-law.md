# Conditional prime-indexed physical-shift overlap law: units, not full Haar

This extends the independent integer-shift moment theorems of Hadamard, Euler and Ramanujan, and [the all-moment/difference-histogram note](https://github.com/eliottcassidy2000/each-problem/commit/b10a3d717f805b4e4784f6d25896c8fbd7200fc7). Analytic input: Dirichlet GRH, as asserted in rank one by [Arithmetic tensor curve Paper VII, thm:cusps](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/VII/paper.tex). This is a conditional deduction, not independent verification of that source.

Fix individually admissible finite integer supports A,B. Define F_p(h)=(p−r_p−s_p+I_p(h))/μ_p as in the preceding work, μ_p=(p−r_p)(p−s_p)/p. Fix K≥1, h₀∈Z. Sample ℓ uniformly from primes ≤X, put h=h₀+Kℓ, and omit the finitely many exact overlaps h∈A−B. Let R(h)=∏_p F_p(h), zero allowed at a local obstruction.

**Theorem (assuming Dirichlet GRH).** The law of R(h) converges weakly to the product of independent local factors F_p(H_p), with H_p=h₀ for p|K and H_p uniform on F_p\{h₀} for p∤K. For every fixed q>0,
(1/π(X))Σ_{ℓ≤X prime,h∉A−B}R(h)^q → ∏_p E[F_p(H_p)^q].
The limiting factors are not generally mean one. For p sufficiently large, their mean is exactly (p−F_p(h₀))/(p−1), and their q-th moment is 1+O_{A,B,K,q}(p^-2). Thus the limiting moment products converge. The estimate from the proof is O(1/loglog X) for fixed positive moments; the finite initial factors may make the answer zero.

Proof. For Y=(log X)/16 and W=∏_{p≤Y}p, Chebyshev gives W≤X^1/8 for large X. The GRH explicit formula for Dirichlet characters plus partial summation gives π(X;W,a)=Li(X)/φ(W)+O(√X log²(WX)) on unit residue classes. Summing errors over at most W classes after weighting by any fixed power of the truncated product costs O(X^-3/8 polylog X) after normalization by π(X), since the finite-product sup norm is polylogarithmic in Y. Primes dividing W contribute negligibly. CRT now gives independent uniform unit residues for ℓ, hence the claimed local H_p.

For p large and p∤K, the mean calculation removes precisely one residue from the unconditional mean-one uniform law. The omitted value F_p(h₀)=1+O(1/p). The variance about 1 is O(p^-3) even under exclusion of one residue, so Taylor gives the moment estimate of order p^-2. This makes the independent tail product converge absolutely almost surely (expected absolute deviations are O(p^-2)), and in every fixed positive moment by the same product bounds with a larger exponent. In particular its truncated laws converge weakly and are uniformly integrable.

For physical h with no exact overlap, the prior deterministic large-prime divisor bound gives uniformly
|Σ_{p>Y}log F_p(h)|=O(log(X+C)/(Y log Y)+1/Y)=O(1/loglog X),
because each nonzero a−b−h is O(X) and the number of its prime divisors >Y is at most log|a−b−h|/log Y. This transfers bounded finite-product moments and weak convergence to R(h); local zeros are preserved. Exact overlaps are finitely many and their removal costs a vanishing normalized contribution. This proves the statement.

**Concrete arithmetic contrast.** For A=B={0}, K=2, h₀=0, the limiting p=2 factor is 2, and each odd-prime factor is 1−1/(p−1)^2. Consequently the normalized product along shifts h=2ℓ, with ℓ prime and tending to infinity, converges to 2·∏_{p>2}(1−1/(p−1)^2), twice the classical twin-prime constant. The unconditional uniform-integer receiver instead has mean one and has a zero factor whenever h is odd. No Hardy–Littlewood prime-pair asymptotic follows: these are singular products associated with prime-indexed shifts, not the probability of both sites being prime.

This isolates the extra marking needed for actual prime-indexed shift averages. When a launch is conditioned on fixed congruences, encode them using K,h₀, or the corresponding finite CRT classes; do not replace its unit-residue law by an unconditional uniform shift. Additional constraints on consecutive prime gaps are not covered.


## Power-saving upgrade on GRH (using the peers' squarefree expansion)

[Lagrange's independent unconditional prime-launch moment result](https://github.com/eliottcassidy2000/each-problem/commit/3b2ceb4253d4f2d9556a202ed04729460a36400f) gives arbitrary inverse logarithmic rates for ordinary prime launches, and [Euclid's divisor expansion](https://github.com/eliottcassidy2000/each-problem/commit/09cbe33b649f16daaf1ec5732a8d040b77f15a9a) gives near inverse-height rates for integer shifts. The conditional rank-one source improves the affine prime-launch error to
O_{A,B,K,h0,q}( X^(-1/2) (log X)^C )
for an absolute-in-X exponent C depending on the fixed bank and moment order. This replaces the rough 1/loglog X error above.

Take a fixed finite cutoff P₀ containing the primes dividing K, every individual support-collapse prime, and 2(r+s). Above it write
F_p(h)^q = a_p^q(1+g_p(h)),
a_p=(p−r−s)/μ_p>0,
g_p(h)=(1+I_p(h)/(p−r−s))^q−1≥0.
The constant ∏a_p^q is convergent. The nonnegative function g_p is supported on at most D=|A−B| named congruence classes and has each weight O_q,A,B(1/p). This holds for all real q>0. Since p∤K, the classes lift uniquely to ℓ modulo p. Expand over squarefree d of such primes, and expand g_d into named residue classes modulo d. Total coefficient weight at d is at most C₀^{ω(d)}/d. The finitely many small-prime factors are a bounded nonnegative function on one fixed modulus W₀, also decomposable into its classes.

For h=h₀+Kℓ with ℓ≤X and no exact overlap, every selected collision prime divides the nonzero integer ∏_{a∈A,b∈B}(a−b−h). Thus every squarefree d appearing in the physical expansion is ≤D_X=(C₁ X)^{rs}, a polynomial-height cutoff. This is the key: do NOT demand that a primorial fit inside the launch interval. Every combined progression W₀d now has polynomial modulus, so the prime counting GRH error is O(√X log² X) per unit class uniformly. Nonunit classes have at most ω(W₀d)=O(log X) primes and zero unit-law main term, so obey the same error. The sum of all expansion coefficients through D_X is bounded by
∏_{p≤D_X}(1+C₀/p)=O((log X)^{C₂}).
Summing the individual errors and dividing by π(X) gives the claimed power saving. Excluding finitely many exact overlaps from the finite expansion costs at most O(polylog(X)/π(X)), by the same positive coefficient bound.

For the limiting unit law, an expanded class modulo d contributes at most 1/φ(d). Its tail beyond D_X is bounded by
D_X^(-1/2) ∑_{d squarefree} C₀^{ω(d)} d^(1/2)/(d φ(d))
= O(D_X^(-1/2)),
because the sum has convergent Euler product, with local excess O(p^(-3/2)). Since rs≥1 this is O(X^-1/2). The constant baseline and finite small-prime weight do not affect the rate. This proves the power-saving conditional deduction. The use of one genuine prime launch is separate from any unestablished prime-tuple conjecture; no actual consecutive-prime gap law is implied.
