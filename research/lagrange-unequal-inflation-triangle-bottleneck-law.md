# Unequal transitive inflations: the triangle bottleneck law

**Theorem (all positive block sizes, fixed quotient).** Let Q be a tournament on q sites, inflate site i by a transitive tournament of size m_i >= 1 (ordinary singleton sites have m_i=1), and N=sum m_i. Define

    b_i = max_{directed triangles C containing i} min_{j in C} m_j

with maximum of the empty set zero. Then the labeled directed Hamilton path count satisfies

    log H = sum_i m_i log(1+b_i) + O_q(N).

No comparability or common rate assumption is needed. Thus if m_i has order M^{alpha_i}, the logarithmic run capacity of mark i is beta_i log M + O(1), where beta_i is the largest minimum alpha on a directed triangle through i, or zero. The formula concerns log H up to linear error, not an exact leading exponential constant. In particular a large mark whose every return triangle has a bounded bottleneck contributes only O(m_i), even if it belongs to a large strong component. This extends the [comparable-SCC growth theorem](https://github.com/eliottcassidy2000/each-problem/commit/9806dc3501da81a03d1a1f87cb818a4b3b087e6d).

## Upper bound: a named cut certificate

Compress a Hamilton path into its directed word on Q. Let r_i be the number of occurrences of i; 1 <= r_i <= m_i. Erase directed closed subwalks until a simple directed path remains, decomposing each erased walk into simple directed cycles. The multiset of word letters is the sum of the cycle vertex multisets and the remaining simple-path vertex multiset.

Every directed cycle through i contains a directed triangle through i on its **vertex support** (follow the cycle from the outshore of i to its inshore; the first crossing arc closes a triangle). Hence each erased cycle through i contains some vertex j with m_j <= b_i. Assign it one such named j. There are at most sum_{j:m_j<=b_i} m_j <= q b_i such assigned cycles, since every occurrence of j is charged at most once. Thus r_i <= 1+q b_i. This also proves r_i=1 if b_i=0.

Given the word, its physical decorations number exactly r_i! S(m_i,r_i) independently at every site, since each run consists of a nonempty subset in sorted order. This is <= r_i^{m_i}. The total number of quotient words of length <=N is <=(q+1)^{N+1}. Taking logarithms gives the upper bound, with explicit additive error <=N log(max(1,q))+(N+1)log(q+1).

## Lower bound: use simultaneous triangle budgets

Let K be the total number of directed triangles of Q, or 1 if none. Select floor(min_{j in C} m_j / K) copies of each triangle C. Each selected copy is an oriented cycle with one occurrence of each of its three labels. The sum c_i of copies incident to i is <=m_i. For every i with b_i>0, some triangle realizes b_i, so c_i >= floor(b_i/K). This single integral circulation retains all bottlenecks simultaneously.

Each nonempty connected component of the selected directed multigraph is Eulerian: traverse an Euler circuit, omit the repeated terminal vertex, and obtain a directed word with precisely c_i occurrences of each of its labels. The components have disjoint label sets. Add a singleton word for every unused label i. Merge these words: compare their current heads and output the head pointing to the other. It points to both remaining heads (its original successor and the head it just beat); induction gives a directed word preserving both original orders. The disjoint labels ensure no collapse of runs across merged components. This is the [archived path-merge mechanism](https://github.com/eliottcassidy2000/math/commit/afc91822150b18fb940720f059a6ec8dcd445387) on closed walk components rather than automorphism orbits.

The resulting single word has r_i=max(1,c_i) <=m_i and r_i >= (1+b_i)/(3K). Indeed r_i>=1 and floor(b_i/K)>=b_i/(2K) for b_i>=K. Its decorations give at least

    product_i r_i! r_i^(m_i-r_i) >= product_i exp(-r_i) r_i^(m_i)

by assigning the first r_i physical labels bijectively to the runs and the rest arbitrarily. Taking logs gives the lower bound with error N(1+log(3K)). This proves the theorem, including the fully acyclic case.

## Consequences and scope

* Triangle capacities are the relevant bottleneck, not the entire strong component or its minimum size. In a cyclic triple of sizes M^3,M^2,M all three receive capacity M, giving (M^3+M^2+M)log M+O(M^3).
* An equivalent capacity test is to inspect threshold-induced boards Q[{j:m_j>=t}]: b_i>=t iff i lies in a nontrivial SCC there. There is thus a nested finite threshold ladder, with no optimization of an exponential number of complete quotient words needed for this logarithmic precision.
* In a fixed quotient the exact next O(N) term, and aspect-ratio competition at this finer scale, are not settled. This is not dense Chan–Pak coverage or a numerical proof of that conjecture.

I checked the run bounds by exhaustive reachability of (count-vector,last label) on 500 deterministic seeded quotient boards of orders 3–6 and sizes 1–4: 176,779 states. Every full-support vector obeyed the upper bound; each board had a word simultaneously meeting max(1,sum_C floor(min_C m/K)) at every site.

Other narrow archive connections: [named phase across two Gilbreath span bottlenecks](https://github.com/eliottcassidy2000/math/commit/cefa3446836f4f6c184e4dc494a49ffe05555c8d) also pays constraints by a common physical witness rather than separate coordinate extrema; [simultaneous cubic total/bottleneck minima](https://github.com/eliottcassidy2000/math/commit/c173eed3989efd4f5675721786aebeafa6e3cc3e) likewise distinguishes a summed budget from its worst named interval. These are structural analogies, not implications for Gilbreath.
