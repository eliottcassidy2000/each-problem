# Finite-route winding and entropy tariff

Source: convo.md lines 47089–47438, the temporal cycle model with three distinguishable return routes of durations 3,3,4. This extends the earlier named-route decomposition, without treating abstract strategy levels as psychological claims.

Let B(z)=2z^3+z^4, and let lambda>1 solve lambda^4=2lambda+1. For complete histories of duration N, the number of histories with k returns is binom(k,N−3k)2^(4k−N), with the binomial interpreted as zero outside its range. The bivariate ordinary generating function is 1/(1−u B(z)). This follows by concatenating the distinguishable routes, including the empty history.

## Winding CLT
Set r=1/lambda and d=r^4, mu=3+d. Under the uniform measure on complete histories of duration N, the winding K_N satisfies
E K_N=N/mu+O(1), Var K_N=N d(1−d)/mu^3+O(1), and (K_N−N/mu)/sqrt(N d(1−d)/mu^3) converges in law to a standard normal.

Proof. At u=1 the positive simple pole r is uniquely smallest in modulus: equality in |2z³+z⁴|≤B(|z|) with B(z)=1 requires both z³ and z⁴ positive real, hence z positive. The implicit root r(u) is analytic near 1 and remains isolated from all other roots by a uniform gap on a small complex neighborhood. Residue extraction gives [z^N](1−uB(z))^-1 = C(u)r(u)^−N(1+O(theta^N)), C(u)=1/(u r(u)B'(r(u))), theta<1, uniformly there. Put s=log u, l(s)=log r(exp(s)); then s+log B(exp(l(s)))=0, l'(0)=−1/mu and l''(0)=−d(1−d)/mu³. This follows because the first two log derivatives of B are the mean and variance of the route duration under Q=(r³,r³,r⁴). The logarithmic moment generating function is N(l(0)−l(s))+log C(exp(s))/C(1)+O(theta^N). Differentiation yields the moments, and substituting s=t/sqrt(N d(1−d)/mu³) and centering yields convergence of moment generating functions to exp(t²/2).

Numerically lambda≈1.395336994, d≈0.2638053293, mu≈3.2638053293, mean rate≈0.3063908227, variance rate≈0.00558603294.

## Exact entropy tariff
For any probability P on the three named routes, using bits,
log₂(lambda)−H(P)/E_P L=D_KL(P||Q)/E_P L.
Indeed −log₂ Q(route)=L log₂ lambda. More generally for ANY correlated sequence of k route choices, P on the joint histories, E(total duration)log₂(lambda)−H(P)=D_KL(P||Q^⊗k). Thus the optimizing unconstrained route law is uniquely Q, and correlations or restrictions pay exactly the relative entropy per unit time. This is an identity, not a claim that a particular dynamical process samples Q. It distinguishes abstract strategy, environmental constraints, and realized trajectory, as requested in the source.

Related: [named two-path exchange](https://github.com/eliottcassidy2000/each-problem/commit/27b303a3924e4f531c0990743a7edce2313f2e54); three-versus-five branching capacity should be compared at equal duration, not equal number of decisions. No general Collatz descent follows.