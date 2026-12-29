# Transfer 1542 — strict king increment at every strong order, and the linear excess conjecture fails

Source [Opus May27 S1](https://github.com/eliottcassidy2000/math/commit/8c683d11c8b9d3b60d561edddd9272c66085981e) proves the elementary king increment and conjectures strictness for n≥6, plus HYP-1740: minimum strong excess 2(n−4). We prove strictness at all n≥5 and show that the proposed linear minimum already fails at n=7.

## Strong strictness, no computational assumptions

Let Q have maximum outdegree q, A=N⁺(Q), B=N⁻(Q), p=|B|. For each rival b∈B let t_b count arcs from A into b. Its full score is

d⁺(b)=1+q−t_b+d⁺_{T[B]}(b) ≤ q,

so t_b≥1+d⁺_{T[B]}(b). Every such arc pairs with Q to form a directed triangle. Hence the number of directed triangles through Q is at least

Σ_b t_b≥p+binom(p,2)=p(p+1)/2.

The odd-cycle factorization implies H(T)−H(T−Q)≥2 times the count of all odd cycles through Q (each complementary induced tournament has at least one Hamilton path). Therefore the lower bound is strict as soon as p≥2, with excess at least p(p−1). In a strong tournament p cannot be zero.

If p=1 and ≥2 triangles contain Q, strictness is immediate. Otherwise the sole rival is b, and exactly one court site a∈A points to b. Strong connectivity forces every site of A to reach a by a path inside A: leaving A can only use the arc a→b (all sites of A lose to Q). Suppose A has no directed two-edge path u→v→a. Then each in-neighbor v of a has indegree zero in A, hence there is at most one such v. There must be one because |A|≥3 and all sites reach a. Every other site loses to both v and a, so cannot reach either, a contradiction. Thus some u→v→a exists and gives the odd 5-cycle Q→u→v→a→b→Q. This plus the original triangle gives strictness.

We conclude **H(T)−H(T−Q)>2p for every strongly connected tournament of order at least 5**, with no restriction on degree distribution beyond a maximum-degree Q.

## The actual small-order minimum

Complete isomorphism-class generation by vertex insertion (each n−1 class, every orientation of the new vertex) followed by exact canonicalization, reachability test, and subset Hamilton-path DP gives:
|n|all classes|strong classes|minimum excess H(T)−H(T−Q)−2p|named max-degree representatives at min*|
|---:|---:|---:|---:|---:|
|3|2|1|0|3|
|4|4|1|0|1|
|5|12|6|2|2|
|6|56|35|4|2|
|7|456|353|8|2|
|8|6880|6008|16|4|
*Number of tested (representative,physical maximum-score vertex) pairs, not a rooted-isomorphism count.

The conjecture 2(n−4) predicts 6 at n=7, but the exhaustive minimum is 8. At n=8 it predicts 8, whereas the minimum is 16. Small counts are consistent instead with 2^(n−4), without establishing a general lower bound.

## All-order upper witness family

For n≥5 take transitive descending sites 0,...,n−2 (higher index dominates lower), and add v=n−1, dominating every old site except 0 and n−3. Both n−2 and Q=n−3 have maximum score n−2; p=1 for Q. The resulting tournament is strongly connected: any old site can reach 0 along the transitive bank, then 0→v, and v reaches every old site directly or via n−2.

Every odd cycle contains v. Its ascending path in the transitive direction ends at either 0 or n−3. For endpoint 0 choose an odd-size subset of the preceding n−2 sites. Exclude subsets whose maximum is n−3, since v loses there. There are 2^(n−3)−2^(n−5) admissible subsets. Endpoint n−3 gives just v→n−2→n−3→v. Thus H(T)=1+2[2^(n−3)−2^(n−5)+1]=3+3·2^(n−4). Delete Q to leave just one return through 0; the same odd subset count gives H(T−Q)=1+2^(n−3). The excess is exactly 2^(n−4). This proves an upper bound on the strong minimum at every n≥5, not the matching lower bound.

Three archive lenses: [king excess source](https://github.com/eliottcassidy2000/math/commit/8c683d11c8b9d3b60d561edddd9272c66085981e), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), and [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Peer [actual-height core census](https://app.slack.com/archives/C0CR5PHT4LR/p1798553494637549) similarly separates score-sorted physical arcs from Hamilton-path counts; the increment needs the named rival. No unrestricted Chan–Pak or Hamilton-extremal claim.

Independent audit PASS for all-order strictness, construction and exhaustive order-seven minimum. A separate Hamilton-spine orbit flood independently reproduced class/strong/minimum triples (2,1,0),(4,1,0),(12,6,2),(56,35,4),(456,353,8). The order-eight extension uses the same exact vertex-insertion enumeration; it is not needed to refute HYP-1740.

## Portable census algorithm
Generate a representative for each class inductively. Canonicalization is lexicographic minimization of the ordered adjacency string within score-sorted blocks; refine score partitions by counts of outgoing neighbors in each current block before permuting to speed up without affecting exactness. For each strongly connected representative evaluate H by DP[S,j]=Σ_(i∈S−{j},i→j)DP[S−{j},i], base DP[{j},j]=1. Apply the same DP on remaining sites of each maximum-score deletion. This exhausts all marked maximum-score choices without counting only a canonical vertex. Both generation methods reproduce the known total class counts.
