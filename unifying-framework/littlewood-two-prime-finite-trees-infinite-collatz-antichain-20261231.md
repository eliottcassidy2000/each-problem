# Two-prime finite tree representation and an unconditional infinite Collatz obstruction

Addendum to [Fermat-return tournament poset representation](https://github.com/eliottcassidy2000/proven-conjectures/commit/94dabba6f0924208d49135d6a8e4a7dae027a740). This sharpens the user's requested finite-to-infinite tree bridge. The numbers 3 and 5 have an exact role as attained, independent prime Hamilton heights that realize the minimum number of primes needed for finite branching trees.

**Theorem 1.** Every finite rooted tree has an induced ancestry embedding into attainable tournament Hamilton heights using only prime factors 3 and 5. Two primes are necessary for any finite tree with an incomparable pair of nodes.

Proof. Give the N-node tree a depth-first traversal with distinct integer entry and exit times e(v),x(v) between 0 and 2N−1. A vertex u is an ancestor of v (including equality) exactly when e(u)≤e(v) and x(u)≥x(v), by nesting of the depth-first intervals. Define
  h(v)=3^{e(v)} 5^{2N−1−x(v)}.
Then h(u)|h(v) iff the two coordinate inequalities hold, exactly ancestry. The root has h=1. Both 3 and 5 are attained as Hamilton counts of the strong single-return tournaments R_3,R_4; by ordinal-sum multiplication the displayed height is attainable for every v. A one-prime alphabet has totally ordered powers, and so cannot induce any incomparable pair. QED.

The two-prime DFS encoding is much more compact in its prime alphabet than the Fermat-product prefix encoding but does not necessarily preserve gcd as lowest-common-ancestor height. It encodes the finite order exactly, not the literal product structure of each branch.

**Theorem 2.** No induced ancestry-divisibility representation of even the *known* Collatz basin can use a fixed finite prime alphabet.

Proof. For every k≥2 let a_k=(4^k−1)/3=1+4+...+4^{k−1}. Each is an odd positive integer greater than one, with
  3a_k+1=4^k.
Its ordinary trajectory is a_k followed by powers of two down to 1. Thus every a_k is in the proven basin, and no distinct a_j appears on that trajectory: the a_j are distinct odd integers >1. In accelerated odd Collatz they are distinct immediate predecessors of 1. They form an infinite ancestry antichain, unconditionally.

Suppose an exact ancestry embedding into positive integer divisibility uses only primes p_1,...,p_r. Represent each height by its vector of r nonnegative prime exponents. Divisibility is coordinatewise comparison. By Dickson's lemma N^r is well-quasi-ordered; in particular it has no infinite antichain. For completeness, the infinite sequence version follows by iteratively extracting an infinite nondecreasing subsequence in each coordinate (every sequence of nonnegative integers has an infinite constant or strictly increasing subsequence). After finitely many coordinates, two remaining vectors are comparable. The a_k would require pairwise incomparable vectors, contradiction. QED.

The requirement is infinitely many distinct prime factors across the height labels, NOT infinitely many Fermat primes. Their pairwise-coprime *numbers* provide an unconditional infinite prime-support construction. This obstruction does not apply to descent-only labels (which may collapse incomparable branches; if stopping time is known, powers of 3 suffice), and it does not prove convergence for the unknown basin.

**Finite/infinite separation.** Every finite tree cut, including any finite portion of the proven Collatz basin, can be represented exactly using 3 and 5; there is no way to keep a fixed finite prime alphabet across a compatible exact representation of all the known Collatz branches. This is a higher-order order-theoretic barrier, not numerological alignment. It also separates a finite Moore tree height embedding (two primes suffice) from an exact infinite branching tree model (the infinite antichain obstruction recurs). For example an infinite regular binary tree has incomparable nodes along addresses 0^k1; a single ray, in contrast, admits a one-prime chain.

**Independent review:** the explicit Collatz antichain and Dickson obstruction were independently validated. Finite depth-first entry/exit construction follows from the standard interval nesting property of rooted trees. Both proofs concern induced ancestry, not a claim that an arbitrary numerical coding must preserve order.

Quantitative refinement from independent audit: e(v)+(2N−1−x(v))≤2N−2 since each exit exceeds entry. The ordinal sum of R3 and R4 therefore has at most 8N−8 vertices for each nonroot label (root singleton). Example DFS gcd need not give LCA: a root with two leaves has entry/exits (1,2),(3,4), labels 3·5³ and 3³·5, gcd15>1.
Reviewed proof: https://github.com/eliottcassidy2000/proven-conjectures/commit/5de68dacf96eeabbba25d2dc4ee3a7351a38957a.
