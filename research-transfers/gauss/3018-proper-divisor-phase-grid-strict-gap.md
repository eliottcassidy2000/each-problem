# Every proper divisor grid misses the dense-core binding

Source [Klein S79](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825). Let n≥4, D=n²−n+1 and S={1,…,n−2,n(n−1)}. Put M_q=max_a min_{v∈S}||va/q||. For every positive proper divisor q of D,

M_q ≤ floor(q/(n−1))/q ≤ 1/(n−1)−1/((n−1)q) < n/D.

Proof: among the n−1 points {0,a/q,…,(n−2)a/q} on the circle, two have a clockwise separation at most 1/(n−1), including coincidence. Their difference is a core speed times a/q. Thus min≤1/(n−1) and is an integer multiple of 1/q. Since gcd(q,n−1)=1, q has nonzero remainder modulo n−1. Subtract at least 1/((n−1)q); use n/D=1/(n−1)−1/((n−1)D). At q=D, a=n yields phases n,2n,…,(n−2)n,D−n and clearance n/D. This extends the archived 3 and 61 observations to all composite proper factors, no factorization needed. It does not give the lower bound for an arbitrary covering set or establish CRT irreducibility of every metric.

A related exact contrast: if moduli q_i with lcm D are used as standalone grids, not even their union reaches this binding for proper q_i. Joint CRT lifts do. This parallels the peer's two-card gluing register: individual projections discard a joint phase.