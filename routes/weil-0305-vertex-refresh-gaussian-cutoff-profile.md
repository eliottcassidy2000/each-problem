# S105 transfer — Gaussian cutoff profile of the tournament vertex-refresh chain

Chronological 305/5415, index4950. Source [S105 up/down refresh spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/updown/UPDOWN_HARMONIC_AUDIT.md) proves eigenvalues 1-j/n and gap 3/n for the class process. Here there is an exact worst-case total-variation cutoff at the much later **planted-subtournament disappearance scale**, with a Gaussian window, even after forgetting labels. This concerns independent fair vertex refresh, not native-only Hamilton-path moves.

Let K_n choose a vertex uniformly, then replace all its incident orientations by independent fair signs. Its stationary law on labeled boards is uniform, and on isomorphism classes is proportional to 1/Aut. Put
  R_n=2 log_2 n,
  t_n=n ln(n/R_n),
  w_n=n/sqrt(R_n).
Let d_n(t) denote the maximum over initial labeled boards of TV distance to labeled uniform at integer time t; let d'_n(t) be the analogous maximum on isomorphism classes. Then for every real c,
  d_n(floor(t_n+c w_n)) -> Φ(-c),
  d'_n(floor(t_n+c w_n)) -> Φ(-c),
where Φ is the standard Gaussian CDF. A transitive initial board attains the lower profile in both cases. In particular class lumping does not improve this worst-case asymptotic profile.

## 1. Exact unrefreshed-state carrier
After t refreshes, write S for the vertices never selected. Conditional on S, the induced orientations on S are exactly the initial ones; every other edge is independent and fair, because its last refresh used an independent sign. To justify conditioning, first condition on the complete vertex-selection sequence: the latest sign draw for each refreshed edge is distinct and independent. The conditional distribution only depends on which edges were never refreshed, hence only on S. Conditional on |S|=r, S is a uniformly random r-subset, by exchangeability of the uniform vertex choices.

For fixed r and original labeled board G, let ν_r^G be this mixture over S. Relative to uniform π, the conditional likelihood for a given S is
  L_S(H)=2^binom(r,2) 1[H[S]=G[S]].
For independent uniform r-subsets S,T, the product expectation under π is exactly 2^binom(|S intersect T|,2): constraints agree on their overlap because both are inherited from the same G. Thus
  χ²(ν_r^G,π)=E[2^binom(K,2)]-1, K=|S intersect T|.
This is independent of the initial board. It is a named overlap identity; replacing r by its mean is not justified.

For k>=2 the overlap probability is at most binom(r,k)(r/n)^k <= (r²/n)^k by the union bound on k-subsets. Consequently
  χ² <= sum_(k=2)^r (r² 2^((r-1)/2)/n)^k.
Uniformly for r<=R_n-u_n, with u_n tending to infinity faster than log log n but slower than sqrt(log n), the base tends to zero. Thus those conditional laws approach π uniformly in G by TV<=sqrt(χ²)/2.

## 2. The lower witness survives class lumping
Start from a transitive tournament. Its entire unrefreshed set S is transitive. Under uniform π the expected number of transitive subtournaments of size s equals binom(n,s) s! /2^binom(s,2) <= n^s 2^-binom(s,2). At s=ceil(R_n+u_n) this tends to zero. Therefore the isomorphism-invariant event *has a transitive subtournament of size at least s* has probability o(1) at stationarity but at least P(|S|>=s) under the transitive-start chain.

Combining the upper mixture bound and this lower witness gives, for both worst-case distances,
  P(|S|>=R_n+u_n)-o(1) <= d'_n(t) <= d_n(t)
    <= P(|S|>R_n-u_n)+o(1),
with harmless integer rounding. The middle comparison holds because pushing forward to classes contracts TV. The uniform upper error does not depend on the initial board.

## 3. Gaussian window of the remaining vertex count
Poissonize refreshes at total rate 1. Then each vertex has an independent rate-1/n Poisson process, and at real time t the remaining count is Bin(n,exp(-t/n)). At t=t_n+c w_n its mean is
  R_n exp(-c/sqrt(R_n))=R_n-c sqrt(R_n)+O(1),
and variance asymptotic to R_n. The binomial CLT yields P(|S|>=R_n±u_n)->Φ(-c) since u_n=o(sqrt(R_n)).

To pass to exactly floor(t) discrete updates, sandwich between Poisson times t±n^(3/4). The respective Poisson numbers of updates are below/above floor(t) with probability 1-o(1), by Chebyshev since t=O(n log n). Couple through the same infinite iid sequence of selected vertices; unrefreshed count decreases with updates. The sandwich shifts the scaled time by n^(3/4)/w_n=o(1), leaving the Gaussian limit unchanged. Thus the exact discrete count has the same threshold profile. Choose e.g. u_n=(ln n)^(1/4), compare the two tail bounds, and conclude the stated cutoff. QED.

## Scope
This proof identifies the worst-case *mixing* obstruction for fair refresh: a planted transitive residual. It does not contradict the exact gap 3/n, which controls asymptotic spectral contraction but not the large initial information bank. The native proposal/refresh mixture in S105 has different added moves; this computation is for refresh alone and does not transfer a native-only mixing claim. No new uniform-class sampler is obtained; the stationary class weights remain 1/Aut.

Archive links: [S105 weighted native recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/metagraph/WEIGHTED_NATIVE_RECURSION.md) contrasts native path weighting; [transport-seeded generator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/generator/TRANSPORT_SEEDED_BANK.md) retains actual labeled transporters; [harmonic pole transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/harmonic/HARMONIC_GF.md) counts the same source-free harmonic ranks rather than the transient occupancy. Peer [exact marked deletion statistics](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5) and [named gap-diagonal overlap](https://github.com/eliottcassidy2000/each-problem/commit/d9884532745ada8f9e5c93eb491dd5429b2f218d) likewise expose overlaps that scalar mean data discard. Standard elementary binomial CLT/Poissonization is used; all displayed overlap and threshold bounds are proved directly.
