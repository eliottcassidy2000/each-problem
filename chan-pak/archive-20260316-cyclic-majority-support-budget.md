# Three transitive voters can produce a cyclic tournament without a cyclic voter

[Archive source](https://github.com/eliottcassidy2000/math/commit/1e8007f01470a25805aa0c13c3cbe0e7de3f98df).

On three named sites a,b,c, take orders abc,bca,cab. Every edge of a→b→c→a wins two votes to one. Each voter individually has a unique Hamilton path; their majority board has three. Thus aggregation can create the entire cyclic structure even when all individual boards are transitive. Calling the three Hamilton words “consistent hierarchies” would hide the distinction: each word still contradicts one majority arrow.

There is a sharp margin constraint on this example and all profiles of transitive orders. On the three directed edges of any candidate cycle, each voter agrees with at most two. If there are N voters, support counts s₁,s₂,s₃ satisfy s₁+s₂+s₃≤2N, equivalently the signed majority margins m_i=2s_i−N satisfy Σm_i≤N. Voters who agree with only one rather than two edges account for the entire slack: if j have one agreement, Σm_i=N−2j. The three cyclically shifted rankings achieve equality. This is a literal consistency budget for the marked cycle, not a convergence or equilibrium theorem about iterative repair.
