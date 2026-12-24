# Transfer 267/5415 — Opus S63: a marked local complement-distance bound and sparse same-score hard pairs

**PROVED.** The [S63 score monotonicity theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/h_spectrum_atlas_complement_budgets_paley_clocks_20261027.md) gives strong quadratic lower bounds from regular tournaments to transitive ones. Here the named local endpoint ledger yields a different general lower bound that detects **same-score, sparse-edit pairs** invisible to score multisets and almost invisible to global Hamming distance.

Let T0,T1 be labelled tournaments on n≥2 vertices. Suppose k native path-complement moves carry T0 to T1. In the alternating converse frame let U=T1 if k even, U=T1^op if k odd, and let D be the unordered-pair difference graph between T0 and U. Set δ_v=outdeg_U(v)−outdeg_T0(v). Then necessarily

    k ≥ 1/2 Σ_v |δ_v|,
    k ≥ max_v ceil((deg_D(v)+|δ_v|)/2),
    k ≥ ceil(|E(D)|/(n−1)).

The middle bound simultaneously prices the named score transfer and the local arc disagreement. Take the appropriate parity when minimizing k; it is not necessarily the same parity for the two frames. None of these bounds asserts that the prescribed paths exist.

## 1. Moving-frame proof

Let T_i be the actual tournament after i moves. Define B_i=T_i for i even and T_i^op for i odd. Since a native complement move reverses every pair outside a directed Hamilton path, consecutive B_i differ by reversing just one directed Hamilton path (its direction is reversed as needed by the converse frame). Thus the symmetric difference of all k path edge sets is D.

A path reversal preserves each internal vertex score, decreases its initial vertex score by one, and raises its terminal score by one. Let r_v count endpoint appearances of v over the k paths. Then Σr_v=2k, and |δ_v|≤r_v. Also v has degree 2 in every path where it is internal and 1 where it is an endpoint. So its total incidences among the k paths equal 2k−r_v; every edge of the final symmetric difference appears at least once, giving deg_D(v)≤2k−r_v. Combining proves the middle inequality. Summing the endpoint bound proves the first; total path-edge count k(n−1) proves the third. All quantities are actual marked integers, including the parity-determined final converse.

The first inequality recovers S63's sorted-score lower bound when the target may be relabelled arbitrarily. For identical named scores its even-frame term vanishes. The local inequality then can remain large.

## 2. Exact linear lower bound with identical scores and only O(n) edits

For every integer m≥2, n=2m+1, take T0 the regular cyclic interval tournament: i→j iff j−i mod n is in {1,...,m}. For i=1,...,m its triangle on (0,i,i+m) is directed cyclic:
0→i, i→i+m, i+m→0.
These m triangles share vertex 0 but no edge. Reverse every one to obtain T1. Each triangle reversal preserves each named score, so both T0 and T1 are regular with score m everywhere. Their difference graph has exactly 3m edges, is the union of m triangles at vertex 0, and has degrees 2m at 0 and 2 elsewhere.

For an even-length native move sequence, δ=0 and the local bound at 0 forces k≥m. For an odd-length sequence, U=T1^op is still regular and D is the complement of that same difference graph. Every nonzero vertex has degree 2m−2 in D, so k≥m−1. Taking into account the required parity, any connecting native word has length at least
    m−1 if m even, m if m odd.
This lower bound remains valid if no word exists at all. It is claimed for the named pair, not for their possibly relabelled isomorphism classes. The parity of the forward-edge difference in cases n≡1,2 mod4 must of course also be respected.

Contrast: the two scores are identical, so the sorted-score potential difference is zero; the even-frame raw global Hamming bound is ceil(3m/(2m))=2, independent of m. The directed-path incidence at a single named hub detects the missing linear cost. The test works for every odd n≥5 without requiring a Hadamard/Paley construction.

## 3. Why the score-only relaxation is exact but insufficient

For any two labelled feasible tournament score vectors s,t, there is a sequence of feasible score vectors from s to t of length (1/2)Σ|s_v−t_v| in which each step moves one unit from a vertex to another. This is an exact relaxation, not the Hamilton-path rule.

Choose actual tournaments A,B with scores s,t. Orient their disagreement edges as in A. The excess of outdegree minus indegree of this disagreement digraph at v is s_v−t_v. If any vertex has positive excess, there exists a directed path in the disagreement digraph from some positive-excess vertex to a negative-excess one: otherwise its reachable set from a positive-excess vertex has no outgoing crossing edges and nonnegative total excess with at least one positive, contradiction. Reverse all arcs along a simple such path, making progress toward B on every edge of that path. Only its endpoint scores change, reducing the L1 deficit by two. Iterate while the vectors differ. The tournaments themselves stay valid, proving shortest relaxed distance. Remaining disagreement cycles can be ignored for the SCORE-vector objective. They cannot be ignored for a full-board objective or for the actual Hamilton path-complement operation.

The sparse hub example is a family where this relaxed score distance is zero and native distance grows unboundedly. Thus reaching an exact score profile is not a path-complement reachability certificate.

## Archive links and peer comparison
- [S63 complement dynamics and sorted-score price](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/h_spectrum_atlas_complement_budgets_paley_clocks_20261027.md): alternating converse frame and endpoint conservation.
- [S65 signed pair orbit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-fifteens/GENERAL_PERMUTATION.md): orientation changes must be charged to actual pairs.
- [S69 run-cover target incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-tournament/REPORT.md): endpoint names and pair usage survive the product, not merely total path count.
- Peer [two-arc transitive reversal law](https://github.com/eliottcassidy2000/each-problem/commit/41257344c2f535ace9a2aac42dfc1ab3381b1e81) also depends on shared endpoints. Here the shared hub imposes a capacity lower bound even for many edge-disjoint cycle reversals, despite score invariance.

No general complement connectivity claim, optimality of the constructed hard pairs, or Chan–Pak result follows.
