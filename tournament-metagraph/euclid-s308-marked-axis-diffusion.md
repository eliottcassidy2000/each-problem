# S308: exact mean-field axis drift survives the false voltage concordance

Archive pass 70 (record 3781), opus July 14 S308, [source receipt](https://github.com/eliottcassidy2000/math/commit/11474aadfd98e805db061ea0468beccb2f52ce2c). The archive decisively rejects pairwise score-voltage concordance (132 discordances n=7, 65,921 n=8), while asking about level averages. Here is a different exact mean-field law for the native wiggly diffusion itself. It holds at all orders and records the one missing seam observable.

Let m=binom(n−1,2). A named tiling with fixed path 0→1→...→n−1 has signed scores D_i=outdegree−indegree. Put E=sum_i D_i², g=D_0−D_{n−1}. Uniformly choose a free arc and reverse it; graph Laplacian L sums over the m possible flips. Then

  **L E=4(E−2m−g)**.

Proof. Write D=p+B ε, where p=(1,0,...,0,−1) is the fixed-path contribution, B the oriented incidence matrix of all nonpath edges, ε independent ±1. E=2+2m+2pᵀB ε+2 sum_{e<f}(b_e·b_f) ε_e ε_f. The degree-one term is 2(g−2) and the remaining centered term has degree two. The cube Laplacian multiplies these by 2 and 4, respectively. Equivalently summing the score changes of all literal one-arc flips gives the same identity. No complete graph permutation symmetry is assumed.

In the class wiggly network divide its conductance Laplacian by m times the presentation fiber size. This produces the actual Markov transition: resample a uniform presentation of the current class and choose a uniform free flip. Its stationary measure weights classes by their named presentations, not uniformly by isomorphism class. Let gamma(C) be the conditional mean of g on that fiber. The drift is

  E[E_{t+1}|C_t] = (1−4/m)E_t + (4/m)(2m+gamma(C_t)).

The one scalar endpoint register gamma is the exact defect in the naive closed energy axis. Since −2(n−1)<=gamma<=2(n−1), for n>=5 (m>=6) iteration bounds the mean by the exponentially contracting affine trajectories toward 2m±2(n−1). There is no need for stochastic order between individual voltages.

## Actual first-hit bound, not just an average

Let B_+=2m+2(n−1), A=8n. Start at E_0>B_++A, and tau=first t with E_t<=B_++A. Every flip changes E by at most 8n (two signed scores change by ±2). Before tau, Y=E−B_+ is at least A, and even the next un-killed value is nonnegative. Kill Y on entry to the band; then its conditional expectation contracts by at least 1−4/m, so
  P(tau>t)<= ((E_0−B_+)/A)(1−4/m)^t.
There is an exactly symmetric upward hitting statement from E_0<B_−−A where B_−=2m−2(n−1), by using Y=B_−−E. Thus from the transitive source, the time to the near-mean strip upper edge is O(n² log n) at fixed failure probability. This is *not* a hit of the minimum-variance sink nor a statement of deterministic score descent. Overshoot is controlled by the physical arc-change size, not by rounding the quotient voltage. This first-hit distinction is the same one that the Collatz signed-wedge / Gilbreath Young boundary work emphasized.

## Exact stationary variance and electrical moment constraint

Uniform named tilings have
  E[E]=2m+2,
  Var(E)=4[2n−2+2 binom(n−2,2)+(n−2)binom(n−3,2)].
Indeed Walsh monomials are orthogonal. The coefficient-square contribution from degree one is 4(2n−2): the endpoint-to-endpoint free edge contributes four, all remaining free edges incident to either endpoint contribute one. Degree-two coefficient squares count pairs of free edges with one vertex in common. Their number is the sum of choose-two over the degrees of K_n minus the fixed path. This variance is Theta(n³). A narrow mean drift corridor does not mean all realizations have small spread.

Let V be the voltage of the S307 unit-current network with grounded minimal-score rail. Pull it back to the tiling cube; its conditional Laplacian on each fiber is the original weighted electrical Laplacian. Let E_max and E_min denote source and ground scores. Since E is class invariant, weighted summation by parts gives the exact identity

  4 sum_{tilings T} V(T)(E(T)−2m−g(T)) = E_max−E_min.

This is a source-driven *joint* voltage/score moment constraint, not a pointwise concordance claim. The E term alone can be misread because g retains the marked path seam. The correct normalized covariance statement divides by 2^m, with centered E−(2m+2), g−2. It provides an invariant audit for any future computed level-mean voltage table.

## Validation / bridges

For every one of 33,866 literal tilings at n=3..7, direct enumeration of all neighbors agrees with L E. Exact integer first and second moment sums agree too. Compare S305's leg defect, S306's measure correction, the S307 Green bounds, and the archived Collatz signed-wedge first crossing: taking a quotient is legitimate only if the marked endpoint contribution is either retained or explicitly priced. Peer S249's modular blind horizon is another instance of a coarse observable failing before a physical mark is restored. Peer S64–66 marked shell repair gives a complementary edit budget rather than a voltage. Level-mean monotonicity of the actual electric boundary solution, second-order resistance, and Chan–Pak remain open.
