# Physical early rare-peak tail: exact constant and Gaussian edge

This sharpens the [rare-peak phase diagram](https://github.com/eliottcassidy2000/each-problem/commit/af50e9d64a25904d745bd762b8556535b80eb00c) after the [worst-case trimming law](https://github.com/eliottcassidy2000/each-problem/commit/7eee6db0ebf4b285b739f86432a2747dc2283cc2) and [Euler's raw-area correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798464704646459). The previous 2/3 to 1 bracket for the tail coefficient can be replaced by an exact constant and its finite-time transition.

Let t=floor(lambda log2 M), 0<lambda<1, G_t=max_{j<=t} T^j(n)/n for a uniform integer n in [M,2M) under shortcut Collatz. Let mu=(3/4)ln3-ln2 and sigma=(sqrt(3)/4)ln3. Let A be the previously computed critical first-moment coefficient (.1088033<A<.1088144). Put K=A/mu; the previous exact enclosure gives .83175<K<.83184.

**Theorem.** For h_t→infty with (mu*t-h_t)/sqrt(t)→+infty,
e^{h_t} P(G_t>=e^{h_t}) -> K.
At the critical edge h_t=mu*t+z sigma sqrt(t)+o(sqrt(t)), for fixed z real,
e^{h_t} P(G_t>=e^{h_t}) -> K(1-Phi(z)),
where Phi is the standard normal distribution function. In particular the rare-peak coefficient halves exactly at h_t=mu*t+o(sqrt(t)). This is about the early physical window only, not the whole orbit or the later stopping target.

## 1. Nonlattice ladder-height law and the exact relation K=A/mu

For iid fair multipliers X in {1/2,3/2}, let W_j=prod X_i and S_j=ln W_j. Under Q tilt by the mean-one martingale W_j, up probability is 3/4, so S has mean increment mu>0 and variance sigma². Let tau_h=inf{j:S_j>h}. Then the change of measure at tau_h gives
 P(tau_h<=t)=e^-h E_Q[e^{-(S_tau_h-h)} 1{tau_h<=t}].
This identity follows by partitioning over each finite stopping time j. The overshoot is at most b=ln(3/2). Strict ascending ladder times and their height increments form a renewal process by the strong Markov property. Let (J,L) be the first strictly positive time and height from zero under Q. J has exponentially small tail because {J>j} implies S_j<=0, and a negative exponential moment exists in a neighborhood of the origin. Heights L are positive and bounded by b. The support contains b (one up step) and 2b-ln2=ln(9/8) (down then two up steps). Their ratio is irrational: a rational relation between ln(9/8) and ln(3/2) would give a nontrivial equality of powers of 2 and 3. Hence the ladder height is nonarithmetic.

By the key renewal theorem for the residual life of a nonarithmetic renewal process (see [Gallager, MIT renewal-process notes, Chapter 4](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/931ffa0940899c27f34b71ad64fd2bb0_MIT6_262S11_chap04.pdf)), the overshoot R_h=S_tau_h-h has limiting equilibrium excess distribution, which gives
lim_{h→infty} E_Q e^-R_h = (1-E_Q e^-L)/E_Q L.
Alternatively, the renewal equation for this expectation has forcing z(h)=E[e^{-(L-h)}1_{L>h}], supported on [0,b]. Its integral is E[1-e^-L], and the key renewal theorem gives the same ratio.

Now at each actual new record, the normalized record increment under Q is 1-exp(-L). Its time average equals (1-E_Q e^-L)/E_Q J by the renewal-reward law; this can also be obtained by strong laws for successive iid pairs (J,L), noting that bounded rewards give dominated convergence after division by t. But reversing the first j tilted steps gives the same expected increment as in the earlier critical mean proof, and their Cesaro limit is A. Wald's identity gives E_Q L=mu E_Q J (bounded iid increments and integrable first ladder time). Combining proves the exact coefficient K=A/mu. Thus the critical first moment previously extracted as a reversed-minimum statistic directly determines the rare-tail constant.

## 2. Gaussian edge and decoupling of the overshoot

Under Q, max_{j<=t}S_j-S_t is tight: reverse the t increments to represent this as the maximum of a negative-drift random walk over t steps, dominated in law by its finite almost-sure infinite maximum. The ordinary CLT consequently shows
 Q(tau_{h_t}<=t) -> 1-Phi(z)
at the specified edge. Well below the edge (mu*t-h_t)/sqrt(t)→+infty, this probability tends to one by the variance bound. In the latter case, the bounded overshoot weight and its renewal limit immediately give constant K.

For the edge case, the overshoot and hitting-time event cannot simply be assumed independent. Let u=t^(1/4) and stop first at h_t-u. The initial overshoot R_- lies in [0,b], hence the remaining distance to h_t belongs to [u-b,u]. By strong Markov, conditional on the past at tau_- the future expectation of e^-R_{h_t} is a function of that remaining distance and converges uniformly to K (since u-b→infty and the renewal limit is an ordinary limit at infinity). Therefore
 E_Q[e^-R_{h_t} 1{tau_-<=t}] = (K+o(1)) Q(tau_-<=t).
The difference between using tau_-<=t and tau_{h_t}<=t has probability o(1). To see this, follow the lower crossing by v=floor(t^(3/8)) further steps; with probability 1-o(1) their sum exceeds u since mu*v>>u, uniformly in R_-. The remaining discrepancy requires tau_- in (t-v,t]. Its probability vanishes because the CLT for maximum at t and t-v gives the same continuous limit, as u,v=o(sqrt(t)). Also tau_{h_t}>=tau_- deterministically. Thus the same weighted limit holds with the actual final threshold, yielding the Gaussian factor. This argument needs neither a rate in the nonarithmetic renewal theorem nor an independence assumption on the hitting time and overshoot.

## 3. Exact physical transfer
For each t-bit parity word there is one residue mod 2^t; their actual frequencies are 2^-t(1+O(2^t/M)) uniformly relatively. The affine multiplier correction is exp(O(t2^t/M)) uniformly on every root up to time t, since T^j(n)>=M2^-t. Sandwich the true threshold between iid levels h_t and h_t-O(t2^t/M) (or move by a slightly larger vanishing amount to handle >= versus >). Both have the same asymptotic coefficient, including after multiplication by e^{h_t}; the relative frequency transfer is essential for preserving exponentially rare events. This proves the stated physical laws.

The Gaussian edge is located by the tilted drift, not by the original typical downward drift. It further quantifies why a density-one path compiler can miss the exceptional contribution to critical moments. It does not establish that the late height clock holds on this tilted rare-root population, nor resolve ordinary Collatz.

## Archive lenses
- [Relation-lattice arithmetic](https://github.com/eliottcassidy2000/math/commit/ee3c480fafffe804dd45761a91e6060ba2a59c66): here the absence of an integer relation between the two named ladder heights is what licenses nonarithmetic renewal, not a geometric analogy.
- [Complementary sawtooth regimes](https://github.com/eliottcassidy2000/math/commit/e492ed2c8145b20b7710e8f44198965e19ba4b21): the bulk and transition-edge estimates have different natural variables; combine by retaining the exact first crossing.
- [Survival radius derivative and co-area](https://github.com/eliottcassidy2000/math/commit/bd1bf99174405584b3514cde5b5e1d23e35d5692): the accumulated expected peak and its rare upper tail must have compatible coefficients, established here by the common renewal-reward ratio.
