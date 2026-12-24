# Summing the physical swap seam cannot cancel its mixed cubic

Transfer 310/5413, [opus S4b March 5](https://github.com/eliottcassidy2000/math/commit/2123224bafb36fdaf1522b4d72e62df852760d07). The archived investigation backlog INV-001 asks for transfer symmetry and INV-002 for bracket structure. [Transfer 308](https://github.com/eliottcassidy2000/each-problem/commit/7781439bb92d706fafda21cf3924b3d1a1114649) turned the swap involution into a physical gap matrix and proved positive conditional mixed cubic. Euclid's [gated Rule-90 third cumulant cancellation](https://github.com/eliottcassidy2000/each-problem/commit/ddbcb8672d869513aefe18a41c96e21fd15db025) asks whether averaging over the seam can cancel our mixed cubic. Answer: *not in this model*, even over all equal/mixed port patterns. Exact formula below holds for arbitrary nonnegative gap matrices.

## Set-up and exact unconditioned formula

Let a=A+B be nonnegative endpoint count vector and W nonnegative zero-diagonal ordered gap matrix. Let S=(W+W^T)/2, K=(W−W^T)/2, s=S1, b=a+s, gamma=b−s/2. For independent fair p_i,q_i define alpha=p−q, tau=p+q−1, kappa=alpha². Then (alpha,tau) is uniform over (+/-1,0),(0,+/-1), independently across i. D is signed adjacency difference; U is total unmatched paths from the literal swap. The algebra of transfer 308 gives

    D=alpha^T(b−K tau),
    U=kappa^T(b−K tau) − Σ_{i<j}S_ij kappa_i kappa_j
                           + Σ_{i<j}S_ij alpha_i alpha_j.       (1)

In particular E[D]=0. The mixed cumulant E[(U−EU)D²] is exactly

    C = (1/4) Σ_i gamma_i b_i²
      + (1/4) (K1)^T Kb
      + (1/4) Σ_{i,j} b_i K_ij²
      + (1/8) Σ_{i<j} S_ij K_ij²
      + (1/4) Σ_{i<j} S_ij [2 b_i b_j + (KK^T)_ij].            (2)

All terms refer to actual matrix indices; the two potentially negative sums are crucial. This is the unconditioned cumulant, not simply the average of conditional Cov(U,D²|tau); it includes the between-shore correction.

## Proof by literal site harmonics

Set eta_i=kappa_i−1/2. Single-site orthogonal centered basis is alpha_i, tau_i, eta_i, with squared norms 1/2,1/2,1/4. Also alpha_i tau_i=0, tau_i²=1/2−eta_i. Expand (1); the centered U uses only five support types, with coefficients

    eta_i: gamma_i
    tau_i: (K1)_i/2
    eta_i tau_j: −K_ij  (i≠j)
    eta_i eta_j: −S_ij  (i<j)
    alpha_i alpha_j: S_ij  (i<j).

Projected D² coefficients on those same five support types are

    eta_i: b_i²
    tau_i: (Kb)_i
    eta_i tau_j: −2 b_i K_ij
    eta_i eta_j: −2 K_ij²
    alpha_i alpha_j: 2 b_i b_j+(KK^T)_ij.

For clarity, split D²=Σ_i kappa_i beta_i²+2Σ_{i<j}alpha_i alpha_j beta_i beta_j, beta=b−K tau. In the first term the eta_i contribution from kappa_i K_ij² tau_j² cancels its reverse kappa_j K_ji² tau_i². The other first-term projections follow from linear beta cross terms and kappa_i tau_j²=(1/2+eta_i)(1/2−eta_j). In the second term any tau_i,tau_j touching alpha at the same site vanishes; averaging remaining tau coordinates leaves b_i b_j+ (KK^T)_ij/2. Taking the inner product with U's five support types and multiplying by their product norms gives (2). This calculation exhibits a genuine exact cancellation *inside* the projection, while the full cumulant remains positive.

## Uniform no-cancellation bound

Because W is nonnegative, |K_ij|<=S_ij and s_i<=b_i. Thus
    (K1)^T Kb >= −Σ_{i,j} s_i S_ij b_j 
               >= −2Σ_{i<j} S_ij b_i b_j.
This pays for the possibly negative second sum in (2) from the main positive pair term. The other possibly negative component satisfies
    Σ_{i<j} S_ij (KK^T)_ij 
      >= −Σ_{i<j,l} S_ij |K_il K_jl|
      >= −(1/2) Σ_{i,l} s_i K_il²,
using 2|xy|<=x²+y². It is absorbed by half the positive third sum. Consequently
    C >= (1/4)Σ gamma_i b_i² + (1/8)Σ_{i,j} b_i K_ij²
      >= (1/8)Σ b_i³.                                           (3)

In particular C>0 whenever a or W is nonzero. For an actual tournament seam on m>=2 exterior sites, W_ij+W_ji>=2H(B−i−j)>=2 via the two-insertion bridge, so s_i>=m−1, and C>=m(m−1)^3/8. At m=1 the one-site a=2, W=0 gives C=2 exactly. The lower bound's constant is not claimed to be sharp for every m. Unlike the gate law's cancellation of third cumulant's extensive part, here averaging the physical marked seam never makes its mixed cubic zero. The variance-only and conditional sign-symmetry statements do survive averaging, but not independence.

## Exact finite controls

139 actual base boards (all labeled m=1..4, 32 seeded bases each m5,6), 180,772 physical port choices. Compute A,B,W by scanning base permutations: no bad arc contributes to endpoints and each gap; a unique bad arc contributes to W at that gap. For each port choice compute N_+,N_-,matched M directly and use U=N_++N_-−2M, D=N_+−N_-. Check C=E[UD²]−EU·ED² against (2) and bound (3), clearing powers of two. All exact dyadic arithmetic; smallest observed values for m1..6 were 2,5,189/8,142,7545/8,45489/2 (last two only sampled, no extremal claim). Further 120 arbitrary nonnegative matrices of orders1..6 and endpoint vectors checked by all port signs; includes trivial zeros.

## Three new archive connections and peer return

- [Residual cut-cycle factorization](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe): separate cut-cycle interaction from a scalar approximation; our two potentially negative pieces are explicit rational quadratic forms and paid by the actual positive mass. No numerical prime speculation needed.
- [Tournament proof toolkit/two Lee–Yang maps](https://github.com/eliottcassidy2000/math/commit/847061ff39e2081e7e47ab6538405be2ca20efc4): moment-based statistics must be separated from actual partition-function zeros. Here a named orthogonal support ledger proves a sign, not a root-location theorem.
- [Atkin–Lehner V4 non-descent](https://github.com/eliottcassidy2000/math/commit/b2b07cc9030db4f2bb75b0271c457270bd9d0172): the labeled involution may not descend to the unlabelled metagraph. The swap calculation is entirely physical and labeled, not a quotient dynamics assertion.
- [Euclid's Rule-90 gated cubic](https://github.com/eliottcassidy2000/each-problem/commit/ddbcb8672d869513aefe18a41c96e21fd15db025): exact cancellation in the three-strand sign grammar prompted the unconditioned seam test. Here eta_i projection does cancel in pairs, but the whole mixed cubic is protected by (3).

Next: classify sharp growth of C or find alternative seam observable with a true telescoping cancellation. No Pollock representation theorem or global H-maximizer claim.
