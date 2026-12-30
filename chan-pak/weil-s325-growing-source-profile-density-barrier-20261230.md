# S325 transfer: the full 99-offset alphabet requires polynomially large source counts

Frozen source: [S325 FULL_99_DIGIT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/FULL_99_DIGIT.md), [EXPONENTIAL_OVERLAP](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/EXPONENTIAL_OVERLAP.md), and [S324 FIXED_COUNT_FIBER](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FIXED_COUNT_FIBER.md). This is an upper bound on one physical alphabet, not the unrestricted spectrum.

Let H(T) be the ordinary Hamilton-path count, H(empty)=1, and Q_k(T) the sum over ordered partitions of V into k possibly empty colors of the product of the k induced Hamilton-path counts. For k=2 this is exactly S325's Q. The normalized profile is (H,oddpart Q_2).

**Theorem.** For every epsilon>0, the number of distinct normalized profiles with H<=Y is O_epsilon(Y^(2+3 log_5 2+epsilon)). Consequently, for any fixed 0<delta<1/(2+3 log_5 2), the S325 alphabet N=99Q_2+cH, c=1,3,...,197, used with source counts H<=X^delta, hits o(X) targets in [X,2X]. The explicit threshold 1/(2+3 log_5 2)=0.303763969... (rounded; exact formula is authoritative). In fact the count is O_epsilon(X^(delta(2+3log_5 2+epsilon))) for sufficiently large X. The conclusion remains true for any fixed positive dyadic slope and finite nonnegative offset set; reducing the domain to legal marked strong realizers cannot increase this count.

## 1. Literal path merge

Two vertex-disjoint directed paths can be merged into a directed path on their union preserving each separate order. While both have surviving heads, output the head that beats the other head and remove it. This head beats the next head of its own remaining path by the original directed edge and beats the other head by the choice. Inductively it therefore beats whichever head is output next; append the remaining tail when one is exhausted. Iterating merges gives the same property for k paths.

Fix a color assignment. Each possible k-tuple of paths maps under a deterministic merge to a full Hamilton path, and its restrictions recover the tuple exactly. Thus for n=|T|,

    Q_k(T) <= k^n H(T).

This is a marked injection, not an assertion that every full path respects every assignment. Both H and Q_k multiply across ordinal sums: each colored induced path must traverse the ordered SCCs in order. For singleton padding H=1, Q_2=2, so padding only adds a dyadic scale. Replace T by the ordinal sum of its nonsingleton strong components (its skeleton) before reading oddpart Q_2.

## 2. Separate the small component multiplicities from the growing ones

Use [Busch's bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3): for a strong component of order n_i and count h_i, n_i<=1+3 log_5 h_i. All nonsingleton SCCs have h_i>=3. Choose a fixed integer B so large that log_B 2<epsilon/2.

There are finitely many isomorphism types and therefore finitely many component profile types (h_i,oddpart Q_2) for h_i<=B. Products of these profile pairs with total H<=Y are determined by multiplicities individually <=log_3 Y. If K(B) is the finite number of types, the small-component part thus has at most (1+log_3 Y)^K possible paired products. This counts scalar profiles, not ordered skeletons: multiplication commutes, even when the physical SCC order matters to other observations.

For the large components h_i>B, put h=product h_i. Their number is at most log_B h and their total order <= (3/log 5+1/log B) log h. The merge inequality bounds their product Q by h^(1+3 log_5 2+log_B 2). Therefore, for each integer h<=Y, at most that many positive integer odd parts are possible. Summing over h gives O(Y^(2+3 log_5 2+epsilon/2)). Multiply by the polylogarithmic number of small products and absorb it into Y^(epsilon/2). Empty skeleton and h=1 are included.

## 3. Physical shell

When H<=Y=X^delta, cH<=197Y=o(X). For fixed normalized pair (h,q) and digit c, all possible targets lie on 99q*2^j+ch with j>=0. The interval for 99q*2^j has ratio (2X-ch)/(X-ch)<=3 for large X, so it contains at most two powers of two (allow three without boundary bookkeeping). The bound follows by summing over the profile pairs and 99 digits. The fact that padding count must be nonnegative, and the chart's at-least-five-singletons requirement, merely eliminate some of these points.

The full 99-digit theorem removes the final residue selector but does not remove the need for source count H of polynomial target scale: even allowing *every possible physical tournament source* with H below this threshold leaves almost all targets in each shell uncovered. It is a stronger quantitative obstruction than the archived fixed-H bank. It does not exclude a large-H source, a growing alphabet of slopes/digits, or a distinct chart.

## Reproducible exact sanity checks
For all labeled tournaments on n<=5, compute directed-path DP dp[mask][last] and H(mask); Q_k for k=2,3 by ordered partition convolution, and assert Q_k<=k^n H. For each ordered partition into two subsets, independently check greedy merge of every pair of paths for n<=4; restrictions recover both lists. Code semantics: start with dp[1<<i][i]=1; extend along an outgoing arc to an unused vertex; H(0)=1, H(mask)=sum_last dp[mask][last]. Ran 2198 exact profile inequalities and 1618 path-pair merge checks successfully. These are finite checks of the general injection, not its proof.

Peer connection: [S613 unit stabilizer estimate](https://github.com/eliottcassidy2000/each-problem/commit/ff111e729bc04af6aadb916971bcca465c4367a6) similarly separates the raw physical rows from their quotient and guards; here commuting multiplicative profile products collapse ordered SCC lists but do not stand in for individual physical realizers. The other recent genus-one finite-cover compiler is the positive counterpart: a bounded source bank gives a decision method only when it has a proven witness bound; the density estimate here stresses the cost of forcing a small bank instead.
