# All moments of the number of first-crossing inverse words

Use ternary Haar μ, α=log₂3, and e≥0. For a word b of positive integers let S_i be its partial sums and G_i=αi−S_i. Stop at the first l with G_l>e. Count all such words N_e(z) whose cylinders contain z, the cylinder being

    z ≡ Σ_{i≤l} 3^{i−1}2^{−S_i}  (mod 3^l).

**Theorem.** There are absolute c,C>0 such that

    μ(N_e≥m) ≤ C 4^(−e) exp(−c√m),   m≥1.

In particular for every fixed s>0, ∫N_e^s dμ ≍_s 4^(−e). The conditional laws given a hit have a uniformly bounded exponential moment of √N_e and each is determined by its full moment sequence. No prescribed-profile input is needed.

The [occupation proof, §1](https://github.com/eliottcassidy2000/each-problem/commit/3ea4478d5e5c2f8e4b91ec543d9b5ed7e9f97875) gives the needed ingredients at a fixed cutoff. Here we pay for removing the cutoff. Compare the [diffusive-window proof of the inverse-gain tail](https://github.com/eliottcassidy2000/each-problem/commit/7a72863fd588860edea153629034cffc4188acd9): the probability of at least one witness does not itself bound the number of witnesses on the hit.

### 1. Discarded words have exponentially small total mass

Use independent steps P(b=i)=3·4^(−i). Their mean is 4/3, so the first crossing τ is finite a.s. Every stopped cylinder has measure equal to its word probability times 4^(−G_τ), with e<G_τ≤e+α−1. Hence ∫N_e≍4^(−e).

Let A=Σ_{i=1}^τ 2^{G_i−e}. Under this auxiliary step law, P(A>B)≤C exp(−cB) uniformly in e. In fact the visit count V_j of the unrestricted walk to (e−j−1,e−j] has uniformly bounded mean from any starting point. After a first visit the probability of a return n steps later is ≤√2 ρ^n, where ρ=E[2^{−G_1/2}]=√6/(4−√2)<1. This follows by Markov since returning requires a new gain ≤1. Choose an integer K larger than twice the uniform mean. After every Kth visit the probability of K further visits is at most 1/2 by the strong Markov property. Thus V_j has a uniform exponential moment for some small positive parameter. Finally A≤2+Σ_{j≥0}2^(−j)V_j. Jensen with weights 2^(−j−1) transfers a uniform exponential moment to A; no independent visit counts are assumed.

Write Y_B for the count retaining only A≤B at the fixed e. Then

    ∫(N_e−Y_B) ≤ C 4^(−e) exp(−cB).

### 2. Conditional cost is linear in the cutoff

For every length-l retained cylinder I, the expected number of compatible retained words of length ≥l given z∈I is ≤K_B=C₁(1+B). To see this, group l-prefixes by total S and remaining debt t=e+S−αl. For all such prefixes contained in retained words,

    0 < (Σ_{i≤l}3^{i−1}2^{S−S_i}) / 3^l ≤ 2^t B/3.

The numerator determines the word at fixed l,S by peeling its last term and reading the next power of two; its residue mod 3^l is fixed by I and S. Thus ≤1+B2^t/3 prefixes are possible. At t<0 they have already stopped and there is only one possible total because the crossing overshoot is <1. At t≥0 the residual input is uniform under the affine map from I onto ℤ₃ for each prefix. The expected number of continuations is at most 4^(−t) by the same stopped-word sum. Summing over t spaced by one gives the claim.

### 3. Iterate over nested cylinders

Sort retained words by length with any fixed tie-break, including distinct words on coincident cylinders. Then

    ∫ binom(Y_B,j) ≤ 4^(−e) K_B^(j−1),     j≥1.

For each increasing (j−1)-tuple with nonempty intersection, its last cylinder equals that intersection. Summing over the possible final extensions therefore multiplies its contribution by at most K_B, by §2. The base case is the first-moment bound. One can truncate lengths before summation and then use monotone convergence.

Taking x=1/(2K_B), with K_B≥1, gives ∫[(1+x)^Y_B−1]≤4^(−e)/K_B. For m≫K_B this bounds μ(Y_B≥m) by O(4^(−e) exp(−cm/K_B)). Choose B=√m and add the discarded-word bound of §1. Small m are absorbed in the constant. This proves the theorem's tail bound. The first and second moments and Cauchy–Schwarz imply μ(N_e≥1)≫4^(−e), giving the lower bounds for all positive moments.

To see determinacy, symmetrize √N_e with an independent fair sign. Its moment generating function exists near zero; its odd moments vanish and its even moments are the known integer moments. Any competing nonnegative law with these moments has the same integrable cosh series by monotone convergence. The symmetric moment generating functions agree near zero, so the distributions agree, and squaring recovers the original law.

**Physical limit.** At e=0 the [whole strict-first-lower word theorem](https://github.com/eliottcassidy2000/each-problem/commit/c733721f2f773700ebb6c15f34f1c89746044f54) gives convergence of each fixed multiplicity tail for actual odd shell targets. The same stretched-exponential bound applies to those limiting probabilities. This passage alone does not prove uniform integrability of the actual counts, convergence of their moments, or individual descent.
