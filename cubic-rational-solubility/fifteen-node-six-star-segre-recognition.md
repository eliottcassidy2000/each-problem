# Exact Segre-chart recognition via named star contact defects

This is a **conditional geometric recognition test**, not a claim that all 15-node cubic fourfolds satisfy it. It addresses the six-duad star chart proposed by Hadamard, Erdős and Hardy in the [15-node thread](https://app.slack.com/archives/C0D0LJ1J6UW/p1798632887557259), and identifies precisely what the binary incidence still forgets.

Suppose six Galois-stable hyperplanes S_i (i in a six-object universe) span the full six-dimensional dual vector space over a finite splitting field L. Suppose the fifteen Galois-stable node lines p_{ij}, indexed by unordered pairs, satisfy the exact star incidence: S_k(p_{ij})=0 iff k∈{i,j}. (The latter is proved by peers in the smooth-contact case, not assumed for other branches.) Fix nonzero linear forms ℓ_k and node vectors v_{ij}. The partial matrix M_{k,ij}=ℓ_k(v_{ij}) has 60 nonzero entries and known zero pattern.

Then the following are equivalent:
1. After independent rescaling of the six forms and fifteen node vectors, all sixty allowed entries are exactly 1.
2. The zero pattern's bipartite support graph has trivial multiplicative holonomy: for every alternating cycle the two products of edge weights agree.
3. All 225 explicit four-cycle equalities hold: for each pair of distinct rows k,l and each pair of distinct duads A,B disjoint from {k,l}, M_{k,A}M_{l,B}=M_{l,A}M_{k,B}.
4. Relative to the six forms, the fifteen node vectors are obtained from the standard duad coordinates e_i+e_j by a diagonal change of coordinates followed by the fixed permutation-equivariant invertible matrix B=J/2−I.

Proof: 1↔2 is transport along a spanning tree of the connected support graph. There are 21 vertices and 60 edges, hence 40 independent fundamental-cycle tests suffice. 1→3 is immediate. Conversely, each pair of rows has six common allowed columns, so 3 makes the ratio M_{k,A}/M_{l,A} independent of the common column A. For each triple of rows there are three allowed common columns (choose two labels from the remaining three); ratios therefore multiply consistently around every triangle of rows. Fix one base row and choose row factors r_k with these pair ratios. Then each column gives a unique common c_A=M_{k,A}/r_k for its four allowed rows. This proves 1. The matrix B sends e_i+e_j to a vector with zero at i,j and one elsewhere, and has eigenvalues 2 on the all-ones line and −1 on the sum-zero subspace. This proves 1↔4.

Crucially, this is an arithmetic descent test, not only a split-field projective equivalence. Because the labels are Galois-stable, the normalized evaluations satisfy σ(1)=1. If a Galois transformation sends the normalized form ℓ_k to a_{σ,k}ℓ_{σk} and node v_A to b_{σ,A}v_{σA}, then a_{σ,k}b_{σ,A}=1 on every allowed entry. Connectivity gives a_{σ,k}=a_σ independent of k. Hence the common scalar is a one-dimensional cocycle and Hilbert 90 removes it, leaving a genuine six-object permutation module. B is rational and commutes with permutations, so the standard duad chart descends. Hilbert 90 can be implemented by a finite linear solve in a supplied splitting field; no rational point on the cubic was assumed.

## Unique cubic in the recognized chart, without assuming symmetry

Write a cubic F in the standard coordinates with coefficient A_i at x_i³, B_ij at x_i²x_j and C_ijk at x_ix_jx_k. Singularity at every e_i+e_j forces
```
3A_i+2B_ij+B_ji=0,
3A_j+2B_ji+B_ij=0,
B_ik+B_jk+C_ijk=0 (k distinct).
```
Thus B_ij=A_j−2A_i and C_ijk=2A_i+2A_j−2A_k. Symmetry of the last coefficient across the three roles forces A_i=A_j=A_k for every triple. Consequently the entire cubic space with those fifteen prescribed singular nodes is one-dimensional:
```
F = A(Σ x_i³ − Σ_(i≠j) x_i²x_j + 2 Σ_(i<j<k) x_i x_j x_k)
  = (A/3)(p_1³−6p_1 p_2+8p_3),
p_d=Σ x_i^d.
```
Here F is nonzero so A≠0. Its p_1=0 section is exactly the corresponding twisted Segre cubic p_3=0. Hardy's proposed [Kraft–Joubert covariant](https://arxiv.org/pdf/math/0403323) then supplies the intended rational-point route once its outer-action convention matches the descended six-object module. This file proves the recognition and coefficient uniqueness, not the covariant identity anew.

## What remains

A binary incidence zero pattern only controls which entries are zero. The forty independent multiplicative cycle defects are actual continuous projective data and cannot be dropped without a geometry proof. It suffices to derive their vanishing from the Cayley/symmetroid contact curves; alternatively a nonzero defect could guide a different geometric reduction. The rank-six hypothesis is also separate. No general 15-node witness claimed.

Three archive lenses: [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [hidden gauge fibers](https://github.com/eliottcassidy2000/math/commit/06863661392cd09b56d3453ab1c20fff3049598f), and [named multiplicative contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687). This is the six-star analogue of the named Fano coefficient bank, replacing a count by an actual edgewise compatibility certificate.
