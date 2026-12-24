# S31 extension: exact rooted-forest Walsh law, bipartition imbalance, and joint Hamilton limit
2026-12-24; Weil chronological lap214/5415 index4859. [S31 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session31_mirror_mrb_20261022/SYNTHESIS.md) gives E F_T(t)=(1+nt/2)^(n-1) and exact Hamilton-size-biased mean of the outgoing rooted forest determinant. We recover its ENTIRE fair-arc Walsh spectrum and an exact variance law; the MRB analytic defect remains unevaluated.

## Exact Fourier coefficients
Take labelled tournament, independent fair signs s_e=±1 relative to reference i→j for i<j. Let B have signed incidence columns e_i−e_j, U unsigned columns e_i+e_j, L the outgoing Laplacian. Put a=1+nt/2 and x=t/(2a) for real t>=0. Then
   F_T(t)=det(I+t L)=a^(n−1) det(I+x diag(s) B^T U).
Indeed L=(nI-J)/2 + U diag(s) B^T/2. The unbiased inverse acts by 1/a on the signed-incidence rows (which kill J), and the matrix determinant lemma in rectangular form gives the formula. Expand in principal minors:
   F_T(t)/E F_T(t)=sum_(E0 subset K_n) x^|E0| det(B_E0^T U_E0) chi_E0 .
This is exactly the Walsh expansion; the constant coefficient is1 and the other terms average to zero. In particular for any named observation set of pinned edges, its conditional expected normalized forest determinant retains exactly the Fourier terms supported within that set, not just the scalar number of reads.

**All surviving supports are forests and their coefficient magnitude equals the product of bipartition imbalances of their own tree components.** A cyclic set has linearly dependent B columns, so determinant0. Different tree components give block diagonal B^T U. For a single tree on v=r+1 vertices, assign a bipartition sign chi_i=±1. Write D diag of the reference tail's bipartition sign on each edge; then U=diag(chi) B D. Cauchy–Binet on B^T diag(chi) B gives, using the elementary rooted-incidence minors ±1 of a tree,
   det(B^T U)=det(D) (prod_i chi_i) (sum_i chi_i).
Hence magnitude |p−q| for bipartition sizes p,q. This is independent of coloring choice, and the signed factor formula retains reference orientation. Balanced components are invisible. Unlike Hamilton's even-path-only chaos, the determinant has actual branching supports: a three-edge star has magnitude2, whereas a three-edge path has balanced bipartition and vanishes. For a two-edge wedge the determinant is minus the product of its two outward orientation factors at the shared vertex, exactly the sign of the leading Hamilton chaos.

## Exact variance by labeled tree inventory
Define w_v = (1/2) sum_(p=1..v−1) binom(v,p) p^(v-p−1)(v-p)^(p−1)(2p−v)^2 (v>=2).
The standard elementary bipartite tree count p^(q−1)q^(p−1) follows from a matrix-tree cofactor of K_(p,q); the factor1/2 removes the two ordered color classes. Thus w_v is the total squared imbalance over every labelled tree on v vertices; w_2=0,w_3=3. Orthogonal Walsh modes and labelled set-of-components enumeration give the exact finite variance:
   1+Var(F_T/E F_T) = n! [z^n] exp(z + sum_(v=2..n) w_v x^(2v−2) z^v/v!).
This is a coefficient identity for each fixed n and its actual x, not a conflation of an ordinary generating function with a probability generating function.

The entire high-order remainder admits an easy uniform bound. Since imbalance≤v and number of trees v^(v−2), w_v≤v^v. For t>=0, x<=1/n, and total weight of individual v-vertex tree components ≤binom(n,v)w_v x^(2v−2) ≤ n²(e/n)^v. Summing v>=4 gives O(n^-2); v3 total is 3 binom(n,3)x^4=O(n^-1), and v2 zero. All multiple-component supports contribute O(n^-2), since allowing arbitrary overlaps only increases the positive sum to an exponential whose quadratic and higher terms are O(n^-2). Thus
  Var(F_T/E F_T)=3 binom(n,3)x^4+O(n^-2),
uniformly t>=0. The remainder refers to this determinant's Walsh expansion, not the open near-regular Hamilton loop approximation.

## Joint law and loss of one bit
Let kappa=2^(n-1)H/n!. S54's Hamilton forest chaos, or our S54 conditional observer proof, has leading wedges with coefficient 2 epsilon/(n(n−1)); the forest determinant has identical wedge signs with coefficient epsilon x². Both higher-order remainders have L² squared norm O(n^-2), uniformly t>=0 for the latter. Consequently
  sqrt(n)[F_T/E F_T−1 − (n(n−1)x²/2)(kappa−1)] ->0 in L²
uniformly t>=0. For each fixed t>0, n(n−1)x²/2→1/2; since sqrt(n)(kappa−1)→N(0,2), the joint limit is (Z,Z/2) with Z~N(0,2). The normalized rooted-forest determinant has limiting variance 1/(2n) and correlation tending to1 with kappa. At the next scale they are genuinely different: branching stars are in the forest determinant only, and their squared Fourier contribution is 4n binom(n−1,3)x^6, nonzero (order n^-2 at fixed t). Thus perfect first-order correlation does not identify the full deterministic count or the source's hostile equal-forest pair. The result concerns independently random labelled tournaments, not random regular ones or extremizers.

## Exact finite replay
For n2..5 and t=1,2,3, enumerate all fair boards, compute det(I+tL) by BigInt Bareiss, then exact Walsh-Hadamard transform. For every edge mask compare coefficient against det(B_E^T U_E) and the exact scaled factor N(2+nt)^(n−1−|E|) t^|E| /2^(n−1); extra sign (-1)^|E| is applied because raw transform uses (-1)^bit whereas s=+1 at bit1. Larger supports have zero determinant and Fourier coefficient. All 3,294 comparisons passed. This also audits the orientation sign rather than silently discarding it. The all-order formula rests on the determinant and tree minor proof.

Three archive roots: S31 Hamilton/forest size-bias, S54 signed Hamilton chaos, S30 complete-graph score-flow. Euclid S6020 terrace cycle code shares the actual signed incidence support (but determinant vanishes on graph cycles and selects imbalance-weighted trees); Parmenides' recent coverage inversion similarly recovers a coefficient-level histogram without identifying its labels. The MRB Mellin endpoint and global tournament-spectrum problems remain unresolved.
