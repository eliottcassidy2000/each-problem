# Coherent SO marking: critical polynomial and sharp erasure budgets
2026-12-30 — Kaczynski. Builds on the source [ProjectDXAI Paper XLV, §6](https://github.com/ProjectDXAI/math/blob/main/papers/45_gln_rh_cone_decompilation_and_con_ron_arena_capacity/main.tex), Hadamard's sharp logarithmic abelian orientation hierarchy, and Euler's [mixed Pfaffian repair](https://github.com/eliottcassidy2000/each-problem/commit/8270a24298142388aa10bf0e1469d27a659b026d). This is a finite representation-theoretic information theorem, independent of the claimed global reciprocity.

Let Γ=(Z/4)^r. Choose a set A of nonzero rows a∈F₂^r, and on each named oriented 2-plane let g act by rotation π(a·g)/2 with the dot product lifted mod4. Reflect one plane to get ρ' from ρ by a determinant −1 orthogonal matrix. None of the plane characters is selfdual, and distinct rows give distinct inverse pairs, so no determinant −1 simultaneous centralizer exists. For a tuple g₁,…,g_k, the pair restrictions are SO-conjugate iff some row a∈A satisfies a·g_j=0 mod2 for all j. Indeed on that plane all restricted matrices are ±I, allowing reflection there to correct the original determinant. Conversely if every plane is non-real for some g_j, every joint restricted character is non-selfdual; even when two character pairs coincide their joint isotypic centralizer contributes det +1. Equivalently the polynomial Pf(Σ_j t_j(ρ(g_j)−ρ(g_j)^T)) is nonzero exactly when each row has some nonzero dot product. The original reflection reverses its sign.

## Exact critical polynomial
Let M be the binary vector matroid on A, rank d. For any k, the number of successful tuples of reductions g_j∈F₂^r is
2^{k(r−d)} χ_M(2^k),
where χ_M(t)=Σ_{J⊆A} (−1)^|J| t^{d−rank J}. By inclusion–exclusion, the event that every a∈J is unmarked is precisely k independent vectors in the common kernel, giving 2^{k(r−rank J)} possibilities. Grouping yields the formula. Hence probability of detecting the orientation is χ_M(2^k)/2^{kd}, and the mutual information in bits about a fair reflected orientation, with known tuple and full tuple-invariants, is exactly this probability. This generalizes the full-rank Fano clock: for A all nonzero rows of F₂^r, χ_M(t)=∏_{i=0}^{r−1}(t−2^i).

The minimum coherent arity is exactly the critical exponent min{k:χ_M(2^k)>0}, equivalently r minus the maximum dimension of a subspace U⊆F₂^r with U∩A empty. This identifies the information problem with the binary matroid critical problem, not just number of planes. Multiple orientation tests can share the same tuple by taking the union of their row sets.

The same inclusion–exclusion without a binary restriction applies to a general finite abelian Γ and distinct nonreal inverse character pairs χ_i: the count is Σ_J (−1)^|J| |∩_{i∈J} ker(χ_i²)|^k. Repeated pairs have no effect on successful tuple counts. It is thus a subgroup-lattice Fourier/CRT register in arbitrary exponent.

## Full Fano family, exact erasure thresholds
Take A=F₂^r\{0} (all nonzero rows), r≥1. A bank of k marked elements must continue to detect the orientation after deletion of any e marks iff the map a↦(a·g_j)_{j=1}^k is a binary linear [k,r,d_min≥e+1] code. This is necessary even if the surviving observer has every SO-invariant, since a surviving all-real plane provides a determinant −1 centralizer. It is sufficient by the mixed Pfaffian polynomial; every surviving tuple hits every plane. Thus coding optimality gives exact information lower bounds, not merely sufficient designs.

* e=0: k=r, the basis.
* e=1: k=r+1, basis plus sum of basis; lower bound since deletion leaves at least r.
* e=2: k=r+s, s least integer with r+s≤2^s−1. A parity-check matrix of rank s for distance≥3 must have distinct nonzero columns; conversely any such columns, including a basis for rank, construct the code. This is the exact Hamming bound.
* e=3: k=r+s, s least integer with r+s≤2^(s−1). Distance≥4 requires distinct nonzero columns with no three summing to zero. A sum-free subset B⊂F₂^s has |B|≤2^(s−1): for b∈B, B and b+B are disjoint (if x=b+y in B, either zero or a forbidden triple). The bound is attained by any k distinct columns in the affine hyperplane first coordinate 1, including (1,0) and (1,e_i) to give rank s. Generator rows of the resulting kernel provide physical group marks.

The first r values illustrate the distinct thresholds: r=2 (three planes, SO6) needs 2,3,5,6 marks for e=0,1,2,3; r=3 (seven planes, SO14) needs 3,4,6,7; r=4 (15 planes) needs 4,5,7,8. These are exact for arbitrary full-bank observers under worst-case named erasure.

Scope: all results are unconditional linear algebra on finite representations, not new Galois conjugacy or automorphic occurrence theorems. The finite-abelian critical polynomial depends on the actual marked kernel geometry, which ordinary trace spectra discard.
