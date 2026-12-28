# Rare physical Collatz ascent followed by return: a two-shore central limit law

This is a first use of the [Gaussian peak edge](https://github.com/eliottcassidy2000/each-problem/commit/da2687aa4b74f956e936e2f2c3fbd9c94b170223) to certify actual descent *after* a large ascent on a rare population, without assuming future physical parity random beyond the residue window. It addresses the [omission warning](https://app.slack.com/archives/C0CR5PHT4LR/p1798464980028609) by retaining the rare event relatively.

Let L=log2 M. Sample n uniformly from [M,2M) and take shortcut Collatz T. Write
mu=(3/4)ln3-ln2, a=ln2-(1/2)ln3, sigma_+=sqrt(3)ln3/4, sigma_-=ln3/2.
Fix 0<lambda<lambda_*=a/(a+mu)=.52371901428..., let t=floor(lambda L), and set h=mu*t+z sigma_+ sqrt(t)+o(sqrt(t)), fixed z real. Let tau be the first physical time T^tau(n)/n>=exp(h). On E={tau<=t}, let D be the first number of additional steps after tau such that T^(tau+D)(n)<n; if none exists D=+infty. Then conditioned on E,
 ((tau-h/mu)/sqrt(h), (D-h/a)/sqrt(h))
 converges jointly in law to (sigma_+/mu^(3/2) Z_+, sigma_-/a^(3/2) Z_-),
where Z_+ is standard normal conditioned on Z_+<=-z and Z_- is independent standard normal. In particular for any fixed lambda' with lambda(1+mu/a)<lambda'<1,
 P(tau+D<=lambda' L | E) -> 1.
The rare event mass is P(E)~K Phi(-z)e^-h from the previous theorem. Thus these are actual integer seeds certified to descend *after the exceptional ascending crossing*. No claim is made on all seeds or on the trajectory after the controlled return.

## 1. Independent-walk ascent: time and overshoot jointly
For the fair two-multiplier walk W_j and its log S_j, tilt by W_j under the measure Q, so log drift is +mu. Let tau_h=inf{j:S_j>h}. The original probability measure stopped at tau_h weights the Q path by e^-h e^-R_h with R_h=S_tau_h-h in [0,ln(3/2)]. The previous proof actually gives the joint limit
 ((tau_h-h/mu)/(sigma_+ sqrt(h)/mu^(3/2)), R_h) under Q -> (Z,R),
independent, with Z normal and R the equilibrium ladder-height excess. Here are the details of the extension. For any fixed x use the deterministic time t_x=h/mu+x sigma_+ sqrt(h)/mu^(3/2)+O(1). Reversed-increment tightness of max S_j-S_(t_x) and the ordinary CLT give Q(tau_h<=t_x)->Phi(x). For a bounded continuous test f of R_h, stop first at h-h^(1/4). The remaining distance lies in [h^(1/4)-ln(3/2),h^(1/4)], hence its overshoot distribution tends uniformly to that of R by the nonarithmetic renewal theorem used in the earlier proof. The additional time is <=h^(3/8) with probability 1-o(1) (positive drift and Chebyshev), uniformly in the lower overshoot. The lower crossing time falls within h^(3/8) of any given t_x with probability o(1), by the same CLT. Thus E_Q[f(R_h)1{tau_h<=t_x}]->E f(R) Phi(x). This proves the joint limit. Since R_h is uniformly bounded, reweighting by e^-R_h and conditioning on tau_h<=t leaves the normalized time truncated at -z, independent of the overshoot whose law is now weighted by e^-R/K. The equilibrium excess has no atom at zero (it is the residual life of a positive bounded ladder increment). In particular, arbitrarily small overshoot bands have vanishing conditional mass.

## 2. Independent-walk return: fresh downward shore
In the original fair law, the bits after the first ascent are independent of the stopped ascent, even conditional on tau_h<=t (an event determined by the stopped prefix). The future log walk has drift -a and variance sigma_-². Starting from level h+R_h, its first time D to go below zero is the positive-drift hitting problem for the negated fresh log walk at level h+R_h. The same inverse CLT via reversed-increment tightness gives (D-h/a)/sqrt(h) -> sigma_-/a^(3/2) Z_- uniformly over bounded R_h. This follows directly by sandwiching thresholds h and h+b, which have identical normalized limits. It is therefore asymptotically independent of the truncated ascent time, giving the displayed joint law under the rare ascent condition.

Equivalently, at total time floor(h(1/mu+1/a)+s sqrt(h)) the conditional probability of returning is the convolution CDF
 Pr(sigma_+/mu^(3/2) Z_+ + sigma_-/a^(3/2) Z_- <= s).
It tends to one at larger linear time scales. The independent two-shore variance contribution is a real return clock, not the variance of one long tilted path.

## 3. Physical transfer and why the height fence is sharp for this argument

Choose a fixed lambda' strictly between lambda(1+mu/a) and 1. We may inspect the entire deterministic prefix of length t'=floor(lambda' L). Every actual state is >= M2^-t' so the cumulative correction between true log ratio and its parity-product log is uniformly nonnegative and O(t'2^t'/M)=eta_M→0. Every parity word of length t' occurs with uniformly relative frequencies 2^-t'(1+O(2^t'/M)); hence even the exponentially rare conditional probabilities compare multiplicatively.

The physical first ascent lies between the parity first passages at h-eta_M and h. Except on an o(1) fraction of the rare ascent population, these are the same time: at the lower passage an overshoot >2eta_M suffices, and conditional overshoot mass in [0,2eta_M] tends to zero by section 1 (bound first by fixed epsilon, then epsilon→0). The strict and non-strict threshold conventions are also covered by that sandwich. The two rare-event probabilities have the same relative asymptotic K Phi(-z)e^-h, so conditioning on the physical event differs from conditioning on the parity event by o(1) in total variation *after conditioning*. For return, after their common first ascent the actual time lies between proxy hitting times below log level 0 and below -eta_M; their limit is the same uniformly over the bounded ascent overshoot because the level difference is o(1). All these comparisons can be made using paths stopped at t'. The ideal return is within t' with conditional probability tending to one since mean total time is h(1/mu+1/a)=(lambda(1+mu/a)+o(1))L and fluctuations O(sqrt L). Consequently finite parity data suffice and no unknown parity after that time is invoked.

If lambda>=lambda_* the natural combined ascent/return clock reaches or exceeds the full initial residue budget L. That is a limitation of this construction, not evidence of a failure to descend. Proving a return at later times for such rare peaks requires additional arithmetic transport. The threshold is also distinct from the earlier late-height clock conditioned on typical uniform roots.

## Archive bridges
- [Torus helix and inverse orientation](https://github.com/eliottcassidy2000/math/commit/b23356da6ab60b50e3e2e0591187e224725483d1): the ascent and return use different probability laws; reversing the sign of the log walk only makes the fresh return a positive-drift hitting problem, not a replay of the ascent.
- [Two-odd folding identity](https://github.com/eliottcassidy2000/math/commit/0f53346c4145e443efa867d95592c39036415ae0): retaining separate phase coordinates before recombining them motivates the conditional convolution, rather than imposing one average count.
- [Band-law refutation at N=31](https://github.com/eliottcassidy2000/math/commit/5b4ab97be70bba7a9b2f1231fb053a1770972221): a finite-band proof must state the exit fence; here the genuine dyadic budget is lambda_*, not an extrapolated all-height bound.
