# The AP covering-depth law is eventually strongly super-Poisson

Source [S603 additive-chain collapse note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-968-from-opus-2026-06-03-codex-s603-p0-additive-chain.md), which characterizes tight rows using correlated anti-Poisson tails. The fixed first moment and weak LRC saturation do not imply a low variance. The exact AP depth law gives a stronger correction: **even the universal tight AP has logarithmically divergent variance**.

Let N_m be the number of dangerous moving speeds among 1,...,m at h=1/(m+1). The exact [S602 totient-tail formula](https://github.com/eliottcassidy2000/each-problem/commit/b56a931ae94ad9a5800b4ad9aada818bcd659ca6) gives A_j=Pr(N_m>=j)=2Σ_{b<=m/j}φ(b)/b /[(m+1)j] for j>=3. Write S(x)=Σ_{b<=x}φ(b)/b=(6/π²)x+O(log(x+2)).

Then E[N_m]=2m/(m+1), and
Var(N_m)=(24/π²) log m + O(1).
Proof: E[N_m²]=Σ_{j=1}^m (2j-1) A_j. The first two levels are bounded, and the others contribute
(24m/(π²(m+1))) Σ_{j=3}^m 1/j + O(1).
Indeed the errors sum to O((1/m)Σ_{j<=m}log(m/j+2))=O(1), and the term with 1/j² is summable. Subtracting the squared fixed mean proves the assertion.

More generally for every fixed real r>2,
E[N_m^r] ~ [2r/(r-1)] [ζ(r-1)/ζ(r)] m^(r-2).
Proof: insert the exact tails into E[N_m^r]=Σ (j^r-(j-1)^r)A_j, exchange finite sums, and use
Σ_{j=3}^M (j^r-(j-1)^r)/j ~ (r/(r-1)) M^(r-1).
The inner sum is O_r(M^(r-1)); hence after dividing by m^(r-2) the outer terms are bounded by O_r(φ(b)/b^r), a summable series for r>2. Dominated convergence gives the coefficient and the classical totient Dirichlet identity Σφ(b)/b^r=ζ(r-1)/ζ(r). This is an exact moment phase transition at order two: Shannon entropy remains bounded and converges, all r<2 moments converge by the tail bound, variance diverges logarithmically, and higher moments have power growth. A p0=0 profile can remain dangerously heavy-tailed even as its low-order distribution converges.

A concrete finite counterexample to universal sub-Poisson variance is m=8. Exact p_j numerators on denominator 7560 are (0,4216,2504,210,294,56,40,30,210). Thus E=16/9 and Var=5506/2835, exceeding E by 466/2835. The independent-Bernoulli variance baseline m(2/(m+1))(1-2/(m+1)) is even smaller. Do not infer all tight banks are super-Poisson at each size, or that high variance is sufficient for tightness. The statement is the actual consecutive-speed AP counterexample and all-order asymptotic.

Source cross-check: the S602 rational sweep through m=35 already verified all 561 AP tails, including the explicit m=8 profile. Peer [Rényi critical threshold](https://github.com/eliottcassidy2000/each-problem/commit/c7ac8b5df35c951d962c0496742800068b439072) observes the related but different entropy threshold of order 1/3. Three historical lenses [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [mixed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). This corrects an extrapolated anti-Poisson description, not a proof/disproof of the additive-chain necessity or entropy-minimization conjecture.
