# Exact signed-cycle repair of OCF after a tournament arc deletion

Pass 308/5413, actual44 raw45, [KPS S20](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184). The archive reports that ordinary OCF fails on arc-deleted or contracted digraphs, hence naive deletion-contraction induction fails. Instead, there is an exact signed defect-cycle formula for every single missing arc, and a deletion-ratio conservation law across all arc deletions.

## General signed packing for arbitrary loopless digraphs

Let A be the zero-one adjacency (both arcs or neither allowed), B=J−A, X=diag(x_i). Work in Q[x_i]/(x_i²), so repeated use of a site vanishes. The formal generating function for simple directed paths, including singleton paths and the empty object, equals
  1+1ᵀ X(I−AX)⁻¹1 = det(I+BX)/det(I−AX)
by the matrix determinant lemma. This is the squarefree walk determinant identity in the [Irving–Omar matrix algebra framework](https://arxiv.org/abs/2412.10572). Taking its formal logarithm and expanding traces, the weight of a labelled cyclic order of length k≥2 is
  1[all directed edges present in A] + (−1)^(k+1)1[all directed edges present in B].
The singleton weight is 1, since A_ii=0,B_ii=1. All repeated-site walks vanish; division by k removes the k possible cyclic starts. Exponentiating therefore gives the coefficient of x_{all} as a weighted sum of disjoint directed cycle orders, with uncovered sites contributing 1. This is the exact general signed replacement for ordinary OCF. In a tournament B off the diagonal is Aᵀ, so reversing the cyclic orders of B pairs its supports with A and eliminates even cycles, doubling odd cycles.

## Exactly one missing arc

Let e=u→v be deleted from tournament T, D=T−e, and let T' be T with e reversed. Off-diagonal Bᵀ for D has every arc of D plus both u→v and v→u. Thus after reversing complement cycle orders, the old cycles of D cancel when even and double when odd; remaining defect cycles use the missing pair in one orientation, including the unique two-cycle (u,v). They all contain u,v, so a packing can select at most one of them. Deleting its sites leaves a tournament, where ordinary OCF applies. Writing F(D)=I_odd(D,2), we obtain the exact correction
  **H(D)−F(D)=−H(T−{u,v}) + Σ_{C in T uses e or T' uses reverse e, |C|≥3} (−1)^(|C|+1) H(T−V(C)).**
Each actual cyclic order is counted; the two-cycle is counted only by the initial negative term. This is no longer a naive unsigned deletion-contraction: the signed defect includes complement-only even cycles, which ordinary odd-cycle packing omits. The determinant ratio works also for contractions, but there may be many missing/double pairs so the single-defect simplification is specific to one deleted arc.

A second read of the same defect is
  δ_e=2Σ_{odd C⊃e} H(T−V(C))−W_e,
where W_e counts Hamilton paths of T using e. This follows directly by subtracting ordinary OCF of T and noting that no two disjoint cycles can use e. W_e is the marked endpoint convolution through that arc, as in [pass299](https://github.com/eliottcassidy2000/each-problem/commit/bd562b702232f248cc3235260b2ae6a1bbc072bf).

## All-edge conservation law

Summing δ_e over the arcs of T, each Hamilton path occurs in exactly n−1 arc reads. On the cycle side each selected cycle C contributes |C| times its residual count. By the deletion-ratio identity in [S18g](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d) or [pass305](https://github.com/eliottcassidy2000/each-problem/commit/66365e35713c438a7d2d5318ca735d16153c6a40),
  2Σ_C |C| H(T−V(C)) = nH(T)−Σ_v H(T−v).
Therefore
  **Σ_e [H(T−e)−I_odd(T−e,2)] = H(T)−Σ_v H(T−v)=H(T)(1−R(T)).**
This links an arc-deletion failure to the vertex deletion statistic rather than treating the failures as independent. In particular simultaneous equality for every arc requires R(T)=1. No unrestricted lower bound R≥1 is claimed here.

## Exact finite census

For every representative of orders 3 through 8 and every named directed arc, compute W_e via endpoint subset DP, sum the residual H over actual odd cycles using e, and verify the all-edge conservation identity. Counts below are representative-named arcs (not labelled-board weights):
| n | classes | marked arcs | equality | positive δ | negative δ | largest δ | smallest δ | all arcs equality classes |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 6 | 4 | 0 | 2 | 0 | -1 | 1 |
| 4 | 4 | 24 | 10 | 2 | 12 | 1 | -3 | 0 |
| 5 | 12 | 120 | 46 | 10 | 64 | 2 | -3 | 0 |
| 6 | 56 | 840 | 178 | 124 | 538 | 5 | -11 | 0 |
| 7 | 456 | 9576 | 1130 | 1580 | 6866 | 10 | -23 | 0 |
| 8 | 6880 | 192640 | 8202 | 33074 | 151364 | 51 | -105 | 0 |
At n4 an independent labelled sweep of all 64 orientations×6 arcs gives 144 equality, 48 positive and 192 negative (37.5% equality, correcting the archived reported rate). No ordinary class of n=4,...,8 has simultaneous equality on every arc; C3 does.

Three archive lenses: [S20 deletion-contraction failure](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184), [named endpoint kernel](https://github.com/eliottcassidy2000/each-problem/commit/425697214752ada6f30ec97aa3bfbbd9ad38c6fa), [bivariate deletion-ratio wrapper](https://github.com/eliottcassidy2000/each-problem/commit/66365e35713c438a7d2d5318ca735d16153c6a40). The [all-length connected overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) similarly keeps actual named cycle supports; here the complement-only missing-edge cycles form a clique, so the signed correction is linear. No claim that OCF itself extends unsigned to arbitrary digraphs.
