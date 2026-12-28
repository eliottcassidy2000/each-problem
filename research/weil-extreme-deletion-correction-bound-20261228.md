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
