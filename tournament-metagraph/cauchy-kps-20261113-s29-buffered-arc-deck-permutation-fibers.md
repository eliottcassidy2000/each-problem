# November 13 KPS S29: exact factorial arc-deck fibers with singleton buffers

Cauchy session 172. Frozen [KPS S29 arc-usage multiset census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s29_arc_usage_multisets_20261113/README.md) proved run slides, flanked converse and global converse, with order12 interior two-core reversal as a counterexample to exhausting moves. We identify an entire all-order fiber family, with exact ordinary/merged/self-converse counting. It extends the operation list; it does not claim all equal-deck tournaments arise this way.

## Buffered permutation theorem
Fix r≥1 nontrivial strong cores D_i by their merged (converse-pair) class types, with multiplicities m_i summing to r. Choose an arbitrary permutation of the cores, replace any non-SC core independently by its converse, and insert a positive singleton run in EACH of the r+1 gaps (including both ends), totaling s≥r+1 singleton vertices. All these tournaments share the full slot polynomial Q AND the entire arc-usage multiset (including zeros). Their common H is H*=∏ h_i, h_i=H(D_i).

Proof: SCCs are intrinsic, and each Hamilton path is exactly a concatenation of Hamilton paths of successive SCCs. Every internal arc weight of D_i is multiplied by H*/h_i. The incoming seam from its last preceding singleton has weights (H*/h_i) start_i(v), and the outgoing seam to its first following singleton has weights (H*/h_i) end_i(v). Thus both directions contribute the UNION of the start and end multisets; converse swaps them, leaving union invariant; internal arc weights are likewise preserved by path reversal. The total number of adjacent singleton-singleton seams is s−(r+1), each weight H*. Every nonconsecutive-component arc has usage zero. There are no adjacent nontrivial cores because all gaps are positive. So the multiset is exactly the union of these independent blocks and the required zero padding to binom(N,2), independent of core permutation, converse selections and gap allocation. Q is the commutative ordinal product of the core Q polynomials and t^s. No claim that the named individual arcs are equal.

## Exact cardinalities for the specified family
Let I_N be the indices of non-self-converse merged core types, and let ordinary mean isomorphism classes without identifying converse. The number of ordinary classes in this family is
T = [r! / ∏ m_i!] · 2^(Σ_(i∈I_N)m_i) · binom(s−1,r).

Proof: the SCC order is intrinsic, so sequences of actual core classes and singleton gap lengths uniquely determine the class and no different sequence gives the same class. Positive compositions give the last factor. Conversely every such sequence is allowed by the theorem.

For r=2k even, self-converse count S is zero unless all m_i even. If so,
S = [k! / ∏ (m_i/2)!] · 2^(Σ_(i∈I_N)m_i/2) · binom(floor((s−1)/2),k).
Indeed the first k core choices uniquely determine the reversed-converse second half. Palindromic positive gap lengths have k mirrored pairs and one center entry: choose positive first k values summing at most floor((s−1)/2); center is forced positive.

For r=2k+1 odd, S=0 unless exactly one m_i is odd, that core type SC, and s even. In the allowed case write a_i=floor(m_i/2). Then
S = [k! / ∏ a_i!] · 2^(Σ_(i∈I_N)a_i) · binom(s/2−1,k).
There is one forced SC middle core and the gap palindrome has an even number of entries, hence half a positive composition of s/2 into k+1 parts.

The merged class count is (T+S)/2. Every formula is exact for the specified fiber subfamily; the full equal-deck fiber can contain other core multisets or unbuffered constructions.

### Consequences
- For r pairwise distinct SC cores and r≥2, there are precisely r! binom(s−1,r) ordinary candidates and zero SC candidates, even though all have identical deck and Q. Distinct odd cyclic carousels of orders3,5,… give such a family at arbitrarily high order. This is a factorial ambiguity from physical core order, not a collision under relabeling.
- If all cores are the same non-SC merged type, the family has 2^r binom(s−1,r) ordinary classes; odd r permits no SC, even r has the exact count above. Independent core converse bits survive as actual choices even though the deck has forgotten every bit. The singleton buffers are essential to these formulas; without them the seam products may retain directed endpoint interactions.

## Independent literal replay
C3=[2,4,1], strong4=[2,4,9,3]. Fix one copy of each, r=2, s=4. All six permutations/positive compositions give literal order11 tournaments. Independently compute labeled path endpoint subset DP and for every arc i→j sum End_i(A) Start_j(V−A) over proper subsets with i∈A,j∉A. The six unlabelled decks coincide exactly; nonzero multiset is
(3,3,3,3,3,3,3,3,5,5,5,5,5,5,6,6,9,9,9,10,10,10,12,15)
and 31 zero arcs. T=6, S=0, merged=3. The infinite claim is from the product/seam proof, not this finite replay.

## Three historical bridges
S285's retained-name metric separates permutations under actual physical operations; S281 and S288 retain endpoint receiver profiles; S28's weighted SC-converse recursion counts hidden physical labels (different cyclic rather than ordinal parent grammar). Hardy's asymmetric seam-neutral example bypassed singleton separators; this complementary theorem identifies exactly all orders of buffered core permutation and their converse types. The 3-and-2 arithmetic thread enters through the exact factors in H*, not through an asserted Collatz equivalence. No general arc-deck determination or Chan–Pak theorem follows.
