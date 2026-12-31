# S535: complete simultaneous threshold-label image inside one carousel chamber

Source [S535 restricted quotient stack](https://github.com/eliottcassidy2000/math/commit/eda0c76214132dc5386ef409ef885224b5381594) separates raw circular tournament fibers from threshold-decorated gap fibers. The following all-order theorem makes that separation sharp for simultaneous observer queries.

On n circular sites in consecutive order let g_i>0 be the gap from i to i+1, sum g_i=1. Define bit b_i=[g_i≥1/n]. Every nonzero cyclic binary b is realizable: if it has l ones with 0<l<n, choose g_i=1/n+ε(n−l) at a one and 1/n−εl at a zero, for arbitrarily small ε>0. All ones is exactly the regular polygon. All zeros is impossible. At odd n every such realization lies inside the SAME open raw carousel tournament chamber, since at the regular polygon no pair is antipodal, and the finitely many pair signs are stable under small perturbations.

Let e_i mark whether vertex i as observer is lonely at threshold 1/n; then e_i=b_(i−1)b_i. Its exact image consists of all cyclic binary words avoiding 101 (including across the seam). Necessity: two 1s separated by one site force both incident gaps of the middle site to be long. Sufficiency: define b_i=e_i OR e_(i+1); then b_(i−1)b_i=e_i OR (e_(i−1)e_(i+1)), which equals e_i under the exclusion. If e is all-zero instead choose one long gap (n≥3). Thus simultaneous observer answers are not an arbitrary 2^n register, but an exact cyclic local language.

With states 00,01,10,11 the transfer matrix is
  [1 1 0 0]
  [0 0 1 1]
  [1 0 0 0]
  [0 0 1 1].
The number A_n of named cyclic observer banks is tr(M^n); each word gives one closed walk with fixed start, without a rotation quotient. The characteristic polynomial is λ(λ³−2λ²+λ−1), so A_n=2A_(n−1)−A_(n−2)+A_(n−3) for n≥4 from A_1=2,A_2=2,A_3=5. The matrix is primitive, leading eigenvalue ρ≈1.75488, hence A_n~ρ^n. At n=13, A_n=1497. Any label from which the status of EVERY named observer can be recovered on this carousel chamber needs at least ceil(log2 A_n) bits, and indexing the language attains that information bound. For a single prescribed observer this does not impose that many bits (one suffices).

A second exact refinement: for b with l ones in r cyclic runs, 0<l<n, there are n/r·binom(l−1,r−1)·binom(n−l−1,r−1) words, each with l−r lonely observers. Choose positive lengths for the r runs and r gaps, designate their first site, and divide by r for the choices of designated run. The all-ones pattern has n good observers.

Independent exact enumeration of every binary word through n=16 verified both the transfer trace and the run-count formula. These are continuous phase/chamber realizations, not claims of visitation by a fixed integer-speed trajectory or unrestricted LRC.
