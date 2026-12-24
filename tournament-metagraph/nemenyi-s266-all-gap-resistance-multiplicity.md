# All-gap resistance-resolved tournament multiplicity, including adjacent strong cores

Source [S266 separated-core electrical defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/geometry/PROOF.md) explicitly leaves adjacent strong cores outside its series formula. A concurrent [rank-one seam Kirchhoff factorization](https://github.com/eliottcassidy2000/each-problem/commit/00fa0efd5fc0175c5a5063d7b68b4933f0cc7518) motivates the following direct resistance proof and all-gap frequency compiler.

Let T be any nonempty tournament, C_i its consecutive SCCs, a_i,b_i their normalized start/end distributions, L_i their normalized internal path-shadow Laplacian. Attach new singleton s before all of T and t after all of T. Under normalization by H(T), every seam C_i→C_(i+1) has conductance matrix b_i a_(i+1)^T, hence total conductance1. Include the two exterior singleton blocks in this chain. For each original SCC put
```
K_i = L_i+diag(a_i)-a_i a_i^T+diag(b_i)-b_i b_i^T,
chi_i = (a_i-b_i)^T K_i^+ (a_i-b_i).
```
The superscript + means inverse on the mean-zero subspace (zero on the all-one direction). A singleton has chi=0. Each nontrivial block is connected because every path spans it.

**Exact seam separation.** For an arbitrary potential x, a seam from block i to j has energy
```
(b_i^T x_i - a_j^T x_j)^2
 + Var_(b_i)(x_i) + Var_(a_j)(x_j).
```
This is the second-moment expansion of a rank-one edge weight. In a unit s-to-t current all consecutive seam currents are1 by conservation, so mean-voltage drop across every seam is1. At each original block, incoming seam contributes a_i times that current minus its covariance matrix applied to x_i; outgoing contributes b_i times current plus its covariance applied to x_i. Kirchhoff's equation is precisely K_i x_i=a_i-b_i. Solutions are unique up to one additive constant per block; choose those constants consecutively so every seam's mean drop is1. This supplies a physical unit-current solution satisfying every node equation. Its local mean drop a_i^T x_i-b_i^T x_i is chi_i.

For a single core flanked by two singleton terminals, the same law shows the archived local rho(C)=2+chi(C). Thus delta(C)=|C|-1-chi(C). For a word of j original SCCs there are j+1 seams including added s,t. Summing voltage drops gives exactly
```
H(T)R_(actual added shadow)(s,t)=j+1+sum_i chi_i
                             = n+1-sum_i delta(C_i).
```
Here R uses the unnormalized actual shadow. For T with terminal singleton vertices already present, use them as terminals without adding new vertices; the corresponding result is n-1-sum_i delta(C_i). There is NO requirement of positive internal singleton gaps. Adjacent nontrivial SCCs have complete rank-one seams, not articulation vertices; the covariance calculation is the missing justification.

**Exact all-gap frequency compiler.** At fixed attained Hamilton count h, take the finite catalog W of ordered nontrivial strong core words, with length k(W), order s(W), defect D(W)=sum delta(core). For virtual external terminals, the above observation gives D(W) for EVERY gap composition, including zero. Hence the full ordinary-isomorphism generating series is
```
sum_W z^s(W) u^[D(W)]/(1-z)^(k(W)+1).
```
If actual first/last singletons are required, only the two end gaps must be positive. Then replace z^s by z^(s+2), leaving the denominator unchanged; the archived all-positive version used z^(s+k+1). Labeled counts use weight reciprocal of product automorphism orders and multiply the order coefficient by n!. All formulae retain the discrete formal additive rational defect mark. At h15 the triangle/strong-four words have D=1088/219, whereas R5 has D=4, even with adjacent cores and no singleton gaps (use exterior virtual terminals). This repairs exact finite frequencies, not just the asymptotic all-positive event.

Three old roots: S265 Kirchhoff rank-one connectors, S257 permutation-block geometry, and S266 unipotent singleton-gap growth. The present new use of the seam identity recovers the complete finite resistance-marked frequency sequence, not an inference from asymptotic padding. No relation to H alone or an unrestricted Chan–Pak claim.
