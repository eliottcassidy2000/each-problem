# S75 transfer: minimal failure of the pair inequality and exact codimension-two tournament contacts

Source [Opus March 14 S75](https://github.com/eliottcassidy2000/math/commit/348f3a60164c4cec98c2bbe6fac4cff525b6ec05), chronological index 346, transfer 610. The archived Cauchy–Schwarz proof of α₁≥α₂ through nine vertices counts overlap incidences, not distinct conflict edges. It is false at nine. Here the actual minimal order is independently established, the strong one-return family is analyzed, and the proposed simplex geometry gains a named contact law.

## 1. Minimal counterexample at order nine

Use the full odd-cycle packing polynomial I(z)=Σ α_j z^j, with multiplicities for different cycles on the same support. For a vertex v let d_v count directed odd cycles containing v. Then Σ binom(d_v,2) counts a pair of cycles with weight equal to the size of its intersection, not weight one. Cauchy–Schwarz gives a lower bound on that weighted sum, which may overcount an edge of the conflict graph several times. It does not lower-bound the unweighted overlap edge count by the same expression.

Take the ordinal join of the unique strong four-tournament (mask4 in lexicographic edge bits) and the regular five-tournament with steps {1,2}. Their polynomials are 1+2z and 1+7z respectively, so
I=1+9z+14z², H=75, I(−1)=6.
Both α₂>α₁ and I(−1)>1 hold. These are distinct assertions once degree≥3. Padding by singleton sources extends this counterexample to all n≥9. The exact literal parent outgoing masks are [504,497,499,502,96,192,384,272,48].

An independent complete isomorphism-class census establishes that neither violation occurs through n=8. Construct representatives inductively by attaching all 2^(n−1) orientations of a new vertex to each previous representative. Canonicalize by sorting vertices by outdegree and taking the least lexicographic edge word over all permutations within each equal-degree cell. Every isomorphism preserves degree, so two boards get the same key iff isomorphic; every next class is represented because deletion leaves a previous class. Enumerate all odd cycles by least-label DFS and count disjoint unordered pairs, counting multiplicities exactly.

| n | classes | α₂>α₁ | maximum α₂/α₁ among α₁>0 | classes with α₁=α₂ |
|---:|---:|---:|---:|---:|
| 2 | 1 | 0 | – | 1 |
| 3 | 2 | 0 | 0 | 1 |
| 4 | 4 | 0 | 0 | 1 |
| 5 | 12 | 0 | 0 | 1 |
| 6 | 56 | 0 | 1/2 | 1 |
| 7 | 456 | 0 | 2/3 | 1 |
| 8 | 6,880 | 0 | 1 | 2 |

For n≤8 degree≤2, so I(−1)>1 is equivalent to α₂>α₁ there. The two equality classes at n8 are transitive and two ordinal strong-four blocks (I=(1+2z)²). The latter matches the outgoing mask witness [126,252,248,48,96,64,8,121] up to label order. Thus nine is the exact first order for both violations. The archive's seven-site ratio 1.0 is also incorrect when using all odd cycles: the exact maximum is 2/3.

An additional general contrast: for r ordinal regular-five blocks I=(1+7z)^r and I(−1)=(−6)^r, so I(−1) is unbounded above along even r and below along odd r. Also α₂/α₁=7(r−1)/2. For r ordinal strong-four blocks, I=(1+2z)^r, α₂/α₁=r−1 while I(−1)=(−1)^r≤1. This explicitly separates coefficient dominance from alternating-sum dominance.

## 2. Strong counterexamples to the pair inequality from a single return

Use Ramanujan's [one-return polynomial](https://github.com/eliottcassidy2000/each-problem/commit/df4f77cca86b810d9bac31fd8b56eeb2f59634c2), a strong board on n=3k+s sites (k≥3, s=0,1,2) made from k cyclic triple blocks plus s interior singleton blocks with a single return arc from last to first. Its independently proved packing polynomial is
P(z)=(1+z)^k + (z/2)[9·2^s(10+z)^(k−2)−1[s=0](z−2)^(k−2)].
Extracting its first two coefficients gives the exact gap
α₂−α₁=k(k−3)/2 +(9·2^s/2)(k−12)10^(k−3) −1[s=0](k/2)(−2)^(k−3).
Hence the first counterexample in this family occurs at k=12: gaps 3126,54,54 for s=0,1,2. For 3≤k≤11 substitute in the exact formula (all negative). For larger k the positive main term dominates. Moreover α₂/α₁=(k−2)/10+o(1), so it is unbounded even among strong tournaments with one non-ordinal return. This is not a minimality claim for strong boards in general. The sign here does not give strong alternating-sum counterexamples: P(−1)=−[9·2^s·9^(k−2)−1[s=0](−3)^(k−2)]/2<0.

## 3. Exact contacts between Hamilton simplices

In the standard chamber triangulation of [0,1]^n, each permutation π gives a simplex defined by x_(π₁)≤...≤x_(πₙ). The union over Hamilton paths has H congruent n-simplices with disjoint interiors, hence volume H/n!. Two unions with the same H are already scissors-congruent in the literal sense of decomposing them into equal numbers of congruent simplex interiors with faces assigned consistently; no general higher-dimensional Sydler criterion or Dehn calculation is needed. This does not apply to arbitrary polytopes defined instead by requiring every tournament arc inequality.

No two different Hamilton permutations differ by a single adjacent transposition because that would reverse an adjacent required arc. Thus their chambers never share a full codimension-one face. A codimension-two common face requires either two disjoint adjacent tied pairs or a single tied triple. The former is also impossible for two Hamilton refinements: every tied pair must be directed in its fixed order. The latter has at most three Hamilton refinements. Indeed the induced triple is transitive (unique path) or a directed triangle (three rotations). Each allowed refinement must satisfy the external predecessor and successor contacts of its two endpoints. Any two distinct rotations differ by exactly two adjacent transpositions. The geometry of codimension-two adjacency is therefore controlled by cyclic triples and *named ports*, not a generic independent set in a Cayley graph.

For a uniformly random labelled tournament, let μ=n!/2^(n−1)=E H. Let F₂,F₃ count codimension-two faces incident to exactly two or three Hamilton simplices, and D₂ count unordered Hamilton path pairs at Kendall distance two. Then for n≥4,
E F₂=μ[1/4+3(n−4)/32],
E F₃=μ[1/12+(n−4)/96],
**E D₂=E(F₂+3F₃)=μ n/8.**
Proof: choose the tied triple and an ordering of the n−3 other labels, then choose its position (n−2 positions, two exterior and n−4 interior). There are n!/6 choices per position. The triple is cyclic with probability 1/4. The necessary outside singleton consecutive arcs number n−4 for an exterior position and n−5 for an interior one. Conditional on their directions and on the cyclic triple, each of the three rotations requires one exterior contact or two interior contacts; these are distinct independent arc variables across rotations. Thus the multiplicity is Bin(3,1/2) or Bin(3,1/4) respectively. The exterior probabilities for 2 and 3 paths are 3/8 and 1/8; the interior ones 9/64 and 1/64. Multiply the factors to obtain the formulas. Every distance-two pair has one unique such triple face, so D₂=F₂+3F₃ without double counting.

This is for uniform labelled tournaments, not uniform isomorphism classes or a fixed regular score stratum. The exact counts across all masks n=3,4,5 were total Hamilton incidences 12,192,7680; total F₂ 0,48,2640; total F₃ 2,16,720; total distance-two pairs 6,96,4800. The n3 exceptional boundary is the entire cyclic triple (three refinements, probability1/4); the n≥4 formula is recovered exactly in the other rows.

A related all-order deterministic bound: each Hamilton order has at most 2(n−2) distance-two neighbours, hence D₂≤(n−2)H, with equality requiring every contiguous triple to be cyclic and every rotation to satisfy its named exterior ports. This upper bound cannot be inferred from an unlabelled triangle count. Determining its sharp value or the variance of D₂ under score conditioning is a concrete next problem.

## 4. Replay and archive lenses

The isomorphism bank cardinalities match the usual 1,1,2,4,12,56,456,6880 through eight sites. For cycle census, start a DFS at each least vertex r, extend to unseen vertices larger than r, count a closure to r whenever the path has odd vertex length≥3. Accumulate by support S, c[S], then α₁=Σ c[S] and α₂=Σ_(S<T,S∩T=∅)c[S]c[T]. For the n9 ordinal example this yields (9,14), no triples, and the product polynomial gives H75. For the contact replay enumerate all permutations and retain those with all consecutive arcs forward in that order; for each position replace the contiguous triple by its sorted unordered set and group by the rest of the order. Counters of multiplicity 2 and 3 produce the exact totals above.

- [Independent cycle-support pairing and nonreal roots](https://github.com/eliottcassidy2000/each-problem/commit/df4f77cca86b810d9bac31fd8b56eeb2f59634c2): inherited strong construction, here used to settle a different coefficient inequality.
- [Dehn chamber construction](https://github.com/eliottcassidy2000/math/blob/8c2cd801881f14fdf5f69c7dc3102bd8096f1138/04-computation/dehn_invariant_tournament.py): uses congruent simplices, but actual boundary contact information is a separate invariant.
- [Nerve/permutohedron analysis](https://github.com/eliottcassidy2000/math/blob/8c2cd801881f14fdf5f69c7dc3102bd8096f1138/05-knowledge/results/nerve_permutohedron.out): overlap mass cannot be identified with unweighted graph edges; the new contact count retains the physical triple.
- [Structured negative-evaluation tests](https://github.com/eliottcassidy2000/math/blob/8c2cd801881f14fdf5f69c7dc3102bd8096f1138/05-knowledge/results/ocf_neg_structured_kpo2_verify.out): the SCC multiplicative convention is essential to the minimal counterexample.

Peer [H≤5 closure addendum](https://github.com/eliottcassidy2000/each-problem/commit/c70297dabadebc10f857b621144e3844f92d6657) studies the orientation-cube topology, whereas the present chamber triangulation lies in an ordinary geometric cube of order coordinates. Both have genuine named faces, but neither is inferred from the other; no nerve equivalence or Hilbert-third generalization is claimed.
