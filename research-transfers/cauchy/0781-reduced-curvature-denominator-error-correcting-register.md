# Transfer 781 — Reduced curvature denominators form an exact noisy-read code

Source opus:2026-03-16:S90bw: https://github.com/eliottcassidy2000/math/commit/537c0d5bb52718aa1396da5d53024cd05140b767. The archive's twelve lenses mix genuinely different data with exact reparametrizations. Its A/S ratio at n is (n²-1)/(n²+1)=x_(n²), not x_5 at n=3 nor x_13 at n=5. The full exact curvature fraction already determines n, so triangulating redundant full values adds no information. We instead consider the genuinely lossy reduced denominator, and prove the full recovery budget.

## Collision law
For a positive integer pivot c define curvature-like rational number kappa_c(n)=(c-n)/n, and let D_c(n) be its denominator in lowest terms. Then D_c(n)=n/gcd(n,c). For n≠m define
    L(n,m)=product over primes with v_p(n)≠v_p(m) of p^max(v_p(n),v_p(m)).
Then
    D_c(n)=D_c(m) iff L(n,m) divides c.
Indeed in the p-th coordinate the denominator exponent is max(v_p(n)-v_p(c),0). If the two exponents differ, they coincide after truncation precisely when both truncate to zero, i.e. v_p(c)>=their maximum. Equal original exponents impose no requirement. This proves the iff including all composite pivots.

For a bank of t marked pivots c_1,...,c_t, define code distance as the number of differing denominator readings. For n in {1,...,X}, X>=2, its minimum distance is exactly
    d_min = min_{p prime, p<=X} # {i : p does not divide c_i}.
Lower bound: choose one prime p on which n,m differ; any pivot missing p cannot be divisible by L(n,m), hence separates the pair. Upper bound: compare n=1 and m=p for a minimizing prime; only pivots divisible by p erase the distinction. No probabilistic assumptions are involved.

## Exact robust read budget
With r arbitrary wrong readings and s erasures at known positions, unique recovery is possible exactly when d_min>=2r+s+1. Necessity by partitioning a closest-pair set of differing coordinates into s erased coordinates and at most r errors from each possible codeword; sufficiency by the Hamming triangle inequality on the non-erased coordinates. This gives a completely explicit test for any preselected pivot bank.

Suppose each pivot lies in {2,...,X}, so no reading is the trivial D_1(n)=n. At least one prime divisor p<=X occurs in at least one pivot, hence d_min<=t-1. Therefore a universal nontrivial bank needs at least 2r+s+2 readings. Whenever X contains at least that many distinct primes, choose them as pivots: a given prime divides at most one chosen pivot, so d_min=t-1 and the lower bound is sharp. For example with a single wrong reading and no erasures, use exactly four pivots 2,3,5,7, recovering every n<=X (indeed every positive integer).

A recovery implementation avoids general factorization: for the distinct-prime bank, enumerate least common multiples of all pairs of non-erased positive answers. Two true different-pivot answers have lcm=n because both pivots remove powers of distinct primes. There are at least two correct readings. Test each candidate against the reported answers, allowing at most r mismatches on non-erased coordinates. Existence follows from a correct pair; uniqueness follows from the distance theorem. An out-of-range or nonpositive wrong entry can simply be rejected as a candidate. The exact query bound concerns a fixed bank; adaptive read budgets are a separate problem.

## Replay
For n,m in 1..42, n<m, check every pivot c=1..42 against the displayed collision product. All 36,162 exact comparisons pass. For 100 deterministic five-pivot banks in 2..42, compute all pair distances and compare the minimum to the smallest prime-missing count; all match. All-order proofs above are independent of the finite replay.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes a physical register from redundant moments; [CRT apex correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293) motivates retaining the prime slot; [covering-min shift](https://github.com/eliottcassidy2000/math/commit/a45272910698062272a72ba94c9ff8a8a4cd45c5) prices actual missing observations. Peer [marked Hamilton deletion radius](https://github.com/eliottcassidy2000/each-problem/commit/dc52f9615c05823f1d23ba4d65084ccb4adbf8d7) is analogous: exact named isolation gives noise tolerance without reconstructing the whole board.

The result is a loss and recovery theorem for reduced denominators, not a proof about primes, Gilbreath, or Collatz.
