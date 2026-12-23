# Exact observer-weighted score and triangle variance

**PROVED all-size, for the marked free-host model.** Explicit S48, pass 16, reconciled index 5045. Source: [S48 observer-weighted score moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session48_conditioned_native_sections_20261024/observer-moments/THEOREM.md). It gives the mean via the fixed Hamiltonian spine plus independent free-arc model. We derive the exact variance, including general conditioned blocks.

For an order-n tournament write X_i=2d_i−n+1, Q=Σ X_i². Its cyclic triangle count is t=n(n²−1)/24−Q/8. Under the uniform **marked** Hamiltonian-path record measure, for every n≥3,
[
 \operatorname{Var}_H(Q)=2n^3-14n^2+40n-32,
\qquad
 \operatorname{Var}_H(t)=\frac{n^3-7n^2+20n-16}{32}.
]
For n≤2 the variance is zero. The uniform *unmarked labelled host* triangle variance is \(3\binom n3/16\), since distinct triple indicators are pairwise independent: either their covered pairs are disjoint or they share exactly one arc, and conditioning on that orientation leaves both probabilities 1/4. Thus the marked variance exceeds the unmarked one at n=3 but is strictly smaller at n≥4.

## General conditional formula

Given any allowed block order O in the free-host completion problem, write b_O for the deterministic-arc divergence vector, E_O for the free simple edges, and f=|E_O|. Fix arbitrary orientations v_e=e_i−e_j for those edges. Then X=b_O+Σ ξ_e v_e with independent fair ξ_e. Orthogonality of distinct nonconstant Rademacher monomials in the expansion of Q gives
[
 \operatorname{Var}(Q\mid O)=4\sum_{ij\in E_O}(b_{O,i}-b_{O,j})^2+4\sum_i\binom{d_{E_O}(i)}{2}.
]
Indeed the centered expansion is 2Σ ξ_e b·v_e + 2Σ_{e<g} ξ_eξ_g v_e·v_g; the squared latter coefficient is 1 exactly when the two free edges share a vertex. The global variance averages this expression over the uniform set of allowed orders and adds Var_O(||b_O||²), since the conditional mean is 2f+||b_O||² and f is constant. This applies only with independently fair uncovered arc bits, not arbitrary pinned distributions or uniform unmarked hosts.

For a full fixed Hamiltonian spine b=e_first−e_last and free graph K_n minus the spine. Its endpoints have free degree n−2 and interior vertices n−3. The first sum equals 4+2(n−3)=2n−2, including the free edge joining the endpoints; the incident-edge-pair count is 2 binom(n−2,2)+(n−2)binom(n−3,2)=(n−2)²(n−3)/2. Every spine has the same values, giving the displayed polynomial. The marked-to-class-fibre law from the archive then supplies weighted second-moment checksums for the actual fixed-spine metagraph records, not unweighted A000568 counts. Independent exhaustive free-mask controls for n=2..6 gave Var Q=0,16,32,68,136, respectively.

Connections: the S47 sixth-cycle correction requires charge at shared triangle pairs; S43's exact forward-step cyclotomic digit law preserves the factorial marked path cover; the S42 sign-moment second gap demonstrates why a squared moment is not the whole spectrum. This variance calculation tracks the actual shared vertices, in the same spirit as Fermat's distinct marked odd-cycle gluing correction. No metagraph spectral or pointwise Hamilton count monotonicity is inferred.
