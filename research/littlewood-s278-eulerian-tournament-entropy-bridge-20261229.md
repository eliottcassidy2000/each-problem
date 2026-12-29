# S278: fixed-spine chart entropy separates tournaments from Eulerian graphs by n−1 bits

Source: [S278 tilings and even graphs](https://github.com/eliottcassidy2000/math/commit/929b74f9de3a555f8e68d55a787ededdd4244383). Use the fixed labeled path P=0→…→n−1. Every word in b=binom(n−1,2) free bits yields both a tournament T and a labeled Eulerian (all degrees even) simple graph G, by adding over F₂ the fundamental cycles of the undirected path for the marked nonpath edges. This is a genuine bijection from words to the cycle space of K_n, since each fundamental cycle contains its unique nonpath edge and the dimension is b. Standard isomorphism here forgets all vertex labels and the path mark.

## Exact fiber and entropy theorem

Write M=binom(n,2), H(T) for number of directed Hamilton paths, Aut for automorphism group order, and use base-two Shannon entropy. Let P_0 be the uniform distribution on labeled tournaments, Q its size-biased distribution by H/E_{P_0}H, and E the uniform labeled Eulerian-graph distribution. If C_T,C_G denote the isomorphism classes of the two corresponding random chart objects, then their entropy difference is exactly
`Ent(C_T)−Ent(C_G)=n−1−D(Q||P_0)/ln2+E_Q log₂|Aut T|−E_E log₂|Aut G|.`
Here D denotes natural-log relative entropy. In particular,
`Ent(C_T)−Ent(C_G)=n−1−1/(n ln2)+o(1/n).`
For classes merged with their converses the left side is instead n−2−1/(n ln2)+o(1/n). The ordinary unlabeled tournament count divided by the ordinary unlabeled Eulerian graph count is 2^{n−1}(1+o(1)). The archive's 91 even graph classes at n=6 cannot be ordinary Eulerian isomorphism classes: exact replay gives 16, while n=6 tournaments give 56 or 34 after converse merge. The unexplained former number may refer to a marked chart or other convention, not the unmarked graph count.

### Proof of exact identity

The fiber of a tournament isomorphism type in the chart has size H(T)/|Aut T|: each Hamilton ordering gives a labelling in which the path is the prescribed spine, and two such labellings give the same board precisely when they differ by a tournament automorphism. The automorphism action on all Hamilton orderings is free. For Eulerian graphs the class fiber is n!/|Aut G|. Consequently, writing chart expectation as E_Q for tournament class functions (the conditional path sampling size-biases the isomorphism-invariant law by H), we have
Ent(C_T)=b−E_Q log₂(H/|Aut T|), Ent(C_G)=b−log₂(n!)+E_E log₂|Aut G|.
Since E_{P_0}H=n!/2^{n−1}, the definition of Q gives E_Q ln H=ln(n!/2^{n−1})+D(Q||P_0). Subtraction proves the formula.

### Divergence term

Use the [proved Hamilton Walsh tail and CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): for Z=H/EH−1, E Z²=2/n+O(n^{-3}) and sqrt(n/2) Z converges in law to N(0,1). Thus nZ² converges in law to 2χ²_1 and its means converge to 2, implying uniform integrability. Put f(z)=(1+z)ln(1+z)−z, continuously extended at z=−1. The ratio f(z)/z² is bounded on [−1,∞) and tends to 1/2 at zero. Because Z→0 in probability and nZ² is uniformly integrable, nE f(Z)→1. But E Z=0, and D(Q||P_0)=E f(Z). Hence D~1/n.

### Automorphism correction

For a permutation moving s vertices, let o be its number of unordered pair orbits. The cross pairs to fixed vertices lose at least s(n−s)/2 degrees of freedom, and among internal pairs only at most s/2 are invariant one-point orbits. Thus R=M−o≥s(2n−s−2)/4. In a fixed-spine tournament, orientation consistency has rank R or is impossible; conditioning pins at most 2s edge bits incident with moved vertices, giving probability ≤2^{-R+2s}. For the Eulerian graph, the invariant coordinate subspace initially has dimension o. Restricted to that subspace the usual mod-2 boundary matrix has rank at least n−s−1 if n−s≥1, from the complete fixed-vertex graph; if no vertex is fixed use rank≥0. Its intersection with the cycle space of dimension b therefore has codimension at least R−s. Thus E_E(|Aut G|−1)≤Σ_{s≥2} n^s2^{-R+s}, and the same estimate with 2s bounds E_Q(|Aut T|−1) since Q and fixed-spine agree on invariant functions.

The logarithms of these summands are convex quadratics in s, and the secants on [2,n] have slope ≤−n/5 for sufficiently large n. The sums are O(n²2^{-n}) with absolute constants. Since ln a≤a−1 for a≥1, both logarithmic corrections are exponentially small. The same unconditional pair-orbit bound gives E_{P_0}(|Aut T|−1)=O(n²2^{-n}). Burnside in the form #classes=(#labeled objects)/n!×E|Aut| now proves the count ratio.

### Converse merging

A permutation giving a converse isomorphism can fix at most one vertex, since a pair of fixed vertices would have to reverse its own arrow. Hence s≥n−1, and the same pair-orbit rank bound and at most 2s spine pins give probability ≤n!·2^{-n²/4+O(n)}, negligible compared to 1/n. The class law Q gives exactly equal mass to a tournament class and its converse, since both H and |Aut| are conserved. Merging such pairs therefore removes exactly 1−Pr_Q(self-converse) bits. Apply this to the entropy formula.

## Exact replay

Enumerate all chart words and all n! relabelings for n=3,4,5,6, constructing graph words via fundamental path cycles. Table (n, tournament classes, converse-merged classes, Eulerian graph classes, tournament entropy, graph entropy):
- 3: 2, 2, 2, 1, 1
- 4: 4, 3, 3, 1.548794941, 1.405639062
- 5: 12, 10, 7, 3.143719952, 2.458362035
- 6: 56, 34, 16, 5.419455530, 3.455654125

The three past lenses are [fixed-spine automaton minimal memory](https://github.com/eliottcassidy2000/proven-conjectures/commit/14511cc5c4230b0a44ad4c4c1eb018f6a715f43c), [fixed-spine rare-event observer](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2429696709e922535615b243cb3dfedb11ea8e3), and [Hamilton Walsh score sufficiency](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). The signed orbit rank and degree-parity rank combine here without identifying the two different class observations. This is an entropy difference, not mutual information or an assertion that one quotient refines the other. The classical Royle equinumerosity uses orientation-compatible automorphism parity, not Eulerian degree parity.
