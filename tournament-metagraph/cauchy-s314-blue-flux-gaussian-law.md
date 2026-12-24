# S314: exact blue triangle variance and two-scale independent Gaussian flux

Source [S314 line flux](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/LINE_FLUX.md). The archive gives binomial flux, exact all-line closed-triangle variance, and a Gram sum for the blue variance. We evaluate that Gram sum completely and prove a joint two-scale limit on actual line occurrences, not on the unweighted graph support.

Use the source's open representative with corner forward, D=K_n minus the undirected Hamilton cycle, h=e_1−e_n, z=Σ ε_O v_O over independent sign orbits (single edges for all lines, mirror orbits for blue). The signed scores of closed/open endpoints are −z and 2h+z. Let C be the closed triangle count and Δ=C−C_open the flux. Then
 C=n(n²−1)/24−||z||²/8,
 Δ=1+(z_1−z_n)/2.
Signs are uniform independent in the corresponding line sample.

## Closed-form blue variance
Write m=floor(n/2), a_i=e_i−e_(n+1−i) for i=1,...,m. These vectors are orthogonal of norm sqrt2. In their coefficient basis, each mirror sign orbit contributes one of:
- a_i+a_j, all i<j in the half-index set;
- a_i−a_j, all nonconsecutive i<j in the half-index set;
- a_i, from mirror-fixed single free chords and, for odd n, from the center-paired chords.

The adjacent path edges are removed, including the first/last corner. For even n the unit a_i terms have multiplicity one at internal half-indices 2,...,m−1, zero at the endpoints. For odd n≥5 multiplicity one at both endpoints and two at internal indices; at n3 there are none. Hence, writing v_O=Σ_i c_(O,i) a_i, the coefficient Gram sum K=Σ_O c_O c_O^T equals
  K=(n−3) I_m + adjacency(P_m).
Indeed off-diagonal plus/minus terms cancel except at consecutive indices, and the unit occurrences precisely equalize the diagonal.

Since Σ||c_O||^4=4(m−1)²+U, with U=m−2 at even n and U=2(m−1) at odd n, the Gram variance of the source becomes
  Var_blue(C)=[Tr(K²)−Σ||c_O||⁴]/8
             =[m(n−3)²+2(m−1)−4(m−1)²−U]/8.
In particular
- odd n=2m+1: Var_blue(C)=(m−1)^3/2;
- even n=2m: Var_blue(C)=(4m³−16m²+18m−4)/8.
Its exact mean is n(n²−1)/24−m(n−3)/4. At even n this equals the all-line mean; at odd n it is higher by (n−3)/8. The blue variance is asymptotic to n³/16, twice the all-line variance asymptotic n³/32. Exact controls include n4 blue variance0, n5 1/2, n6 7/4, n7 4, n8 17/2, n9 27/2.

## Joint two-scale Gaussian limit
The precise joint law as n→∞ is
  ((C−E C)/n^(3/2), (Δ−1)/sqrt(n))
 ⇒ Normal(0,1/32) × Normal(0,1/2)   for all lines,
 ⇒ Normal(0,1/16) × Normal(0,1)     for blue lines,
with independent components. The black-only sample has the all-line limit too since the ratio of blue lines to all lines decays exponentially in n² (conditioning away a vanishing event changes the distribution by vanishing total variation; center by its own mean if desired, whose difference is exponentially small times a polynomial bound).

Proof of the quadratic normal limit. The centered C is a sum of pair monomials ε_O ε_P weighted by −(v_O·v_P)/4. Regard these as the edges of a graph on the independent signs. There are O(n²) variables, maximum interaction degree O(n) (each orbit touches at most four vertices, and each original vertex meets O(n) orbits), and coefficients bounded by an absolute constant. Its variance is Θ(n³) by the exact formulas. For any fixed moment order l, a product of l terms has nonzero expectation precisely when the associated multigraph on sign variables has every vertex of even degree. For a connected component with e edges counted with multiplicity and v distinct vertices, v≤e, and its labeled embeddings number at most O_l(n² n^(v−1))=O_l(n^(v+1)) by a spanning-tree traversal. A double-edge component e=v=2 has the leading exponent3. Every other component has e≥3, so its exponent ≤e+1<3e/2 (a repeated edge with more copies is even smaller). Accordingly, after dividing the lth moment by variance^(l/2), every configuration except disjoint double edges vanishes. For even l the leading weighted sum is the sum over disjoint paired edges of products of squared coefficients, asymptotic to (variance)^(l/2); choices of overlapping or repeated edges are negligible since each edge overlaps only O(n) others, vs Θ(n³) total edge weight. The (l−1)!! pairings give Gaussian moments, odd moments vanish. The Gaussian is moment-determinate and variance normalization gives tightness. This proves the CLT for both sign alphabets.

The linear Δ uses only those sign variables touching the endpoints, at most O(n). Delete every quadratic term involving these variables from the centered C. Distinct pair monomials are orthogonal, and only O(n²) such terms are deleted, so the difference divided by n^(3/2) has L² norm O(n^(−1/2)). The residual centered quadratic is independent of the flux. Apply the proved quadratic CLT and the source's exact binomial flux law, then Slutsky's theorem to restore the deleted terms. This proves joint independence asymptotically, not just zero covariance. Equivalently, the two endpoint triangle levels share the same Gaussian macroscopic fluctuation, and their smaller oriented difference is an independent normal channel.

## Exact controls and archive bridges
Integer Gram calculation for all n=3,...,100 verifies Tr K and Tr K² norm identities; small exhaustive independent sign enumeration gives:
[{"n":3,"blue":false,"N":1,"mean":1,"var":0,"fluxMean":1,"fluxVar":0,"cov":0},{"n":3,"blue":true,"N":1,"mean":1,"var":0,"fluxMean":1,"fluxVar":0,"cov":0},{"n":4,"blue":false,"N":4,"mean":2,"var":0,"fluxMean":1,"fluxVar":0.5,"cov":0},{"n":4,"blue":true,"N":2,"mean":2,"var":0,"fluxMean":1,"fluxVar":1,"cov":0},{"n":5,"blue":false,"N":32,"mean":3.75,"var":0.3125,"fluxMean":1,"fluxVar":1,"cov":0},{"n":5,"blue":true,"N":8,"mean":4,"var":0.5,"fluxMean":1,"fluxVar":2,"cov":0},{"n":6,"blue":false,"N":512,"mean":6.5,"var":1.125,"fluxMean":1,"fluxVar":1.5,"cov":0},{"n":6,"blue":true,"N":32,"mean":6.5,"var":1.75,"fluxMean":1,"fluxVar":3,"cov":0},{"n":7,"blue":false,"N":16384,"mean":10.5,"var":2.625,"fluxMean":1,"fluxVar":2,"cov":0},{"n":7,"blue":true,"N":256,"mean":11,"var":4,"fluxMean":1,"fluxVar":4,"cov":0},{"n":8,"blue":true,"N":2048,"mean":16,"var":8.5,"fluxMean":1,"fluxVar":5,"cov":0}].
These checks supplement the general combinatorial and moment proofs.

S297 cyclic origin reflection, S311 independent Gaussian symmetry exponents and S273 orbit bias are archive-cycle roots. Abel's exceptional inertia odd/even recovery law likewise distinguishes a full cyclic invariant from its alternating two-shore ambiguity; here the odd/even mirror Gram changes a real variance exactly. Kaczynski's all-mask repeat law retains actual quotient path choices rather than scalar marginals. The new fine-scale independence concerns line occurrences sampled correctly, not arbitrary nodes with equal score.

No reconstruction of the unmarked class-level edge graph, periodicity theorem or Chan–Pak resolution follows.
