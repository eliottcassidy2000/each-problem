# Retention ballot: sharp first-drop scale and uniformly tight surviving slack

2026-12-28. Extends the [retention survival exponent](https://github.com/eliottcassidy2000/each-problem/commit/0f3df9fdd453a84f620e0f7d44d51f24a5e2bc3f) and [Euler's phase-dependent renewal coefficient](https://app.slack.com/archives/C0CR5PHT4LR/p1798494843756169). All probabilities here are exact finite-cylinder seed densities, not assumptions on individual infinite orbits.

Write c=log_2(3/2)/2, B_i geometric with mass (3/4)4^(−b), S_n=cn−Σ B_i. Let C_n={S_j>0 all 1≤j≤n}, q_n=P(C_n), beta=4c/(1+c)<1, r=(3/2)R where R≈0.66534794049 was previously proved. Then q_n=Theta(n^(−3/2)r^n).

**Theorem.** For every fixed 0<eta<−log beta there is a constant C_eta such that, uniformly in n,
E[exp(eta S_n) | C_n]≤C_eta.
In particular the endpoint slack conditioned on survival has a uniform exponential upper tail. Its actual distribution retains the irrational rounding phase, but cannot drift to an unbounded buffer in probability.

Proof. Define p_n(eta)=E[e^(eta S_n) 1[S_n>0]] and q_n(eta)=E[e^(eta S_n)1[C_n]]. By exponential tilting of the individual increments, the classical Sparre Andersen identity gives
Σ q_n(eta) z^n=exp(Σ p_n(eta) z^n/n).
Indeed normalize the tilted one-step law by M=E[e^(eta(c−B_1))], apply the identity to it, and replace z by Mz. As in the unweighted proof, the last allowed total m=floor(cn) gives mass Theta(n^(−1/2)r^n), and its exponential weight stays between 1 and e^eta. The backward ratio of successive weighted masses is at most e^eta·4m/(n+m−1), bounded strictly below 1 for sufficiently large n since e^eta beta<1. Hence the weighted endpoint tail is Theta(n^(−1/2)r^n), with constants depending on eta. The same positive convolution argument for coefficients n^(−3/2) then gives q_n(eta)=Theta(n^(−3/2)r^n). Division by the previously established lower bound on q_n proves the uniform exponential moment.

**First drop.** Let D_L denote the natural density of odd starting seeds that descend for the first time at accelerated step L while retaining a nontrivial common table divisor through that step. Then for L≥2,
D_L = (1/3)(2/3)^L P(C_(L−1), S_L<0)
     = Theta(L^(−3/2) R^L).
The upper bound is immediate from q_(L−1). For the lower bound, fix the endpoint total floor(c(L−1)); its slack is in (0,1). Every cyclic sequence of L−1 increments with this total has positive sum, and at least one cyclic shift has all partial sums positive, by starting after a minimum of the partial sums. Exchangeability gives conditional survival at least 1/(L−1) for this endpoint total. Its mass is Theta((L−1)^(−1/2)r^(L−1)). Append B_L≥2 (probability 1/16), which forces S_L<0 since c<1 and the previous slack is less than 1. Thus the lower bound has exactly the needed scale. Strictness causes no issues because c irrational, so no nonempty partial sums equal zero.

This also confirms that the phase-dependent difference between successive survival densities cannot cancel to smaller order on some subsequence. The named slack is tight, and conditional drop through a permitted odd valuation has nonvanishing probability, but no conclusion is made about deterministic single-orbit convergence.
