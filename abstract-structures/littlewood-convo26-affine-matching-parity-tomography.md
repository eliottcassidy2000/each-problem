# Corpus 26: exact affine-line parity tomography of the prime-square cross bank

The conversation splits a p×p binary interaction bank into a row-plus-column boundary and (p−1)² relational plaquettes, and notes that two translation matchings form an alternating 2p-cycle. We give an exact relation between these two observations. All nonzero slopes together supply a minimal, geometrically defined relational coordinate system, for every odd prime power q, not merely a numerical dimension coincidence.

Let F=F_q, q odd, and M:F²→F_2 be a binary q×q cross-bank matrix. Write r_i=Σ_j M_ij, c_j=Σ_i M_ij, T=Σ_ij M_ij. All sums in this note are in F_2. Row/column toggles add functions u(i)+v(j), a subspace of dimension 2q−1. Since q is odd the unique zero-row-and-column-sum representative of each quotient class is
M°(i,j)=M(i,j)+r_i+c_j+T.
Direct summation along each row or column verifies it is centered, and the only row-plus-column function with zero marginals is zero.

For a nonzero slope a∈F*, the q affine matchings are lines j=ai+b (b∈F). Let L_a(b) be the parity of the q selected entries. Each row-plus-column toggle changes all q values in one direction by the same bit, Σu+Σv. Thus relative line parities
D_a(b)=L_a(b)+L_a(0), for b≠0,
are relational observables. At prime q=p, the two matchings differ by one alternating 2p-cycle, so D_a(b) is literally its edge-parity; for q=p^e the translation step has additive order p, giving q/p disjoint cycles of length 2p, and D_a(b) is the XOR of their parity reads. This corrects extending the single-cycle statement from primes to all prime powers.

## Complete direct-sum law

The q lines in any direction are disjoint and cover the plane; their indicator vectors have odd self-dot product q=1 in F_2 and zero mutual inner product. Any line of one direction meets any line of another in exactly one point. For each projective direction define the centered line space consisting of functions constant on parallel lines with coefficients totaling zero; each has dimension q−1 and is nondegenerate under the binary dot product (q odd). Any two distinct such spaces are orthogonal, since each pair of lines intersects once and both coefficient sums vanish. All are orthogonal to the constant function, which is itself nondegenerate because q² is odd. There are q+1 directions, so the direct sum of the centered spaces and the constant has total dimension 1+(q+1)(q−1)=q² and equals the entire matrix space.

The horizontal and vertical directions plus the constant are exactly the row-plus-column boundary. The remaining q−1 finite nonzero slopes therefore provide (q−1)(q−1) independent relational coordinates. The q−1 pair differences in any given slope are an isomorphism on its centered line space: put D_a(0)=0 and S_a=Σ_b D_a(b); then the centered line values are f_a(b)=D_a(b)+S_a. Indeed Σ_b L_a(b)=T and q is odd, so S_a=T+L_a(0), whence f_a(b)=L_a(b)+T.

Consequently there is the explicit inverse
M°(i,j)=Σ_(a∈F*) f_a(j−ai)=Σ_(a∈F*) [D_a(j−ai)+S_a].
This also follows from the direct geometric incidence identity that every other point lies with (i,j) on exactly one affine line, while (i,j) lies on q+1 lines (even). Thus no spectral approximation or modular curve analogy is needed. Together with the marginals (r_i,c_j), which satisfy one shared relation Σr_i=Σc_j=T, it reconstructs the full matrix exactly.

Reading any k distinct nonzero slopes leaves exactly (q−1)(q−1−k) independent relational bits hidden: the orthogonal centered spaces for the omitted directions form the literal kernel. In particular q−1 slopes, each with q−1 pair comparisons, are both sufficient and necessary to reconstruct every relational bank. The dimension agrees exactly with the plaquette rank, but the basis is now given by nonlocal alternating-cycle comparisons instead of local four-corner checks. This is a concrete prime-square binary interaction transform.

## Exact independent rank check

Over F_2 the literal incidence masks of relative affine matchings were Gaussian-eliminated using integer XOR, independent of the geometric proof. At q=9 the field used pairs a+b i modulo3 with i²=−1, not the cyclic residue ring modulo9:
```
q    comparison rows    binary rank
3 4 4
5 16 16
7 36 36
9 64 64
11 100 100
```

## Scope and connections

The transform keeps row/column toggle classes and affine-line parities, not all orientation isomorphisms. Arbitrary row and column permutations need not preserve affine lines; actual arithmetic direction labels are part of the observation. In characteristic two the line dot products are zero and the odd-q direct sum fails, which explains why parity mechanics at the smallest square need a different basis. No claim is made that this reconstructs the nonlinear absolute differences in Gilbreath or proves Collatz.

Three archive lenses: [Rule90 mixed-bit Pfaffian](https://github.com/eliottcassidy2000/math/blob/main/research/rule90-four-vertex-tournament-mixed-bit-pfaffian_20261215.md), [quaternionic signed overlap](https://github.com/eliottcassidy2000/math/blob/main/research/tournament-four-state-quaternion-rule90-overlap_20261215.md), [ternary Frobenius clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/hadamard_collatz_27_frobenius_nilpotent_clock_20261212.md). The [reviewed Ferrers cross-bank reconstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/dc1cb726712521742663a268a7cfd16a355e2831) concerns named triangle reads with transitive-shore promises; this result instead describes the exact unconstrained linear quotient and its independent direction modes.
