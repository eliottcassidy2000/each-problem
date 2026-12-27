# Transfer 936 — Exact multi-chart dark-mode observability, with an integral repair

Source [Opus S93b](https://github.com/eliottcassidy2000/math/commit/9a620fbc448dbc7ad8bfd19382e6e4860e901dc6), an assessment of Napolitano's proposed gl(4,R) model. The archived 6+10 split motivates a precise linear experiment. The paper's reported benchmark and layer-transition claims remain unverified here; the primary DOI [10.5281/zenodo.19080172](https://doi.org/10.5281/zenodo.19080172) could not be retrieved in this pass. We prove a standalone statement about matrix observations, not a model of a trained transformer.

## 1. Three charts uncover all but one real mode

Let X be an unknown real n×n matrix and G a positive definite symmetric matrix. The chart read is
```
A_G(X)=GX−X^T G.
```
If G=C^TC, it is the skew part of CXC^−1 up to multiplication by C^T and C. In the Euclidean chart G=I, its kernel comprises symmetric matrices (dimension n(n+1)/2). At n=4 this is exactly the visible/dark split 6+10, but it is a metric-dependent projection, not a decomposition into ten Casimir elements. Symmetric matrices are not an ideal or a Lie subalgebra: their commutator is skew, and the center of gl(n) is just the scalar matrices.

Take three charts G_1=I, G_2=D=diag(d_1,...,d_n) with pairwise distinct positive entries, and G_3=I+J, with J all ones. The joint kernel is:
```
after G1: symmetric X, dimension n(n+1)/2;
after G2: diagonal X, dimension n;
after G3: scalar X, dimension 1.
```
Proof: after the first observation, X is symmetric; the second is [D,X], so all off-diagonals vanish. For a diagonal X the third reads x_jj−x_ii at pair i,j. Thus all diagonals agree. A trace read completes recovery over R; a named diagonal entry is an alternative that works integrally.

More generally if the second chart has eigenvalue multiplicities m_i, its joint dark dimension with the first is Σ m_i(m_i+1)/2. When the second chart has simple spectrum and the third has off-diagonal support graph K in this basis, the remaining dimension is the number of connected components of K. This gives literal endpoint locality: a spanning tree of third-chart measurements suffices. Orthogonal conjugation alone cannot change the first kernel at all. The chart count 3 is minimal for full real recovery modulo scalars among these metric skew reads: with any two positive definite metrics, normalize the first to I and orthogonally diagonalize the second, leaving at least n independent diagonal directions.

## 2. Exact integer obstruction and field-dependent rank

Choose d_i=i+1 for i=0,...,n−1. The three-chart integer observation matrix has rank n²−1 over Q but its integer cokernel has a torsion subgroup
```
⊕_(i<j) Z/|d_i−d_j| = ⊕_(k=1)^(n−1) (Z/k)^(n−k).
```
Proof using actual unit pivots. First use each A_I entry to replace one variable in the pair (x_ij,x_ji) by their difference; these are unimodular pivots. In the remaining symmetric variables, the second-chart rows read (d_i−d_j)x_ij. The third-chart rows read the differences of row sums of the symmetric matrix, because [J,X]_ij = sum_k x_jk−sum_k x_ik. Replace each diagonal variable by its row sum, an integer unimodular change keeping all off-diagonal variables. The third chart now acts as a graph incidence matrix on row-sum variables independent of the second chart. Its spanning-tree pivots are units, leaving one scalar direction. The torsion is therefore exactly the listed independent gap factors; the rectangular map may also have a free cokernel.

For any prime p, the joint kernel dimension is 1+Σ_a binom(m_a,2), where m_a counts d_i of residue a mod p. In particular for n=4 the real kernel is one-dimensional, but mod2 it is dimension 3 and mod3 dimension 2. The torsion here is (Z/2)^2⊕Z/3, not an invisible real Casimir sector.

## 3. Binary metric chart repair, with minimal size within its restricted vocabulary

Instead of one integer diagonal chart with different integer entries, use b=ceil(log2 n) two-level diagonal charts
```
D_l=diag(1+bit_l(i)), i=0,...,n−1.
```
Each site has a distinct bit vector. Keep I and I+J. Then the observation map has rank n²−1 over every field, and it has an integral left inverse modulo the scalar direction. For each i<j choose a bit l separating the sites. The first read gives x_ij−x_ji. Subtracting d_j times that read from the selected D_l read gives (d_i−d_j)x_ij, a unit ±1. Therefore every off-diagonal entry is recovered integrally, with no division by 2. The third chart then gives the diagonal differences along any spanning tree after subtraction of already known off-diagonal terms. One designated diagonal determines the scalar. This is an n²−1 scalar reading bank (one first read and one binary separating read per unordered pair plus n−1 final tree reads), which is information-theoretically minimal modulo scalars. Its integer Smith invariant factors are all 1. It is not necessary to invert the metric after reduction mod p; the integral antisymmetric forms A_G are the actual readings.

With the restricted vocabulary of two-level diagonal charts between I and I+J, b is also necessary: if two index codewords coincide, their first-two-stage symmetric block has an additional off-diagonal degree of freedom. The final J chart constrains row-sum differences only; varying that off-diagonal and compensating the two diagonals leaves every read unchanged. Thus fewer than ceil(log2 n) bits cannot recover modulo scalars. At n=4 the 6+10 split evolves into a 6+6+3 collection of selected readings, without the mod2/3 torsion of the three-chart design.

Exact modular replay: n=2,...,12, p=2,3,5,7,13 (55 ranks). Binary charts always rank n²−1; at n=4 the original three-chart ranks are 13,14,15,15,15. The proof, unlike the checks, covers every dimension and characteristic.

## 4. Tournament translation and limits of the empirical analogy

For an antisymmetric edge array x_ij (e.g. signed tournament adjacency) the vertex score s_i=Σ_j x_ij observes only n−1 dimensions of the n(n−1)/2 edge space. The score-invisible space consists of circulations, dimension (n−1)(n−2)/2. For triangle circulation c_ijk=x_ij+x_jk+x_ki, one has the exact reconstruction
```
n x_ij=s_i−s_j+Σ_k c_ijk.
```
Thus the score-dark space is directly measurable by triangle reads; it is not the ten-dimensional symmetric kernel of a four-matrix chart. The recent [named spectral theta effect](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) already supplies tournament examples where equal scores and spectra leave nonlinear Hamilton data distinguishable. Likewise [Ramanujan's Schur-Q observer](https://github.com/eliottcassidy2000/each-problem/commit/9564ba8724a21dea17cd8a7c04531f297fb19037) uses a provably sufficient bank of additional readings; the three-metric and integral binary constructions here are explicit rank-separation results rather than a reinterpretation of a chosen projection.

The archived assessment should not equate spanning a 16-dimensional vector space with having a verified gl(4,R) bracket: closure and structure constants must be checked against an independently specified product. Nor does a nonconstant trajectory guarantee curvature: A=dφ on a scalar commuting chart can vary with zero curvature, and any pure gauge connection can have zero curvature. A fitted error curve or a gap-derived depth selected after observing the benchmark is not an independent predictive law. To test an empirical dark-mode hypothesis one would need held-out labels, pre-specified projection and extra-chart measurements, controls for rank and probe flexibility, and comparison to an equally expressive baseline. No model checkpoint, probe dataset, or intervention was executed here.

Archive lenses: [Napolitano gauge theory analysis S12](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/03-artifacts/drafts/napolitano-gauge-theory-analysis-S12.md), [route sophistication hidden observability sheaf](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/hypotheses/HYP-3095-lrc14-route-sophistication-hidden-observability-sheaf.md), [metric aliquot square-path source pins](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/aliquot_twenty/sourcepins/09_PROOFS.md). The exact chart changes and Smith factors give a concrete mathematical substitute for the claimed dark mode explanation; they establish neither a transformer gauge theory nor a benchmark accuracy result.
