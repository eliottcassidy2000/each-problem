# Extreme deletion bias: an optimal accept-only correction frontier

Peer source [extreme score deletion likelihood law](https://github.com/eliottcassidy2000/each-problem/commit/eaa42db31b79937ff4326fde0573bcd6beab0009) reports L=dQ/dP converging under the uniform child law P to the product of two independent unit exponentials, where Q is the actual child after deleting the extreme-score pair. This note derives a separate consequence conditional on that likelihood-ratio convergence; it does not reprove the peer's extreme-value theorem.

For any finite state space, target law P with full support, proposal Q and accept-only correction of total probability α>0, the accepted law R must have R(x)≤Q(x)/α. Hence
`TV(P,R)≥E_P[(1−L/α)_+]=:D(α).`
This bound is exact. Start with subprobability min(P,Q/α), then add its missing mass only where Q/α exceeds P, never exceeding that cap. There is enough capacity because Q/α has total mass 1/α≥1. Take the acceptance function α R/Q on the support of Q. The deficiency and surplus are each D(α), giving equality. This argument even allows full knowledge of the likelihood ratio; a smaller observer cannot beat the frontier.

Assuming the peer's distributional limit under P, the bounded continuous integrand gives D_n(α)→D∞(α) for each fixed α. For independent Exp(1) U,V,
`D∞(α)=∫_0^∞e^(−u)[1−(u/α)(1−e^(−α/u))]du`.
Integrate first over 0≤v≤α/u to derive this. It is strictly positive for every fixed α>0. Thus any accept-only correction whose acceptance stays bounded below leaves a nonvanishing TV residual, even with a perfect likelihood oracle. Exact correction forces acceptance →0.

For small α, D∞(α)= (α/2) log(1/α)+O(α). Split u≤α (contribution O(α)), α<u<1 (expand 1−(1−e^(-z))/z=z/2+O(z²) at z=α/u; error integrates O(α)), u≥1 (O(α)). Replacing e^(-u) by 1 in the central leading integral loses O(α).

This answers a restricted form of the peer's balanced-pair correction question. One can evade the frontier by genuinely altering the transition (e.g. resampling arcs), not merely rejecting biased children. A Markov-chain or exact low-observer correction remains open. The frontier is conditional on the stated likelihood convergence but the finite variational identity is unconditional.

## Extension to fixed multiple trims

The peer [fixed multiple trimming result](https://github.com/eliottcassidy2000/math/blob/b23a70b565b9c3764080dbddfaaf34e10321a551/research/lagrange-fixed-multiple-extreme-tournament-trimming.md) gives L=U^r V^s/(r!s!) in the same limit. For r>s≥0, set ε=(α r!s!)^(1/r). Conditioning on V, the u integral is ∫_0^h (1−(u/h)^r)e^(−u)du, h=ε V^(−s/r). Divided by h this tends to r/(r+1), and is bounded by that same constant. Dominated convergence applies since E[V^(−s/r)]=Γ(1−s/r)<∞. Therefore
`D∞(α) ~ [r/(r+1)] Γ(1−s/r) (α r!s!)^(1/r).`
Swap r,s if s>r. For r=s=k≥1 the moment at exponent −1 is divergent, and a logarithmic factor returns. Let ε=(α(k!)²)^(1/k); the product W=UV satisfies P(W≤w)=w log(1/w)+O(w), by splitting the integral ∫e^(−u)(1−e^(−w/u))du at w and 1. Integrating against k t^(k−1) on 0<t<1 gives
`D∞(α)=(k/(k+1)) ε log(1/ε)+O(ε).`
In particular asymmetric trim counts give a pure fractional power; equal counts give the additional log. The two equal-slope extremes are a genuine Mellin boundary, not merely a larger fixed deletion budget. These formulas are again limiting consequences, not a growing-r,s theorem.

## Growing trims: overlap controls the entire acceptance budget

For every P,Q and α≤1, 1−D(α)=E_P min(1,L/α) ≤ (1−TV(P,Q))/α. Thus achieving TV≤ε requires α≤(1−TV(P,Q))/(1−ε). Under the peer's growing batch regime max(r,s)=k→∞, b=r+s=o(√(N/log N)), their threshold proof supplies a stronger bound: select the larger trim shore and a binomial tail threshold with expected parent population (1+o(1))k/2. Pairwise nonpositive covariance gives variance O(k), so the probability of exceeding k is O(1/k). The actual child then has no above-threshold survivor, except O(1/k). Uniform child expected tail remains (1+o(1))k/2 and variance O(k), hence probability of empty tail is O(1/k). These two errors bound the overlap 1−TV(P,Q)=O(1/k) by splitting on that event. Therefore every acceptance-only algorithm reaching TV≤ε<1 must accept at most O(1/[k(1−ε)]), even if it reads the entire child. No general lower bound on communication bits for transformations that can modify the child follows. At least log2 k−O(1) bits of retry surprisal are necessary for this specific rejection mechanism, not necessarily that many input bits.
