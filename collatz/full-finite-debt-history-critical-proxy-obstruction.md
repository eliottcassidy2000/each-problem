# Full finite debt history does not beat the critical running-minimum proxy

2026-12-30. Follow-up to [price moment phase diagram](https://github.com/eliottcassidy2000/each-problem/commit/7aa6485e6fc9fafc4abb5bb93fe721304e55c394). Exact finite-word statement and an upper proxy for physical debt price; not a lower bound for unknown escaping seeds.

Let S_t=t-(log_2 3) O_t on length-L shortcut words, M_L=max_{t<=L} S_t and

    F_L=(sum_{t=0}^L 2^S_t)^(-1).

From the [exact odd debt series](https://github.com/eliottcassidy2000/each-problem/commit/cd817fae911608ae6251d313d88d6bf2b82baccc), physical escaping odd starts satisfy p(a)<=6 F_L(a). Indeed between successive odd times t_j,t_{j+1}, after the odd step all subsequent intermediate steps are even; 2^S_{t_j+i} for 1<=i<=t_{j+1}-t_j grows geometrically by 2, with sum <2*2^S_{t_{j+1}}. Sum through the next odd after L (and include t=0), then sum of full-time factors <=2 sum_j 2^S_{t_j}=6 d(a). In particular F_L retains the whole finite history, not just a single extremal date.

Write q=log_3 2, u_c=log(q/(1-q))/log 3=.488077..., beta=H_2(q), r=2^(beta-1). For every fixed u>u_c,

    E_uniform[F_L^u] = Theta(r^L L^(-3/2)).

Equivalently on [2^L,2^(L+1)) the full finite-history proxy has the same exact-order moment 2^(beta*L)/L^(3/2) as the running minimum. Thus merely including every term of the finite debt series up to bit-length does not improve either the critical exponent or the polynomial saving. It does not rule out improving the actual infinite-history price.

## Proof
F_L<=2^(-M_L), so the upper bound is the preceding phase-diagram theorem.

Tilt to Bernoulli(q), so S has centered bounded increments. Put theta=log_2 3 and let A={M_L=0, -theta<=S_L<=0}. By the cyclic rotation argument and the tilted binomial local estimate in the preceding proof, Pr_q(A)>=c(L+1)^(-3/2). Also use its two-boundary estimate, with harmless (n+1) for short blocks:

    Pr_q(M_n<=a, M_n-S_n<=b)
       <= C(a+1)(b+1)(a+b+1)/(n+1)^(3/2).

Fix a date t and h>=0 integer. On A and S_t in [-h-1,-h], the first block of length t has max 0 and drawdown at most h+1. The second independent block of length L-t, measured from S_t, has max <=h+1 and drawdown <=theta: its absolute endpoint is S_L>=-theta while all absolute intermediate values are <=0. Hence the intersection probability is <=C'(h+2)^4/((t+1)(L-t+1))^(3/2). Inclusion of endpoints h=0 and overlaps at integer boundaries only increases an upper bound. Multiplying by 2^(-h) and summing over h gives

    E_q[2^S_t 1_A] <= C'' / ((t+1)(L-t+1))^(3/2).

Sum over t. Split at L/2 to see that the convolution is O((L+1)^(-3/2)). Therefore E_q[sum_t 2^S_t | A] <= C_0, uniformly in L. By Markov, a subset A' of at least half the measure of A has sum_t 2^S_t <=2 C_0. On A' the proxy F_L is bounded below by a positive constant. Under the uniform law, the Radon-Nikodym factor relative to the tilted law is r^L exp(u_c log(2) S_L), between r^L exp(-u_c log(2) theta) and r^L on A. This proves the matching lower bound, for every fixed u>0; combined with the upper bound for u>u_c it gives the claimed exact order.

All statements about words transfer exactly to complete physical dyadic shells by the shortcut parity-word bijection. The tilted bridge paths carry bounded exponential occupation near the wall; their contribution survives even when the entire finite prefix, not just its record, is charged.

## Consequence for the remaining proof obligation
The actual inverse-arrival lower bound is on unweighted linear price. The finite-history replacement still requires the spatial discount beta at u=1. A proposed proof that only exchanges max for sum through the same bit-length horizon cannot remove it: the proxy itself has a matching lower bound. The useful next lever must retain a later physical horizon, shared endpoint information, or a genuine transfer to marked terminal prices. This limitation agrees with [the peer's integral-one inverse-return obstruction](https://github.com/eliottcassidy2000/each-problem/commit/697ecbadab2350cd422237771596c42ef18aa2b6), not with any claim that Collatz is impossible to prove.

Archive lenses: [stopped affine seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-collatz-mod-nine-seam-first-hit-affine-martingale-descent-density.md), [two-rail first-hit joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [thirteen landing joint budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-missed-phase-first-thirteen-joint-budget-under-277-per-ten-thousand.md).
