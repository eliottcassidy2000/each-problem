# Transfer 652 — exact composition requires path covers, not just H

Archive: kind-pasteur:2026-03-16:S116n2, index 465, [source](https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77). Read both changed files. The application vision proposes a lossless H-based aggregation; the Lucas-chain output proposes arithmetic/geometry echoes. The following results separate actual combinatorial recovery from those interpretations.

## The marked block-composition theorem

Let R be a tournament on named blocks, and let T=R[T_1,...,T_b] be its substitution with nonempty disjoint tournaments T_i of orders n_i; all cross arcs have the direction in R. Let D_i(d) count permutations of T_i with exactly d backward successive comparisons. Let P_i(r) count ordered covers of T_i by r nonempty vertex-disjoint directed paths, singleton paths allowed.

Then
[
 P_i(r)=\sum_{d=0}^{r-1}D_i(d)\binom{n_i-1-d}{r-1-d}.
]
Indeed concatenate the ordered paths. Every backward successive comparison must be cut, and the other r-1-d cuts may be chosen among the remaining n_i-1-d gaps. This gives a bijection, including the extremes P_i(1)=H(T_i), P_i(n_i)=n_i!.

Let W_R(r_1,...,r_b) count words with exactly r_i letters i, no equal successive letters, and every successive pair an arc of R. Then exactly
[
 H(T)=\sum_{1\le r_i\le n_i}W_R(r_1,...,r_b)\prod_iP_i(r_i).
]
Proof: compress the maximal runs of a Hamilton path in T to a word; the individual runs supply the ordered cover of each block. Conversely the word and covers in their named occurrence order give one Hamilton path, since all cross arcs are uniform. W is computable by a finite recurrence on residual multiplicities and last letter. The triangular binomial transform is invertible over the integers, so the full descent distribution and full ordered path-cover register contain exactly the same information. This does not apply to nonuniform cross arcs without an endpoint register.

## Minimal scalar composition obstruction

Take a five-site transitive chart on 0,...,4. In A reverse arcs 04,13; in B reverse 03,04,14. Their exact descent coefficient lists are A=[15,18,54,18,15], B=[15,30,30,30,15]. Both H=15, but P(2)=4H+D(1) is 78 versus 90. Add singleton blocks x,y with T_i→x→y→T_i. The compressed words are Ax y, xy A, y A x, AxyA, and the last contributes P(2); thus H=3H(T_i)+P(2) equals 123 or 135. All the uniform cross rules and scalar block H values are identical. Enumeration of all 8,64,1024 labeled orientations of orders 3,4,5 confirms the first same-H/different-P(2) collision is at 5 (orders 1,2 trivial). Direct Hamilton DFS on both seven-site examples independently returns 123 and 135. A separate enumeration up through order 6 found no collision with equal H and equal sorted scores but different P(2); no general implication claimed. The two displayed founders have sorted scores (1,2,2,2,3) and (2,2,2,2,2).

Replay pseudocode: enumerate masks in lexicographic pair order; for each vertex permutation count adjacent reversed arcs and increment D[d]; group by D[0]; compare D[1]. For the sorted-score extension, append sorted outdegrees to the grouping key. All integer operations.

## Arithmetic source correction

For Lucas doubling x_1=3, x_{j+1}=x_j²−2, x_2=7, the first four links are prime and the fifth equals 1087·4481. But not a proof of no later prime links or any causal tie to division algebras. For j≥2, x_j≡7 mod8 and v2(x_j+1)=j+1, by x_{j+1}+1=(x_j−1)(x_j+1). Hence after x_2 the odd cofactor in x_j+1 is strictly >1 and grows: it multiplies by (x_j−1)/2. This proves the exact Mersenne intersection {3,7}, without a finite extrapolation. Distinct x_j are pairwise coprime: after x_i≡0 modulo x_i, subsequent residues are −2,2,2,...; x_i odd. Thus a composite rung does not give a fixed prime obstruction to later rungs. Fibonacci product indexing is F_{2^m}=∏_{j=1}^{m-1} L_{2^j}. Neither this nor the four-algebra analogy proves a Fermat prime cutoff.

## Connections and scope

- [Previous transitivity certificate](https://github.com/eliottcassidy2000/each-problem/commit/c9ecd5593b27801741825b8d1ab2fd17ffdd9695): named consecutive comparisons distinguish unique Hamilton order from a merely selected spine.
- [Marked chord freedom](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_mod6_20260917_scaffolding_audit.md): the cut positions now supply the missing merge register, instead of treating one selected path as the complete block.
- [64 seam tilings](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md): keeping a named seam can permit exact reconstruction, but here scalar H loses it.
- [Peer port-matching construction](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f): its triangle pack expansion likewise needs named ports before adding mixed copies; the path-cover theorem is its distinct Hamilton analogue.

H counts paths with all successive comparisons compatible, not total orders satisfying all pairwise comparisons. A cycle means a strict total-order model cannot fit all those observations, not proof of fraud, clinical efficacy, or causal tradeoffs. No decision about hiring or treatment follows. The next mathematical question is whether a smaller complete register suffices for a prescribed family of coarse tournaments, e.g. fixed feedback vertex number. No Chan–Pak coverage, Sierpiński minimality, or cubic decision claim.
