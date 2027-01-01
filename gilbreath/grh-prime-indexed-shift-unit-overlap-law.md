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
