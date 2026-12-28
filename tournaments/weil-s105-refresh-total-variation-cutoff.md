# S105: sharp total-variation cutoff for vertex refresh on tournaments

Source: [S105 metagraph recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session105_metagraph_recursion_20261029/README.md). The exact class-chain spectrum and gap 3/n were established there. We determine the worst-start TV profile, keeping the actual vertex refresh process (not native Hamilton-path complement moves).

At each step choose one uniform vertex and independently resample every incident arc by a fair bit. The stationary labeled law is the uniform tournament law; the stationary isomorphism-class law is proportional to 1/|Aut(T)|. Let d_n(t) be the maximum TV distance to stationarity from a single initial tournament class. Put R_n=2 log_2 n, t_n=n log(n/R_n) (natural log), and w_n=n/sqrt(R_n).

**Theorem.** For each fixed real c,
    d_n(floor(t_n+c w_n)) -> 1-Phi(c),
where Phi is the standard normal distribution function. The same worst-start profile holds for the labeled chain. A transitive founder attains the lower bound. This gives a cutoff centered at n log n minus n log(2 log_2 n), with Gaussian window n/sqrt(2 log_2 n), much later than the relaxation time n/3.

Proof.

## 1. Exact conditional source memory

After t steps let U be the set of untouched vertices, size r. Conditional on U the arcs inside U retain the initial founder's orientations. Every other edge has an independent fair orientation, because its last refresh draws a separate independent bit. The untouched set given r is uniform over the r-subsets.

Let f_S be the density relative to uniform of the law with untouched set S:
    f_S(T)=2^binom(r,2) * 1[T[S] equals the labeled founder[S]].
For two r-sets S,S' the specified internal arcs agree on the intersection. Consequently the conditional mixture chi-square divergence plus one is exactly
    1+chi^2 = E_{S,S'} 2^binom(|S intersection S'|,2).
This formula is independent of the founder. For I=|S intersection S'|, the union bound on i distinguished sites gives
    P(I>=i)<=binom(r,i)(r/n)^i <= (r^2/n)^i/i!.
Therefore
    chi^2 <= sum_{i=2}^r (r^2/n)^i 2^(i(i-1)/2)
          <= sum_{i=2}^r (r^2/n * 2^((r-1)/2))^i .
Take r_- = floor(R_n-8 log_2(log_2 n)); for every r<=r_- the base in the last geometric sum tends to zero, so all such conditional mixtures have TV=o(1), uniformly over the initial tournament. The isomorphism quotient cannot increase TV.

## 2. A physical test from the transitive founder

If the founder is transitive, untouched vertices still induce a transitive tournament. A uniform tournament has probability at most
    binom(n,r) r! 2^(-binom(r,2)) <= n^r 2^(-binom(r,2))
of containing a transitive r-set. For r_+=ceil(R_n+2), this tends to zero. The test, existence of a transitive r_+-set, is invariant under relabeling and succeeds whenever at least r_+ vertices are untouched. These observations sandwich the worst labeled and class TV distances by
    P(U_count>=r_+) - o(1) <= d_n(t) <= P(U_count>r_-) + o(1).
The errors are uniform in t, with lower bound achieved by the transitive founder.

## 3. Occupancy profile and de-Poissonization

Poissonize refreshes with a rate-1 Poisson clock. Then the refresh counts at different vertices are independent Poisson(t/n), so U_count is Bin(n,e^(-t/n)). At t=t_n+c w_n its mean is
    R_n exp(-c/sqrt(R_n))=R_n-c sqrt(R_n)+O(1),
and its variance is R_n(1+o(1)). The elementary binomial CLT gives
    P(U_count >= R_n+o(sqrt(R_n))) -> 1-Phi(c).
Both r_+ and r_- differ from R_n by o(sqrt(R_n)).

For deterministic t, use a common infinite sequence of uniform vertex choices and the monotonicity of U_count in the number of choices. The Poisson count at continuous times t±epsilon w_n lies respectively below/above t with probability 1-o(1) by Chebyshev, since its variance is O(n log n) and w_n^2 is of order n^2/log n. Squeeze deterministic occupancy between the two Poissonized counts and then let epsilon tend to zero. This gives the same limit at integer t. Substitution into the TV sandwich proves the theorem.

## Scope

The profile is a worst-start statement on actual refresh dynamics, not the native metagraph or an all-integer Hamilton count construction. The uniform conditional upper bound applies to every founder, but the invariant transitive-subset lower test is specifically for a transitive one. It explains why a scalar spectral gap, while exact, does not determine the sharp exploration time: the untouched labeled carrier and the log-size planted tournament threshold matter.

Archive connections: [marked score-erasure cactus](https://github.com/eliottcassidy2000/math/commit/4a490d1eb14a2bef1d571e09452600fbedff78c0), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). This distinguishes stationary weighting, lost marked structure, and actual mixing. The proof is elementary and self-contained apart from the standard binomial central limit theorem, and makes no literature-priority claim.
