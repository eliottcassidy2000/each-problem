# SCC boundary expansion under Hamilton-power bias

For the uniform labeled tournament let H denote the Hamilton path count. Weight tournaments by H^θ with any fixed real θ>=0. For θ=1 this is exactly the fixed-spine chart for every isomorphism-invariant observable: average the conditional law of a uniform tournament containing a designated directed spanning path over all n! choices. The density of the mixture relative to uniform is H/EH; all choices give the same invariant law by relabeling. In particular the [fixed-spine SCC expansion](https://github.com/eliottcassidy2000/proven-conjectures/commit/02d6634112764c9cf14d614dc551f65060270809) already applies literally, not just asymptotically.

The higher powers do change the probability of small terminal SCCs. Set
    b_n=(1/n!) sum_T H(T)^θ,    a_n=(1/n!) sum_{T strong} H(T)^θ,
with b_0=1 and the usual one-site strong convention. The SCCs are uniquely ordered, H multiplies, and assigning labeled sites to ordered blocks gives the multinomial that the n! removes. Hence B=1/(1-A) as formal series. For fixed J>=1,

    a_n/b_n = 1 + sum_{j=1}^J [z^j]B(z)^(-2) * b_(n-j)/b_n
              + O_(θ,J)(n^((1-θ)(J+1)) 2^(-(J+1)n)).

In particular the nonstrong probability is asymptotic to **2^(θ+2-n) n^(1-θ)**. The first term is exact up to the smaller-scale terms with ratios b_(n-1)/b_n left in place. This is not the distribution on uniform unlabeled isomorphism types.

## The moment control needed for the giant-block estimate

Write c_n=E[(H/EH)^θ], and EH=n!2^(-(n-1)), so
    b_n=(n!)^(θ-1) * 2^[binom(n,2)-θ(n-1)] * c_n.

For integer m>=1, the normalized mth moment is at most exp(m(m-1)/2). Expand H^m over m independent uniform named spines. Conflicting orientations contribute zero. For a consistent union of i existing spines the next spine contributes the weight 2^R, where R is the number of its arcs already in that union. Expand this weight over included arc subsets. A k-arc subset compatible with a spine has distinct tails and consists of disjoint oriented paths. The union has at most i outgoing arcs from each site, so at most binomial(n,k)i^k such subsets. The probability that a new uniform spine contains any specified one is exactly (n-k)!/n!, by contracting its oriented paths. The weighted conditional sum is at most sum i^k/k! <= exp(i), proving the bound inductively. This holds uniformly in n and gives higher moment bounds at any fixed real power. The [relative variance O(1/n)](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and uniform integrability give c_n→1; positivity handles the finitely many small n, so c_n is uniformly bounded above and away from zero.

## Controlling the omitted SCC compositions

Expand 1-1/B as signed ordered compositions. A unique part n-j contributes exactly b_(n-j)[z^j]B^-2. For other terms use the absolute normalized weight bound D^ell times 2^(-sum_{i<k} n_i n_k) times the multinomial coefficient of the part sizes raised to 1-θ, for ell parts; D depends only on θ. With a giant part n-j>n/2 the exponential cost is at least j(n-j), there are at most (j+1)2^j compositions, ell<=j+1, and the multinomial factor without its power is at most n^j. For any fixed j it is Θ_j(n^j), so the most significant omitted j=J+1 has the asserted bound, including when θ>1. For j above a sufficiently large fixed multiple of J+1, use j(n-j)>=jn/2 and the crude n^[max(1-θ,0)j]; this tail is exponentially smaller. Compositions without a giant part have pair cost at least n²/4, while at most a factorial multinomial factor and exponentially many compositions are allowed. This proves the expansion with no analytic convergence assumption on B. Finally [z]B^-2=-2 and b_(n-1)/b_n=2^(θ+1-n)n^(1-θ)c_(n-1)/c_n.

Archive lenses: [complementary six-site supports](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) distinguish disjointness from aggregate counts; [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) keep the actual spine orientation; [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) is the single-site defect at the head of the SCC expansion. The ratio theorem concerns fixed θ, not a tilt growing with n and not an extremal Hamilton count.
