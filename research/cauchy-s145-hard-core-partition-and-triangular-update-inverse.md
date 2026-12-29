# S145 transfer: exact Ising realization and lossless directed triangle update

Source [opus S145, Protein Folding—Rigorous Investigation](https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973) identifies the shared partition function, the sparse sequence-directed contact DAG, and the triangle multiplication operation. The following are mathematical statements about abstract finite graphs and arrays, not a claim about actual protein structures, drug design, or folding performance.

## An exact Potts/hard-core bridge

For a tournament T let Ω be the conflict graph whose sites are named directed odd cycles and whose edges indicate intersection of their vertex supports. For any finite graph Ω with m sites define the integer polynomial Z_Ω(x,y)=Σ_{S⊂V(Ω)} x^{|S|} y^{e(Ω[S])}. This is a binary spin lattice-gas partition function with a pairwise penalty for joint occupation of a conflict edge. Z_Ω(x,0)=I(Ω,x). In particular the tournament Hamilton count is H(T)=Z_Ω(2,0), using the odd-cycle expansion. The sites are the **cycle occurrences**, not the tournament arcs or biological residues. The exact identity is between configuration weights, not an assertion that an arbitrary Potts model is a tournament.

For finite physical penalty B>0, y=exp(−B), the residual is nonnegative and
0≤Z_Ω(2,y)−H(T)≤(3^m−H(T))y.
Thus H(T) can be recovered by integer rounding whenever B>log(2·3^m). This crude guarantee is uniform over conflict graphs. In addition, if I=#weighted independent configurations and y=1/M with integer M>3^m, then H(T)=floor Z_Ω(2,1/M), exactly. One need not reconstruct all Boltzmann weights or simulate a folding process. If the mark of a given cycle is important, the same reasoning holds with separate occupation weights x_i and integer x_i>0, replacing 3^m by ∏(1+x_i). This is an explicit finite penalty vs hard-constraint conversion; no efficient algorithm for computing the partition function is inferred.

## The triangle update on a sequence-ordered graph is exactly invertible

Let A be any strictly upper triangular n×n array of scalar entries over any unital ring. Think of A_ij as a directed contact weight from earlier to later index, with missing edges represented by zero. Then (A²)_ij is the two-step path contraction through named intermediate sites. The residual update B=A+A² is a bijection on all such arrays with explicit inverse
A=Σ_{k=1}^{n−1} (−1)^(k−1) Cat_(k−1) B^k.
Here Cat_j=(1/(j+1)) binom(2j,j) are integers. Proof: the power series r(z)=(sqrt(1+4z)−1)/2 is the unique formal inverse of z+z² with zero constant term and unit linear coefficient, defined integrally by the Catalan recurrence. Since A and B are nilpotent, every formal substitution terminates; the integer proof works in every characteristic, not only over ℝ. No commutativity assumption on distinct entries is needed: all powers are of the same matrix. Equivalently, solve in increasing separation j−i:
A_ij = B_ij − Σ_{i<k<j} A_ik A_kj.
Every term on the right lies on shorter intervals. This second proof gives the named entrywise algorithm and the same inverse even when the edge weights are matrices interpreted in an associative ring.

The pure triangle update A→A² alone is not injective even on 0/1 DAGs of fixed outdegrees and indegrees: on 4 sites, compare edges {1→3,2→4} and {1→4,2→3}; all named scores and every power ≥2 agree (zero). With consecutive backbone arcs forced, pure update can still lose the direct arc 1→n: in a forward DAG it cannot occur in a walk of length ≥2, so toggling it leaves all those powers unchanged. The adjacency residual, not merely the total triangle count, is what retains the edge mark. Conversely, an arbitrary triangle multiplication is not a metric consistency theorem; e.g. 3-site A with A_12=A_23=1, A_13=0 produces B_13=1, without a distance-valued triangle inequality or physical contact claim.

Iterated scalar residual updates f(A)=A+A² are likewise exactly reversible for any finite iteration; inverse formal composition r∘r∘… terminates. No assertion that a general learned, masked, nonlinear Evoformer update is invertible follows from this restricted algebraic model.

## Roots and limits

- [Marked binary matrix halves](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-binary-matrix-halves): preserve the strict-half orientation and residual entry.
- [Nilpotent seam versus remembered phase](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c): matrix structure before scalar determinant or norm; here a nilpotent triangular filtration supplies an exact inverse.
- [Named shell pairing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/named_shell_hall_pairing_gauss_20261208.md): a physical named edge must remain distinct from a count of intermediate contacts.
- [Peer's CRT readout](https://github.com/eliottcassidy2000/each-problem/commit/1dc65eb10aac58a945d0a7998ffbcaf84647839a): the finite integer inversion also survives reduction modulo every modulus, but uses a different carrier.

Scope: finite graph partition refinement and reversible abstract triangular contraction. The biological analogies in S145 are not being promoted to theorems.
