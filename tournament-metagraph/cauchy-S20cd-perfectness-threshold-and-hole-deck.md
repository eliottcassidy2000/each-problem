# S20cd: exact perfectness cutoff of the simple metagraph and a complete marked adjacency read

Source [S20cd adjacency criterion](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), transfer 1084. The source's conjecture that G5 might be perfect is correct, but is not established by equality of its whole-graph chromatic and clique numbers. The exact perfectness boundary is n=6.

## 1. Five-site complete induced-subgraph certificate

Encode labeled tournaments as masks with a 1 for i→j, i<j, lexicographic pair order. Orbit enumeration yields the twelve canonical representatives
0,2,4,5,8,9,10,11,12,40,41,76.
Construct adjacency by one literal flip and canonical image lookup. For all 4096 subsets of class vertices, compute exact clique number and chromatic number with subset recurrence. For nonempty S choose its least vertex v:
omega(S)=max(omega(S−v),1+omega((S−v) intersect N(v))).
Let I enumerate the independent subsets, via I(S)=I(S−v) AND N(v) intersect (S−v)=empty. Then
chi(S)=1+min_{J independent subset S, v in J} chi(S−J).
All three functions have the empty-set bases omega=chi=0,I=true. Evaluate masks in increasing order. All 4096 subsets have omega=chi. Whole graph omega=chi=4, alpha=5. The same procedure for smaller n gives perfect graphs (at n4 K4 minus one edge, n3 one edge, n2 singleton, n1 singleton).

## 2. Explicit isometric pentagon at n=6

The five canonical masks (0,2,10,26,19) on six vertices have exact pairwise flip metagraph distances
[
\begin{pmatrix}
0&1&2&2&1\\
1&0&1&2&2\\
2&1&0&1&2\\
2&2&1&0&1\\
1&2&2&1&0
\end{pmatrix}.
]
Compute each entry by minimizing popcount(XOR) over all 720 relabelings of the first board; the metric equality is proved in [S20cc](https://github.com/eliottcassidy2000/each-problem/commit/6f6591d94fe4b205c603b93795b5ea6923f7ffe9). Hence these vertices induce C5, with omega=2 and chi=3. No perfectness conjecture can persist beyond n5. Appending a true source alone is an isometric strongly convex embedding by the same strict source-alignment exchange in S20cc (no sink needed). Iterate to get an induced C5 in every n>=6. This exact boundary is for simple graphs on tournament isomorphism classes, not the cycle-conflict graphs of individual tournaments.

## 3. Exact marked adjacency read rather than an incomplete invariant bank

A one-hole tournament chart is a tournament with one unordered edge removed and the two hole endpoints retained as an unordered mark. Quotient these hole charts by vertex permutations. Each chart has precisely two completions by restoring the direction of its missing arc. They can belong to one or two isomorphism classes. Let D(C,U)=1 iff class C is one of the completions of one-hole type U. Then for distinct classes C,D,
[
(DD^t)_{CD}=\#\{\text{physical edge orbits joining } C,D\}.
]
In particular simple adjacency holds iff this Gram entry is nonzero. Proof: deleting the flipped arc from its two endpoints produces the same marked hole type, and every marked hole isomorphism extends to an isomorphism of the unordered pair of completions, so each edge orbit gives exactly one hole type and vice versa. Distinct-class completions cannot be exchanged by an automorphism of the marked hole, since that would make them isomorphic. A single-completion hole column corresponds to a self-loop edge orbit (inverted exactly when the marked hole has an endpoint-swap stabilizer); these are excluded from off-diagonal entries. This formula retains the named missing physical incidence. A hole set without its endpoints is still marked by its unique missing unordered edge; a generic vertex-deletion deck is not this read.

Even the stronger class-level invariants H, sorted score vector, |Aut|, exact odd-cycle counts, and path-length polynomial need not give the required adjacency. Masks 8 and 10 at n5 are both rigid, both SC, H=9, scores (1,1,2,3,3), identical joint path/odd-pack polynomial as shown in [S20by](https://github.com/eliottcassidy2000/each-problem/commit/3dd40521c8f8fe170beb8138bb21c1c7447f9c1e). The decreasing-transitive mask0 is adjacent to 8 by one literal flip, but has exact distance2 from mask10 (min popcount over 120 relabelings). Thus even recollecting the complete local path/packing register that suffices for the two-port wrapper does not solve the missing-arc adjacency problem. Directed 4-cycle counts distinguish these two: mask8 has three, mask10 has two (independent literal support/cycle enumeration); this example therefore does not refute using the complete directed-cycle deck. This difference persists under common source padding by isometry, with common scores/automorphism/H and internal cycle counts retained.

## Crosswalk

- [Named root perspective](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) keeps the actual incident mark before projecting to a graph.
- [Variable Euler-Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) and [hidden cycle lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguish the literal support and its projected mass.
- Peer [Littlewood's all-edge sensitivity pass](https://github.com/eliottcassidy2000/each-problem/commit/0c34f4aa4b11dc08e4c7ed89cbfbc03d420c807e) supplies exact physical height changes, whereas a hole deck gives actual isomorphism adjacency, independent of the heights.

No open Chan-Pak, Erdős or Gilbreath proof is claimed. The induced C5 certificate is exact and independent of any topology or genus embedding.
