# Transfer 1442 — Exact budget for context-tree expert maps
Source: https://github.com/eliottcassidy2000/math/commit/45c906494153c34e440aae67b91118469fb9d949

The archive's squared-error point mixture is not a probability mixture and its empirical byte counts do not inherit log-loss regret. Here is a different, exact resource constraint for the context selection problem, avoiding the cost of counting redundant tree descriptions.

**Theorem.** For K named experts, D binary context bits, let F_D(z) enumerate maps from the 2^D contexts to experts by the number of leaves of their unique minimally pruned complete binary decision tree (fixed bit order). Then
F_0=Kz, F_D=Kz+F_(D-1)^2−Kz².
Indeed, a constant map has one leaf. Every other map consists of its unique two half-maps, with additive leaf counts. The only forbidden pairs are two equal constant maps, K pairs of weight z². This proves the recursion including all multiplicities.

For a leaf limit L the exact finite number of distinct policies is M=sum of coefficients through L. With fixed causal contexts, probability forecasts p_t^k and a uniform prior over these maps, the sequential Bayesian predictive distribution has cumulative log loss at most best allowed policy loss + log2 M. This follows from the mixture likelihood, not weighted point predictions. It works for contexts computed from the already decoded history. The bound is minimax sharp in the deterministic expert model in which every context is visited once and each expert outputs its own distinct symbol: the M policy output words are distinct and their probabilities sum to at most one. Neither transitions nor tree labels need be sent separately, but their information cost remains in the regret.

An equivalent efficient recursion stores likelihood polynomials: for node v, let L_v(k) be product of expert-k likelihoods on observations passing through v. Then G_v=z sum_k L_v(k)+G_left G_right−z² sum_k L_v(k). At leaves G_v=z sum L_v(k). The subtraction removes the duplicate constant descriptions; coefficients remain nonnegative. Truncate to degree L, compute normalizer M once, then predict by ratios of updated total likelihoods. This gives exact dynamic evaluation without enumerating policies. Forecast probabilities must be normalized. No zlib byte guarantee.

Replay K=2,D=3 counts by leaf count 1..8: 2,2,8,36,48,80,64,16. D=4: 2, 2, 8, 36, 176, 400, 1088, 2640, 5056, 9152, 12544, 13696, 11776, 6656, 2048, 256. Exhaustion over all 65,536 maps at depth4 confirms. A reproducible loop: for every binary word x of length 2^D, recursively return 1 on a constant subword, else sum the two half counts; increment corresponding histogram.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645 — kind-pasteur-2026-03-21-S18h: Bernoulli-Coxeter chain — tournament primes enter at Coxeter numbers
- https://github.com/eliottcassidy2000/math/commit/82e8288001ac5fca56f083c779cb77942e890a0a — kps-2026-06-28-S31ar: CLOSE -- the 3 signed recursions = subfield lattice of Q(zeta_7) x 2-adic; the CUBIC de Moivre (HYP-3216) is the missing 4th mode (chi_3 cosets=de Moivre angles); cyclotomic degree (p-1)/2 unifies Venn-depth/ladder/periods (HYP-3217); SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe — mac-mini-2026-07-18-S119: THM-1065 converse PROVED via Farey ring argument (other denominators excluded geometrically, not enumerated); G(n) tight iff 6|(n-1) now complete/unconditional/elementary; the 6=2*3 arises twice from opposite directions; HYP-7500
The common issue is that a description can overcount objects: Coxeter/cyclotomic/farey classes need the actual identification rule, rather than counting all trees or modes. Hadamard's Gamma constant for two-shore address counts similarly counts literal addresses, not necessarily distinct images; this policy recursion provides a simple exact model of quotient-before-counting.
