# Sequential lognormal limit of the fixed-apex endpoint product

Follow-up to [S530b fixed-apex theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/1897a8aa1f6fc42488a10bcf3c0ad7fe6ebe7ea6). That proved the fixed-k, m→infinity normalized Hamilton limit k!FG, where F,G are independent endpoint functionals, E F=2^-k and E F²=4^-k A_k with A_k→exp(1/2). We now identify the full distribution in the subsequent k→infinity limit, not just its variance.

## Theorem

With iid fair port arcs and arbitrary fixed apex core, take m→infinity first for each k. Divide H by its leading mean (k+1)^m k!4^-k. As k→infinity the resulting limiting variables converge in distribution to

    exp(N(-1/2,1)).

The one-end mean-normalized functional Y_k=2^k F converges to exp(N(-1/4,1/2)). Thus e−1 is exactly the squared coefficient of variation of the sequential limiting Hamilton distribution.

## 1. Removing first-occurrence dependence in L²

Write q=k+1, w_i=q^-1(1-q^-1)^(i-1), the marginal distribution of a designated label's first occurrence I_a. Let B_{a,i} be mutually independent fair Bernoulli port bits. Then

    Y_k=E_label product_{a=1}^k 2B_{a,I_a},
    P_k=product_{a=1}^k U_a,
    U_a=sum_{i>=1} w_i (2B_{a,i}).

P_k is the independent-row marginal approximation, not asserted to be exactly Y_k at any finite k. We will show E(Y_k-P_k)²→0.

The prior moment theorem gives E Y_k²=A_k→exp(1/2). The U_a are independent, E U_a=1 and Var U_a=Σ w_i²=1/(2q-1), so E P_k²=(1+1/(2q-1))^k→exp(1/2).

For the cross moment, direct row averaging gives E[(2B_{a,i})U_a]=1+w_i. Thus

    E[Y_k P_k]=E_label product_a(1+w_{I_a})
             =sum_{r=0}^k binom(k,r) E product_{a=1}^r w_{I_a}.

For fixed r, the first occurrence vector (I_a/q) converges to r independent Exp(1) variables. Indeed the joint survival probability at thresholds floor(qt_a) is a product over successive time segments of (1-h/q)^(segment length), with h the number of labels still prohibited. Its limit is exp(-sum t_a), since each label is prohibited for its own threshold duration. Since q w_{I_a} converges jointly to exp(-Exp(1)) and these factors are bounded by one, q^r E product w_{I_a}→2^-r. The rth binomial term tends to (1/2)^r/r!, and is bounded by 1/r! for every k, so dominated summation yields E[Y_k P_k]→exp(1/2).

The three matching second moments prove the required L² difference. This addresses a moment-indeterminacy issue: the result does not merely identify the moments of a lognormal.

## 2. Triangular log CLT for P_k

Write U_a=1+X_a, with X_a a weighted sum of independent fair Rademacher variables, Var X_a=s_k²=1/(2q-1) and E X_a⁴≤3s_k⁴. The U_a are strictly positive almost surely (infinitely many positive Bernoulli weights). The independent rows form a triangular array. We have k s_k²→1/2, k E X_a⁴→0, hence Σ_a X_a⇒N(0,1/2) by Lyapunov. Also Σ_a X_a²→1/2 in L² since the sum of variances is <=3k s_k⁴→0.

With probability tending to one all |X_a|<=1/2, by the fourth-moment union bound. On that event

    log P_k=Σ X_a - (1/2)Σ X_a²+O(Σ |X_a|³).

The error tends to zero in probability because its expectation is at most 3^(3/4)k s_k³→0. Thus log P_k⇒N(-1/4,1/2). By continuity P_k⇒exp(N(-1/4,1/2)); the L² approximation gives the same weak limit for Y_k.

The two endpoint variables are independent in the already-established fixed-k base limit, so their product converges to exp(N(-1/2,1)). This proves the sequential limit. No simultaneous growing-k,m claim follows; the two-end error must be re-priced relative to the leading mean before such an extrapolation.

## Connections

[Exact fixed-apex variance](https://github.com/eliottcassidy2000/proven-conjectures/commit/1897a8aa1f6fc42488a10bcf3c0ad7fe6ebe7ea6), the [one-apex binary observer](https://github.com/eliottcassidy2000/proven-conjectures/commit/ad217bbe80ec07bc7137a72dcd2d02965862642b), and [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) emphasize different scales. Here the actual row dependence is removed by an L² cross-moment comparison, not by assuming pairwise independence or matching moments alone. This lognormal limit is distinct from the already published e Hamilton asymptotic ratio for regular quasirandom boards.

Independent cubic_solubility audit verified the fixed-r joint survival law, bounded cross-moment expansion, L² approximation, fourth-moment bounds, logarithmic CLT, and the sequential-product limit. Scoped result; no general Hamilton extremum or all-tournament limit.
