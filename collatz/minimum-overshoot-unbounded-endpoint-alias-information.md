# Finite endpoint and short-prefix registers cannot separate all 7/4 first returns

2026-12-30. Follow-up to the [duration-12 endpoint alias census](https://github.com/eliottcassidy2000/each-problem/commit/ca205e7618ac3c275b73aaf158166cd932418d02).

For length m, K=ceil(7m/4), consider positive integer valuations k_i with sum K, strictly positive prefix debts 7j-4K_j for j<m, and nonpositive terminal debt. Let N_m be the count. The asymptotic exponential rate is
  lim N_m^(1/m)=B=(7/4)^(7/4)/(3/4)^(3/4) = 3.303852405... >3.
In fact N_m is bounded below by c B^m m^(-3/2) and above by C B^m m^(-1/2). This elementary lower bound suffices, without any centered ballot theorem.

Proof: choose first m-1 entries to have sum K' = floor((7(m-1)-1)/4). Their final debt s=7(m-1)-4K' is in {1,2,3,4}. There are binom(K'-1,m-2) compositions, by stars and bars. For each such composition, rotate immediately after the last occurrence of the global minimum of its partial debt sums at times 0,...,m-2. Every rotated nonempty prefix is strictly positive: before the wrap this follows from the last-minimum choice and positive total; after the wrap the final total s is added to a nonnegative difference. Each resulting positive-prefix word receives at most m-1 original compositions. Append k_m=K-K' (positive) to return at the required minimal overshoot. Thus
  N_m >= binom(K'-1,m-2)/(m-1).
The upper bound is the unrestricted count binom(K-1,m-1). Stirling with bounded rounding deviations gives the asserted bounds. For B>3 it suffices to raise to fourth powers: B^4=7^7/(4^4 3^3), and 7^7 > 4^4*3^7.

The ternary endpoint (the affine numerator modulo 3^m, multiplied by 2^-K) has at most 2*3^(m-1) classes, all units. The [sevenfold chart](https://github.com/eliottcassidy2000/each-problem/commit/4f15cc93af0bd2e98804f4adf46976355a797b5b) at fixed m,K adds no extra phase. Consequently some fiber has cardinality at least c' (B/3)^m m^(-3/2). A supplementary register with b_m binary bits cannot be injective unless
  b_m >= m log_2(B/3) - (3/2)log_2 m - O(1),
with log_2(B/3)=0.139... . In particular no bounded extra register, or any fixed number of prefix valuations (each <=K, giving a polynomial number of possibilities), suffices. The same argument applies to fixed suffix marks or arbitrary o(m/log m) named valuation positions. If one enlarges the formal endpoint residue to mod 3^(m+t), a fixed t also fails by the same counting argument; however the unique residue guaranteed by integrality is only mod 3^m.

Physical interpretation: every finite word admits a unique ternary terminal residue mod 3^m. For one class shared by a finite family, choose the same large positive odd endpoint v in that progression. Each inverse formula yields a positive odd seed with precisely its given valuations. Distinct words give distinct seeds because the forward accelerated map is deterministic. Therefore these are real, simultaneously realizable multiple incoming first returns, not only formal aliases. The argument is neither a proof of an unbounded price sum nor a statement that all seeds escape: their common endpoint can terminate.

Three archive lenses:
- [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): dimension alone does not recover named data.
- [failed projected cocycle](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e): forgetting the marked component can create false injectivity.
- [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): extra reads are useful when their information grows with the actual fiber.
Peer bridge: the [killed transfer rank](https://github.com/eliottcassidy2000/each-problem/commit/06d279f2eeed7b7260d900003204f2b8a871b99d) is exact for expanded output debts; this is a different word-level observation restricted to the fixed minimum overshoot. The missing next bound is a *weighted* overlap, not recovery of all words.
