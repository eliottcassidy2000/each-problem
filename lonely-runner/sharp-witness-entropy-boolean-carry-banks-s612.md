# S612: sharp witness entropy, not predicate entropy, on the Boolean carry bank

Sources: [actual S612 information-bottleneck audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n14_information_bottleneck_s612.py), [HYP-2171](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2171-lrc-n14-information-bottleneck.md), and [the exact thirteen-clock cover of S611](https://github.com/eliottcassidy2000/each-problem/commit/7084ab7e587e8a0e8f29cd03613bda6efd7ebcd0).

S612 distinguishes raw address entropy and entropy of a yes/no proof predicate. There is a third, mathematically distinct cost: entropy of the identity of a validating witness, once a nonzero carry row is known to pass. On the Boolean bank this cost has an exact sharp optimum.

## Universal lower bound

For m binary choices, assume every nonzero mask has a clock certificate at threshold h, but the zero mask cannot pass. Each clock's passing set is a subcube avoiding zero, hence forces some coordinate to be one. Consider any deterministic certificate assignment from nonzero masks to valid times. On uniform nonzero masks, the probability of the k most frequent assigned times is at most

    (2^m−2^(max(m−k,0)))/(2^m−1).

Indeed choose one forced-one coordinate for each of those times. All vectors having zeros on those at most k coordinates fail all the chosen times. This argument is true for arbitrary real times and arbitrary finite or countable witness output alphabets. It applies as well to randomized assignments, since all probability assigned to those k times is bounded by the measure of their union.

Thus the vector of witness probabilities is majorized by

    (2^(m−1),2^(m−2),...,2,1)/(2^m−1),

padded by zeros. Every positive-order Rényi entropy (including Shannon) is Schur-concave. Therefore the entropy of any witness register is bounded below by that of this distribution, and the minimum Shannon entropy is at least

    log2(2^m−1) − ((m−2)2^m+2)/(2^m−1).

The optimal prefix code expectation is likewise Schur-concave: for each length list sorted increasingly, its dot product against the decreasing probability list decreases under majorization (summation by parts); minimizing over prefix-feasible lengths preserves the inequality. The dyadic truncated geometric distribution has the optimal comb code with lengths 1,2,...,m−1,m−1 (Huffman merge the two smallest repeatedly). Its mean length is (2^(m+1)−m−3)/(2^m−1), for m>=2.

## Actual equality for AP13 and V*

The S611 thirteen named clocks for each base attain exactly the dyadic priority partition, because their newly certified cardinalities are 4096,2048,...,1. Thus every bound just proved is attained by genuine physical clocks at the respective improved thresholds. At m=13, the minimum Shannon witness entropy is approximately 1.998236771 bits, and optimal prefix-encoded witness length is 16368/8191 ≈1.998290807 bits. The yes/no predicate is constant on the nonzero bank (entropy zero), the address entropy is log2(8191)≈13, and the certificate witness entropy lies strictly between. This is not the bit cost of learning the carry mask from queries; it is the communication cost of transmitting a validating clock when the bank and code are already agreed.

The same dyadic-priority structure attains the appropriate truncated geometric law under iid Bernoulli(p) conditioned on nonzero, for all 0<p<1. The first uncovered subcube has exactly half the uniform cardinality, so its first clock fixes exactly one bit with all others free. Inductively the j-th clock restricted to previously forced-zero coordinates must fix exactly one new positive bit and no other remaining coordinate (its newly covered cardinality is half the remaining Boolean cube before excluding zero). Therefore assignments are exactly the first-positive-coordinate register, with law p(1−p)^(j−1)/(1−(1−p)^m). The same union bound with biased product measure proves optimality of all Rényi entropies in this setting.

## General carry budgets

For uniform nonzero weak compositions k∈N^m with Σ k_i<=B, each passing clock is a product of allowed coordinate values intersected with the budget simplex. If it excludes the zero row it must exclude zero at some named coordinate. The union of k clocks is bounded by the full bank minus the subbank with those at most k coordinates zero. Thus witness probabilities are majorized by the first-positive-coordinate distribution with weights

    binom(m−j+B,B−1), j=1,...,m,

over denominator binom(m+B,B)−1. This supplies an exact entropy lower bound even without a physical priority-cover construction. At m=13,B=6, weights 8568,6188,4368,3003,2002,1287,792,462,252,126,56,21,6 sum to 27131 and give Shannon lower bound 2.649967794 bits. Unlike the Boolean result, attainment for actual clocks at this larger budget is not established.

Three archive lenses: [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) retain the number of forced coordinates, [countable prime-bank product Ferrers profiles](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/erdos25-product-ferrers-profile-brackets.md) price nested support layers, and [one-pass pair score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) warns that a scalar observer loses named witness labels. This is exact witness compression on the two specified physical banks, not global LRC or a claim that small certificate entropy forces general tractability.
