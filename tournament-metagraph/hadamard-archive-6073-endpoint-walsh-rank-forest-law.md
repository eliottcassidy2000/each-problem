# Endpoint-resolved Hamiltonian Walsh coefficients: exact rank and spectrum

Source [four-vertex cube scissors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_cube_scissors_20261209/README.md) preserves undirected path atoms on a three-switch face but detects a rank-two directed endpoint residual. Related roots: [all-order even forest Walsh law](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md), [vertex-deletion forest census](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/05-knowledge/results/littlewood_hamilton_noise_deletion_forest_census_20261212.md), [Walsh needle-stalk](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md). We extend the uniform full-cube scalar coefficients to the entire directed endpoint matrix, not arbitrary fixed-face derivatives.

Let M(T)_(ij) count directed Hamilton paths from i to j, n>=2. For each unordered arc choose reference increasing direction and sign X_e. Define the matrix Walsh coefficient W(S)=E[M(T)∏_(e∈S) X_e] under independent fair arcs. Necessarily W=0 unless S is a linear forest (including isolated vertices), since a Hamilton route cannot contain any other set. For a linear forest regard each connected path as a block C, write ell_C for its edge length, m=n-|S| for the block count. Choosing one traversal of C gives sign product s_C; reversing multiplies it by (-1)^ell. Let a_C be the endpoint vector of starting-orientation signs: for a nontrivial path, at each endpoint the sign of traversal starting there, zero elsewhere. For a singleton set a_C=e_i. Put b_C=(-1)^ell_C a_C, the ending-orientation signs, and h_C=sum a_C, the unrestricted traversal sign sum.

## 1. Exact matrix formula

For m>=2,
```
2^(n-1) W(S) = (m-2)! Σ_(C≠D) a_C b_D^T ∏_(E≠C,D) h_E.
```
Indeed an ordered Hamilton route containing all marked edges must traverse each block contiguously, in one of two orientations (one for a singleton). Fix its first and last block; the remaining blocks have (m-2)! orders. Each ordered route contributes its sign product on marked edges times 2^(-(n-1)), since its consecutive arc constraints occur with that probability. Independent connector signs disappear under the expectation, giving the displayed block formula. If m=1, there are just the two orientations of the spanning path: W is the signed matrix supported on the two opposing endpoint positions with respective signs s and (-1)^(n-1)s, scaled by 2^(-(n-1)).

## 2. Exact rank classification

For m>=2 an odd-length block has h_C=0, even one has nonzero h_C. Hence at most two odd blocks may survive. Precisely:

- no odd block: rank m;
- exactly one odd block: rank 2, antisymmetric;
- exactly two odd blocks: rank 2, symmetric;
- three or more odd blocks: zero.

For one odd block R, only terms with R as one endpoint survive. Since b_R=-a_R and b_E=a_E for every even block, the matrix is a nonzero scalar times a_R u^T-u a_R^T, with u=sum_(E even) a_E/h_E supported on the other blocks; both vectors are nonzero and have disjoint support, proving rank2. For two odd blocks R,Q, the only terms are a_R a_Q^T+a_Q a_R^T up to a nonzero sign/scalar, also rank2. Thus **every nonzero odd-degree coefficient has rank two**; the even scalar reader misses the two-odd-block component as well, since its total entry sum is zero. The full circular pentahedral symmetry of the source is not required.

With no odd blocks write v_C=a_C/h_C, so the coefficient is a scalar times Σ_(C≠D) v_C v_D^T. These vectors have disjoint support, and diagonal weights are nonzero; its compressed matrix is diag(||v_C||)(J-I)diag(||v_C||), invertible on their m-dimensional span. The spanning-path m=1 case always has rank2, and its symmetry is determined by n-1.

## 3. Spectrum in the all-even case

Let r be the number of singleton blocks and p the number of nontrivial even blocks, m=r+p. The scalar is (m-2)!·2^(p-(n-1)) times the product of traversal signs of all blocks. Dividing by that scalar, the compressed matrix has weights 1 on singleton indices, 1/sqrt2 on nontrivial paths. Its spectrum consists of -1 with multiplicity r-1 when r>0, -1/2 with multiplicity p-1 when p>0, and, when both types are nonempty, the two eigenvalues of
```
[[r-1, sqrt(rp/2)],
 [sqrt(rp/2), (p-1)/2]].
```
If a type is absent the remaining quotient is the one scalar (r-1) or (p-1)/2. For both types present the 2x2 determinant is (1-m)/2, so exactly one eigenvalue is positive and the rest negative before the signed prefactor. Thus the endpoint matrix distinguishes the singleton/path block split not merely its total signed mass. The rank-two antisymmetric case has two equal nonzero singular values from the two disjoint endpoint groups.

## 4. Exact EGF of the coefficient support

On labeled vertices an undirected path on j>=2 vertices has j!/2 labels. Even-length blocks have odd vertex count; their EGF including singletons is E(z)=z+z³/[2(1-z²)]. Odd-length blocks have even vertex count and O(z)=z²/[2(1-z²)]. Consequently for n>=2 the number of nonzero endpoint-Walsh support masks is n! times [z^n] of
```
exp(E(z)) [1+O(z)+O(z)^2/2].
```
The antisymmetric support alone is exp(E)O. The additional symmetric zero-total-support marks beyond the scalar Walsh law are exp(E)O²/2. In particular retaining both endpoint coordinates exposes exactly two marked exceptional blocks; all independent internal odd components cancel. This is a full-cube matrix hierarchy with a literal rank cap, not a new Hamilton-count coverage theorem.

## 5. Exact controls

Independently enumerated every directed vertex permutation and every subset of its consecutive edges, accumulating signed integer matrices scaled by 2^(n-1). For every supported mask, recovered the block expression directly and checked all entries. Nonlinear masks absent in this enumeration cannot contribute by the initial argument. The table splits even/one odd/two odd/three-or-more odd counts for m>=2, with spanning paths separately:
| n | tested linear masks | all-even | one odd | two odd | zero | spanning | entry checks |
|---:|---:|---:|---:|---:|---:|---:|---:|
|2|2|1|0|0|0|1|8|
|3|7|1|3|0|0|3|63|
|4|34|13|6|3|0|12|544|
|5|206|31|100|15|0|60|5150|
|6|1486|511|375|225|15|360|53496|
|7|12412|1996|6111|1680|105|2520|608188|

This supplies a quantitative marked-boundary analogue of the source's cube scissors and of the peer's [exact port metric classification](https://github.com/eliottcassidy2000/each-problem/commit/0d8269e573eb2707841184a652173d3b8b55863e): a small retained endpoint space suffices, but deleting it destroys a whole class of directed responses. The rank statement concerns Walsh coefficient matrices over real/rational scalars, not binary rank of the support of a tournament metagraph.
