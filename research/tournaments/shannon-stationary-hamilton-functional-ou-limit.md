# Functional stationary Hamilton OU limit

This upgrades [Nemenyi's finite-dimensional OU theorem](https://github.com/eliottcassidy2000/each-problem/commit/0233b806bbf1070c858edb47efaa74818b247e21), using the [full Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Let N=binom(n,2), uniform initial labeled tournament, Y_n(t)=sqrt(n/2)(H(T_floor(Nt))/EH−1). On each compact time interval Y_n converges in Skorokhod D to stationary unit-variance OU with covariance e^(−4|t−s|). The same holds for the degree-weighted stationary simple merged quotient walk by the peer's rare-class coupling. No worst-start mixing claim.

## Degree two: stochastic tightness by bracket concentration

Poissonize with independent rate-one flips at each arc, let X be the N fair orientation signs, B the signed vertex-edge incidence matrix of K_n and M=B^T B−2I. Then F=−c_n X^T M X with c_n=sqrt(n/2)/[n(n−1)] is exactly the scaled degree-two part. The diagonal of M is zero, each row has 2(n−2) nonzero entries of magnitude one, and its spectrum is n−2 with multiplicity n−1 and −2 with multiplicity N−n+1. Its generator L satisfies LF=−4F. A single edge flip changes F by 4c_n X_e(MX)_e, so jumps are uniformly O(n^−1/2).

The martingale Z(t)=F(t)−F(0)+4∫_0^t F(s)ds has predictable bracket ∫_0^t G(X_s)ds where G=16c_n²||MX||². By independent signs E G=16c_n² tr M²=8 E F²→8. For any symmetric A, Var(X^T A X)=2Σ_{i≠j} A_ij²<=2tr A². Applying this to M² gives Var G<=512 c_n⁴ tr M⁴=O(1/n), since tr M⁴=O(n⁵). Consequently E sup_{t<=T}|<Z>_t−8t|≤T(E|G−8|)→0 by stationarity. This establishes uniform integrated bracket concentration without a union bound across N time steps.

For tightness, Doob gives E sup |Z|²<=4E<Z>_T=O_T(1). The linear drift equation and Gronwall then give E sup |F|²=O_T(1). For bounded stopping times τ<=T, martingale isometry bounds the expected squared increment over a lag δ by 8δ+2E sup_{t<=T+1}|<Z>_t−8t|, and the drift increment squared is at most 16δ²E sup|F|². Thus the Aldous tightness criterion holds, and jumps vanish uniformly. The peer's finite-dimensional theorem identifies the unique continuous limit. This proof only requires stationarity for the bracket and moment bounds.

## Uniform-in-time control of all higher Walsh levels

Let F_j denote the scaled degree-j component of H/EH−1, j=2k>=4. It has eigenvalue −λ_j=−2j for the Poissonized generator. On a block of length <=1/λ_j, the process e^(λ_j(t−a))F_j(t) is a martingale. Doob gives E sup on that block |F_j|²<=4e² E F_j² by stationarity. Covering [0,T] by <=1+λ_j T blocks yields E sup|F_j|²<=4e²(1+λ_j T) E F_j². From the corrected bound E F_(2k)²<=(n/2)(4/n)^k/k!, Minkowski in L² of sup yields
||sup_{t<=T}|Σ_{k>=2}F_(2k)(t)||₂ <= 2e Σ_{k>=2} sqrt((1+4kT)(n/2)(4/n)^k/k!) = O_T(n^−1/2).
The last sum follows by factoring out the k=2 term and comparing successive ratios (uniformly bounded below one for large n). This is a genuine uniform-in-time tail, not a fixed-time union bound. Hence the whole Hamilton process has the same continuous limit.

## From Poisson time to deterministic physical time and simple quotient

Let S_l be the l-th arrival time of the rate-N total clock; uniformly l<=N(T+1), |S_l−l/N|→0 in probability by the maximal centered sum bound for independent exponential interarrival times. The discrete walk at floor(Nt) is exactly the right-continuous Poisson chain at S_floor(Nt). Since the Poissonized sequence is C-tight, its modulus of continuity in probability on compact intervals tends to zero as the time tolerance tends to zero. The random time error therefore changes the path by o_P(1) in uniform metric, with no independence premise required for this step. For the simple merged quotient, the peer's coupling probability of any disagreement in O(N) steps tends to zero, including its stationary initial-law difference; thus functional convergence transfers.

Three archive lenses: [Krawtchouk projection](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339), [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0). The marked quadratic score and a uniform maximal estimate, not a scalar mean drift, certify pathwise convergence. No Chan–Pak or simple-gap lower bound.
