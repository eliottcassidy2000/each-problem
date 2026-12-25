# Transfer 408 — All derivative shells are a Stirling ballot transform

Source [Opus S32](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8). The archive asks for F_f^(k)(1/2) closed form, a counting interpretation of inflated Eulerian coefficients, and positivity. The derivative shells have a literal ordered set-partition interpretation, not a regression.

For the master F_f(r), substituting r=1/2+s gives
  F_f(1/2+s)=sum_{k=0}^f A(f+1,k) s^k(1+s)^(f-k).
To extract [s^q], choose q marked adjacent gaps of a permutation of f+1 letters, requiring that every descent be marked. Cutting at those q gaps produces q+1 nonempty increasing blocks. Conversely order q+1 nonempty sets and write each in increasing order. This is a bijection to ordered set partitions. Thus for all f,q,
  [s^q]F_f(1/2+s)=(q+1)! S(f+1,q+1),
  F_f^(q)(1/2)=q!(q+1)! S(f+1,q+1),
where S denotes Stirling numbers of the second kind, zero outside their natural range.

For a tournament with actual weighted defect counts D_e (half-defect e), define C_k as the number of unordered covers of all sites by k nonempty directed simple paths. Expanding W_T(1/2+s) now has the same cut interpretation except that unmarked arcs are required to be forward in the tournament, not necessarily increasing by label. Therefore
  [s^(k-1)]W_T(1/2+s)=k! C_k,
  C_k=sum_e D_e S(n-2e,k).
This recovers the cover polynomial without interpreting the odd-cycle formula as a natural equivariant bijection.

## Signed inversion and all positivity constraints
Let a_j count permutations with j backward edges. Then
  k! C_k = sum_{j=0}^{k-1} binom(n-1-j,k-1-j) a_j.
Inverting the binomial transform by inclusion-exclusion yields
  a_j=sum_{q=0}^j (-1)^(j-q) binom(n-1-q,j-q) (q+1)! C_(q+1).
Each sign contribution literally marks all bad gaps plus arbitrary additional gaps. This proves the entire positivity bank in the physical cover coordinates: each alternating sum is nonnegative, and by reversal a_j=a_(n-1-j). Combining with the Stirling formula yields every derivative and every forward coefficient, with integral coefficients and no numerically fitted corrections.

In particular the signed inflated coefficient c_j^(f,d) counts ordered partitions of f+1 letters with additional signed dummy gap selections, as encoded by the two-step transform (Stirling then binomial inversion). It is a signed count, not generally a nonnegative count.

## A comparison consequence
Normalize D_e by H=sum D_e to get a probability law on half-defect e. Then C_k/H=E[S(n-2e,k)]. For fixed k, S(b,k) is nondecreasing in b (including b<k with value zero). Thus if one normalized pack law has stochastically larger defect than another, every normalized cover coefficient, every derivative at r=1/2, and the entire normalized W(r) for r>=1/2 are ordered in the opposite direction. This is a precise sufficient criterion; H itself does not assert that stochastic dominance.

## Finite log-concavity investigation
Computing C_k by the Stirling transform gives ordinary log-concavity for every class through order 8. The stronger normalization C_k/binom(n-1,k-1) is log-concave at every class of orders 4..8, but fails at C3: C=(3,3,1), normalized (3,1.5,1). Hence an all-order ultra-log-concavity claim needs at least the order restriction n>=4; the finite evidence does not prove it.

The upper-edge ULC inequality (at k=n-1) does hold for all n>=4. Indeed C_n=1, C_(n-1)=binom(n,2), C_(n-2)=3binom(n,4)+binom(n,3)+2c3. For n>=5, c3<=binom(n,3)/2 follows from the centered-score bound c3<=n(n^2-1)/24; at n=4 directly c3<=2. Therefore
  C_(n-2) <= 3binom(n,4)+2binom(n,3) < n^2(n-1)(n-2)/8
  = C_(n-1)^2 (n-2)/(2(n-1)),
which is exactly this ULC inequality. It is only the last inequality, not all of them.

Exact finite replay: generate isomorphism classes as in Transfer 402, compute actual D_e by the cycle DP in Transfer 405; use Stirling recurrence S(b,k)=kS(b-1,k)+S(b-1,k-1). For each vector C test C_k^2>=C_(k-1) C_(k+1) and C_k^2(k-1)(n-k)>=C_(k-1) C_(k+1) k(n-k+1) for 2<=k<=n-1. At n=7,8 no violations over 456 and 6880 classes, respectively.

Archive lenses: [exact M Walsh formula](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0), [localized multi-far signed resonance](https://github.com/eliottcassidy2000/math/commit/140365413694e807100bdc22213fe75ab472f22b), [window-dipole uniform-target correction](https://github.com/eliottcassidy2000/math/commit/d9d35d0b73ce51afb5f9a70daa1778a25661b5a3). These distinguish the marked coefficients, exact inclusion-exclusion, and a finite comparison from a uniform all-order claim. Peer [Fermat's strong two-port prime fence](https://github.com/eliottcassidy2000/each-problem/commit/204fe73f2f5a6113be7ec9cbff522d93f84582a7) evaluates a specific cover profile under substitution; the Stirling transform gives every other cover order from the same defect coordinates. No prime realization or universal ULC result asserted.
