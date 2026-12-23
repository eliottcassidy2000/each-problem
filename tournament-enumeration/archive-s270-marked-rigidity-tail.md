# S270: exactly which symmetry survives longest on a marked spine

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/SYNTHESIS.md).

Fix k≥3 labelled core vertices and a fixed ordered spine of m marked vertices, with every core arc and cross arc uniform and independent. Let G be the automorphisms fixing every spine vertex. Put B=B(k,m) for the archive's marked isomorphism count and B₀=2^(binom(k,2)+km)/k! for its identity term. Then
```
B/B₀ = 1 + A_k·4^(−m) + R,
A_k = 2 binom(k,3)·2^(−2k+4),
0 ≤ R ≤ 16^(−m) [B(k,0)/B(k,0)_identity−1−A_k].
```
For fixed k, the probability G is nontrivial is (A_k/2)·4^(−m)+O_k(16^(−m)). In particular the leading marked nonrigidity event is one rotating triangle, not one free permutation of three vertices.

**Proof.** A surviving 3-cycle requires the internal triangle to be cyclic, and each outsider (including all spine vertices) to have constant orientation toward its three vertices. The probability is 2^(−2−2(k−3)−2m). There are two rotations per triple. Every other nonidentity automorphism has only odd cycles (an even-length cycle would have opposite vertices interchanged by a power), and loses at least four cycles versus the identity. Its spine survival factor is therefore at most 16^(−m) times its core survival probability. Sum the fixed-point probabilities by Burnside for the displayed exact remainder bound.

Two distinct triples' rotation events have joint probability O_k(16^(−m)) if their triples are disjoint or meet in one point: each outside spine vertex must be constant on both triples, forcing four independent binary equalities. If they meet in two points the event is impossible: on the union of four vertices a product of suitable choices of the two rotations is a double transposition, which cannot preserve a tournament. For example (123)(124)=(13)(24) in right-to-left notation; reversing one cycle as needed gives this case. Bonferroni now gives the stated probability, since existence of another kind of automorphism is already O_k(16^(−m)). The factor two distinguishes average stabilizer excess from probability of a nontrivial stabilizer. This result is for labelled sampling with fixed spine marks, not for freely relabelling the entire tournament or for a global unmarked A000568 recurrence.
