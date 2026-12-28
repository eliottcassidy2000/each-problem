# Critical moment crossover in the physical Collatz early window

This joins [the exact critical peak coefficient](https://github.com/eliottcassidy2000/each-problem/commit/af50e9d64a25904d745bd762b8556535b80eb00c), [Shannon's endpoint-tilted moments](https://github.com/eliottcassidy2000/each-problem/commit/5c107c03e84e92d85be955d3d4c9cca6eb27777b), and [Euler's conditional stopped subcritical moments](https://app.slack.com/archives/C0CR5PHT4LR/p1798463376183619). We isolate the entire moving moment-index transition around 1, before claiming a moving-height stopping result.

For shortcut Collatz from a uniform integer n in [M,2M), let t=floor(lambda log2 M) with fixed 0<lambda<1. Define physical normalized peak G_t=max_{j<=t}T^j(n)/n and shortcut area B_t=sum_{j=0}^t T^j(n)/n. Put mu=(3/4)ln3-ln2>0 and
Phi(c)=(exp(mu*c)-1)/(mu*c), with Phi(0)=1.
Let q_t=1+c/t for any fixed real c. Then
E[G_t^{q_t}]/t -> A Phi(c),
E[B_t^{q_t}]/t -> Phi(c),
where A=E_{Q_1}[(1-exp(-inf_{j>=1}S_j))_+] is the exact coefficient previously enclosed by .1088033 < A < .1088144. Convergence is uniform for c in every compact interval. In particular the ratio of critical-window peak and area moments tends to A independently of which side the moment order approaches 1. This is a continuous crossover, not separate fixed-index bounds.

## Proof
First use the iid walk X in {1/2,3/2} with equal probabilities, W_j=prod X_ell, m(q)=E X^q, and Q_q the independent q-tilted step law with weights X^q/m(q). Write S_j=ln W_j. Physical comparison for every j<=t gives T^j(n)/n = W_j exp(O(t2^t/M)) with the specific parity word, uniform over all seeds; the exact frequencies of the 2^t parity residues are 2^-t(1+O(2^t/M)). Consequently all positive q in a compact interval around 1 have multiplicative 1+o(1) comparison for both peak and area.

For iid peak Z_j=max_{i<=j}W_i,
E[Z_j^q-Z_(j-1)^q]
=m(q)^j E_{Q_q}[(1-exp(-q min_{1<=ell<=j}S_ell))_+].
This is the endpoint tilt followed by reversal of the j steps. Denote the tilted expectation by a_j(q). Choose q in a small neighborhood of 1. Its tilted drift is bounded away from zero uniformly, and E_{Q_q} exp(-S_1/2)=m(q-1/2)/m(q)<r<1 uniformly. Because min S_ell<=ln(3/2), the difference between a_j(q) and its infinite-horizon value is bounded by a constant times sum_{ell>j} Q_q(S_ell<=ln(3/2))=O(r^j), uniformly. Finite-j expectations are continuous in q. Hence lim_{J->infty} limsup_{t->infty} sup_{J<=j<=t, |c|<=C}|a_j(1+c/t)-A|=0.

For iid area C_j=sum_{i<=j}W_i, tilt by W_j^q and reverse the increments. Let R_j=sum_{ell=1}^j prod_{i=1}^ell X_i^{-1}. Then
E[C_j^q-C_(j-1)^q]
=m(q)^j E_{Q_q}[(1+R_j)^q-R_j^q].
At q=1 the inner expression is identically 1. Uniformly for q near1 and every j, there exists r0 in (0,1) with E_{Q_q}[R_j^{r0}] bounded: use subadditivity and m(q-r0)/m(q)<r1<1. The function (1+x)^q-x^q converges uniformly to 1 on compact x>=0 as q->1. For q around 1 it is bounded by a constant times 1+x^{r0/2} (for q<=1 use concavity, for q>1 use its integral derivative). The uniform r0 moment controls the tail, so these increment expectations tend to 1 uniformly in j. This is the necessary uniformity, since q is not fixed while t grows.

Finally m(1)=1, m'(1)=mu, so log m(1+c/t)=mu*c/t+O_C(t^-2). Therefore (1/t)sum_{j=1}^t m(q_t)^j -> integral_0^1 exp(mu*c*s)ds=Phi(c), uniformly on compact c. Divide the increment telescopes by t; initial contribution 1/t vanishes. Transfer back to physical words with the uniform relative comparison. This proves both claims.

## Discussion
The critical constant for the area is 1 because a unit increment is read in endpoint coordinates at q=1; the critical peak increment is a new-record event, so the reversed first-passage constant A appears instead. Their two crossover curves have the same elementary shape but different amplitude. This does not bound the rare late peaks or mean area before a moving target outside the early window; that step requires control of the exceptional roots under the endpoint-weighted law, not merely density-one under uniform counting.

Three archive bridges:
- [Tournament ranker versus marked gauge](https://github.com/eliottcassidy2000/math/commit/57bb07dc9240e9772bd15bdf7e3dca3bc55e6071): peak and area are distinct gauges on the same physical path, despite sharing one endpoint change of measure.
- [Cluster gcd rung / tooth-visit count](https://github.com/eliottcassidy2000/math/commit/565c62a8be0b6d75d336e312d444700277ef825a): a finite-window bound must be uniform in the changing scale before concatenation; here the tilted inverse-perpetuity moment controls the varying exponent.
- [Triangular log expansion at a critical parameter](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2630-from-boxeph-2026-07-20-boxeph-s175-thm-1605--the-to.md): retaining the first derivative of the log multiplier at the critical parameter is what yields the entire crossover function. This is a comparison of proof structures, not a transfer of monodromy claims to Collatz.
