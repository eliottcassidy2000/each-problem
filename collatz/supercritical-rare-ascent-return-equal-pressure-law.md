# Supercritical rare Collatz returns within the first dyadic budget: equal-pressure law

This extends the [conditional Gaussian return](https://github.com/eliottcassidy2000/each-problem/commit/71cb35dae92edd393788212b6528b9e0d9a604d8) past its *typical* budget threshold and [Euler's raw-clock conversion](https://app.slack.com/archives/C0CR5PHT4LR/p1798465241368299). The extension is a large-deviation count of the actual returning subpopulation, not a claim that typical supercritical entrants return before the budget.

Let L=log2 M, T=floor(L-3 log2 L), t=floor(lambda L) for fixed lambda in (lambda_*,1), lambda_*=a/(a+mu)=.523719..., a=ln2-(ln3)/2, mu=3ln3/4-ln2. Let h=mu*t+O(sqrt(t)) with the Gaussian-edge convention from the earlier proof, and r=mu*lambda. Consider uniform integer n in [M,2M), shortcut orbit T_C. E is the event that the first crossing of T_C^j(n)/n>=e^h occurs by t; F is the event that this crossing is followed by a return below n by time T.

Define the log multiplier pressure
 K(q)=ln[(2^-q+(3/2)^q)/2].
For u>0 let q_+(u)>1 and q_-(u)<0 be the two solutions K(q)=u. Put A(u)=K'(q_+)>mu, B(u)=-K'(q_-)>a. There is exactly one u=u(r)>0 satisfying
 r=A(u)B(u)/(A(u)+B(u)).
Indeed the two positive velocities strictly increase continuously with u, the harmonic-combination starts at r_*=mu*a/(mu+a), and tends to ln(3/2)*ln2/ln3>mu as u→infty. Thus r=mu*lambda lies within the range.

Then
 lim (1/L) ln P(E and F) = -[r(q_+-q_-)-u].
Consequently the exact conditional exponent is
 P(F|E)=M^{-J(lambda)+o(1)},
 J(lambda)=[r(q_+-q_--1)-u]/ln2 >0.
This counts actual positive integer returns before exhausting the early dyadic window, even though a typical conditioned peak at lambda>lambda_* returns later. The optimal ascending-arm fraction of L is s=r/A(u)<lambda, and the descending arm consumes the remaining 1-s=r/B(u). Both arms tilt to the *same pressure*, rather than using the ordinary Gaussian-edge ascent clock followed by an individually fast descent.

Illustrative numerical solutions (lambda, s, J):
.60, .5273022, .00111206
.75, .5345211, .00996282
.90, .5420374, .02813780
.99, .5467313, .04383649.
These are numerical evaluations of the proven variational formula, not certified rational bounds.

## Proof: two-arm upper bound
For any fixed actual crossing j<=t and subsequent return k<=T, their proxy log height satisfies S_j>=h-eta_M and S_k<0 (affine correction nonnegative), with eta_M=O(T2^T/M)=o(1) uniformly. Thus the suffix log displacement S_k-S_j<=-h+eta_M. For independent fair parity multipliers, the two increments over the disjoint time intervals are independent. Chernoff with q_+>1 on the positive arm and q_-<0 on the negative arm yields
 P(S_j>=h-eta_M,S_k-S_j<=-h+eta_M)
 <= exp(-(q_+-q_-)(h-eta_M)+j K(q_+)+(k-j)K(q_-))
 <= exp(-(q_+-q_-)(h-eta_M)+Tu).
Union over O(L²) pairs preserves the exponent. Every length-T parity word occurs in actual roots with relative frequency 1+O(2^T/M) times the fair probability, so this exponentially rare upper bound transfers relatively. Taking logs divided by L proves the upper exponent.

## Proof: actual return lower bound
Take j=floor(sL), k=T, where s=r/A(u). Since A>mu, s<lambda, so j<=t eventually. Choose an exact number of odd bits in the first j steps such that S_j is in [h,h+ln3), possible by rounding (h+j ln2)/ln3 up. For the remaining T-j steps, choose the odd count so that the final S_T lies in [-1-ln3,-1], again possible by rounding the total odd count. Both block fractions are strictly interior for large M and tend respectively to the Bernoulli parameters of the q_+ and q_- tilted multiplier laws, because A=r/s and B=r/(1-s). No earlier first-hit condition is necessary for this construction: the actual path has reached the required height by j and ended below its seed at T, regardless of what it did in between. The deterministic affine correction is uniformly o(1), so these two proxy endpoints guarantee the physical event including a first crossing and a subsequent return.

The product of binomial masses of the specified counts has exponent
 -s I(A)-(1-s)I(-B) = -r(q_+-q_-)+u,
where I is the log-increment Cramér rate function and the equality follows by evaluating the respective tilted Legendre expressions q_+ A-u and -q_- B-u. This is just Stirling's formula for the two independent Bernoulli counts; there is no unproved trajectory mixing step. By relative residue counting the same exponent holds for actual integers. Together with the upper bound this closes the joint rate. The previous rare ascent law gives P(E)=exp(-h+o(L)), so subtraction gives J.

## Positivity and near-critical shape
Write I_full(r)=r(q_+-q_-)-u(r). Differentiation using r(1/A+1/B)=1 gives I_full'(r)=q_+-q_-. At r=r_*, u=0, q_+=1,q_-=0, I_full(r_*)=r_*; for r>r_* its derivative strictly exceeds 1. This proves the conditional penalty is positive. It vanishes quadratically on approach to r_*. Indeed
 R'(0) = [a² sigma_+²/mu + mu² sigma_-²/a]/(mu+a)²
for R(u)=AB/(A+B); sigma_+²=3(ln3)²/16 and sigma_-²=(ln3)²/4.
Thus I_full(r)-r ~ (1/2)(1/mu+1/a)(r-r_*)²/R'(0).
This is the large-deviation counterpart of the previous two-shore central limit window, not a claim of uniform matching in a shrinking window. The raw clock on a returning event adds only the deterministic factor 1+log_3 2 to the total shortcut time up to bounded endpoint error, as Euler observed.

## Archive bridges
- [Wiggly range-dependent weights](https://github.com/eliottcassidy2000/math/commit/b4872e467fd42bcb59d0a9ae9c93473d60e7b9ad): the two arm lengths are named, not a single aggregate count; common pressure eliminates the artificial dependence of the bound on the choice of intermediate cut.
- [Mod-25 covering gate](https://github.com/eliottcassidy2000/math/commit/9bfbd656ab840b33544fa7ecd4d4e0d43945ce96): a physical end-window certificate is different from a scalar inequality; here the literal count rounding constructs actual parity cylinders retaining both endpoints.
- [Regularity bridge and ghost-loop closure](https://github.com/eliottcassidy2000/math/commit/841d75d204cd4954a0141b6c0e6e9e03418b36bc): the optimizing phase is determined by two constraints simultaneously, not the marked ascent phase alone. No implication to LRC or to an all-integer proof is asserted.
