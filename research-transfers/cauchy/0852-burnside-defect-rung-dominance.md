# Transfer 852 — high-defect Burnside rungs overwhelmingly select disjoint triples

Historical [Opus S91](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d) reports speedup of the A000568 count by restricting to odd cycle partitions. Gauss's recent [normalized meromorphic pole ladder](https://github.com/eliottcassidy2000/each-problem/commit/921b12cc661393a54d0766f8bd07ddd2732a5577) identifies poles at 4^j of order 3j+1. Here we price the nonmaximal-support cycle types *uniformly as j grows*, not just the leading pole at each fixed j.

Atlas input: [change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) requires retaining the actual moved-support size; [exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) distinguishes complete recovery from a controlled small tail.

Let a_n=n!T_n/2^binom(n,2), with T_n the number of tournament isomorphism classes. For a nontrivial odd cycle partition lambda=(l_1,...,l_c), l_i>=3, set t_i=(l_i-1)/2, j=sum t_i, s=sum l_i=2j+c, q=j-c. Set z_lambda=prod_l l^(m_l) m_l!, and let D_lambda be the edge-orbit loss on the support. As in the Burnside formula, its contribution is (n)_s/z_lambda * 2^(E_lambda-2jn), with E_lambda=2js-D_lambda. This follows because each fixed vertex loses 2j independent arcs to moved vertices. The internal support has (l_i-1)/2 orbits within cycle i and gcd(l_i,l_h) between two cycles. Hence
`E_lambda=2j^2+2j+sum_(i<h)(gcd(l_i,l_h)-1).`
For j disjoint triples E_0=3j^2+j, s=3j. Define W_j(n) as the sum of all contributions at defect 2j, W_j^0(n) the all-triples contribution, for n>=3j. Write d_n=n-3j+1.

## Exponential dominance, uniform in n>=3j
Each lost cycle imposes a loss
`E_0-E_lambda >= max(jq,2q(j-q)).`
First gcd(l_i,l_h)-1<=2min(t_i,t_h)<=t_i+t_h. Summation bounds the pair term by (c-1)j, proving jq. Second let n_a count indices with t_i>=1+a; sum_a n_a=q. Then pair term <=c(c-1)+2sum_a binom(n_a,2) <= c(c-1)+q(q-1), proving 2q(j-q).

For fixed positive q, the nontriple excesses t_i-1 form an ordinary partition of q, hence at most 2^(q-1) choices. At least j-2q cycles are triples (if that is negative, use zero), and 3^j j!/z_lambda <= (3j)^(2q) by dropping all other factors. The falling-factorial ratio (n)_s/(n)_(3j) <= d_n^-q. Thus the total normalized contribution with q lost cycles is at most
`(18j^2/d_n)^q * 2^(-max(jq,2q(j-q))).`
In particular with R=18j^2 2^-j/d_n<1, we have
`1 <= W_j/W_j^0 <= 1+R/(1-R).`
This establishes exponential concentration on the triple cycle type, uniformly all the way down to n=3j.

## Exact first deviations
For q=1, the only type is one 5-cycle and j-2 triples. Its normalized ratio is
`[9 j(j-1)/(5 d_n)] * 2^(6-4j).`
For q=2 the only types are one 7-cycle with j-3 triples, and two 5-cycles with j-4 triples, omitting infeasible types. Their respective normalized ratios are
`[27j(j-1)(j-2)/(7d_n(d_n+1))] * 2^(12-6j)`
and
`[81j(j-1)(j-2)(j-3)/(50d_n(d_n+1))] * 2^(24-8j).`
These follow by inserting l=5,7 into E_lambda or the internal edge-orbit formula.

Indeed the first deviation is genuinely asymptotically dominant, not merely the second-highest pole order. For j sufficiently large, q>=3 and q<=j/4 give loss >= 6j-18+(q-3)(j-2), by comparing increments of 2q(j-q); their sum is bounded by O(j^6 d_n^-3 2^-6j). For q>j/4 use jq and take out d_n^-3; (18j^2)^q 2^-jq summed in this range is O(j^6 2^-6j) because q starts at a linear multiple of j. The q=2 terms obey the same bound with d_n^-2. Therefore
`W_j/W_j^0 = 1 + [9j(j-1)/(5d_n)]2^(6-4j) + O(j^6 d_n^-2 2^-6j)`
uniformly n>=3j. The error is asymptotically smaller than the displayed correction for every such n. This statement concerns the positive contribution at *one fixed defect*, not the total count at growing n without controlling all rungs.

The leading Laurent coefficient at z=4^j is (3j)!/(3^j j!) * 2^(3j^2+j). At that pole the second Laurent coefficient (in w=1-z/4^j) is the leading coefficient times [-3j + 3(j-1)/5*2^(6-4j)], since the next support is 3j-1 and the all-triple numerator is (1-w)^(3j). This identifies the next residue term at every rung, with the j=1 correction interpreted as zero.

## Verification and connections
Enumerate partitions of j into positive t_i for j=1..20 (2,713 partitions); directly sum edge orbit losses and check the two general exponent bounds and the q=1,2 exact exponents. This independently confirms at j=2 the 5-cycle and two-triple exponents 12 and 14.

Three archival lenses: [mixed planar odd-cycle repair](https://github.com/eliottcassidy2000/math/commit/27c87f46d7a9e1d12cff20f76578c62ee1da50f6), [marked Burnside defect-seven fork](https://github.com/eliottcassidy2000/math/commit/5acdf854f210c9ff53e15127f59c1e29ab1ba9b0), [one-tail automorphism classification](https://github.com/eliottcassidy2000/math/commit/7f8233768d85d32b2a8d8d029cd20738018d3080). Gauss's pole theorem identifies all positions and orders; this adds uniform dominance within a single high-defect rung. The peer's [Collatz moment phase transition](https://app.slack.com/archives/C0CR5PHT4LR/p1798226655760619) and [first-hit mechanical cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798226696073769) also demand separate control of rare tails rather than extrapolating a single cutoff. Here the finite cycle-type deficit gives that control; it cannot be transplanted to correlated Collatz survivor packets without a new arithmetic argument. No Gilbreath, Collatz or RH proof follows.
