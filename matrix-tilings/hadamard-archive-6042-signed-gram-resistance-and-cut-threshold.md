# Signed Gram gluing: the exact resistance-versus-cut threshold

**Proved.** For any finite positively weighted connected graph, insert one frustrated seam of weight w between two vertices u,v. The constant-spin Gram configuration minimizes energy exactly when w≤C_eff(u,v), the effective conductance of the positive network. For binary spins the identical threshold is instead the minimum u–v cut capacity. Both thresholds are sharp; with several negative seams the complete real condition is a positive-semidefinite Gram test on the named resistance matrix, whereas the exact binary condition is a family of cut inequalities. The proof does not assume an analytic prime sign or any independence of zeta ordinates.

## Sources and translation

The [Ramanujan path Gram source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_path_gram_knot_margin_20261209/README.md) compares constant edge-correlation thresholds 1−2/ℓ and cos(π/ℓ) for a negatively signed cycle. We ask a different, dual question: when is it optimal to concentrate the *entire* defect on a marked seam, rather than distribute it over the rest of the graph? The [radix-four local gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/radix4_six_edge_gluing_20261209/README.md) and [quarter-trace labels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quarter_traces_matrix_tiling_transport_20261209/README.md) are neighboring archive examples where one must retain the named seam rather than its aggregate budget.

## 1. All seams at once

For unit vectors v_i let E=Σ_{positive ij} c_ij(1−v_i·v_j)+Σ_{negative ij} w_ij(1+v_i·v_j). At the constant configuration E₀=2Σ_negative w_ij. The exact difference is

    E−E₀ = (1/2) [Σ_positive c_ij ||v_i−v_j||² − Σ_negative w_ij ||v_i−v_j||²].

Let L be the positive weighted Laplacian, and B the matrix with columns b_e=e_i−e_j for the negative seams, W their diagonal weight matrix. Therefore E≥E₀ for every unit-vector configuration whenever L−BWBᵀ is positive semidefinite. Conversely if this signed Laplacian has negative quadratic form at an actual real vector x, set v_i=(cos(tx_i),sin(tx_i)). Then E−E₀=(t²/2)xᵀ(L−BWBᵀ)x+O(t⁴)<0 for sufficiently small nonzero t. Already two-dimensional vectors detect every failure. No unproved higher-rank completion theorem is required.

On the zero-sum vertex space L is invertible. Congruence by L^(-1/2) shows that the condition is exactly

    W^(1/2) Bᵀ L^† B W^(1/2) ≼ I.

Here L^† is the inverse on zero-sum vectors, zero on constants. The entire named resistance comparison is retained. Pairwise separate seam checks only test its diagonal.

For binary spins ±1, the difference is twice (positive cut capacity minus negative cut capacity). The constant configuration is optimal iff every cut has nonnegative signed weight. This is also the threshold for randomized binary rows because their expected energy is a convex mixture of the deterministic energies.

## 2. One negative seam

Let b=e_u−e_v. The single-seam resistance is R=bᵀ L^† b. Cauchy–Schwarz on the positive network gives (x_u−x_v)²≤R xᵀ L x, with equality for x=L^†b. Thus Gram stability holds iff wR≤1, i.e. w≤1/R=C_eff. Binary stability is equivalent to w≤mincut(u,v). This proves the claimed thresholds. If w exceeds the binary threshold the exact minimum binary energy is 2 min(w,mincut), by comparing cuts separating or not separating the terminals. In the real case below the threshold every constant spin attains 2w; above it a small planar perturbation already improves strictly.

For a path with edges of positive weights c_1,…,c_m closed by the seam, C_eff=1/(Σ 1/c_i), mincut=min c_i. If all c_i=1 the two thresholds are 1/m and 1. The same m-edge subdivision has fixed binary cutoff and decreasing real cutoff. This is an exact weighted refinement of the cycle frustration mechanism, in a different optimization (weighted total energy instead of uniform prescribed correlation).

## 3. A four-vertex marked obstruction

Take the positive path 0—1—2—3, each edge weight 1. Add negative seams (0,2),(1,3), each weight 2/5. Their resistance Gram is [[2,1],[1,2]]. Each separate seam passes at w=2/5<1/2. Joint eigenvalues of the weighted resistance matrix are 6/5 and 2/5, so real stability fails. For binary spins, each negative seam crosses only if at least one positive path edge crosses. Every nontrivial cut therefore pays at least 1 and can receive at most 4/5, so binary stability still holds. The concrete witness x=(0,1,2,3) gives signed quadratic 3−(2/5)(4+4)=−1/5. The deepest missing direction is not one seam or the other; it is their joint mode.

There is even a uniform exact rule for path interval seams e. Let the path edge drops be coordinates. Each negative interval has a signed consecutive-ones column h_e. The Gram stability condition becomes I−Σ_e w_e h_e h_eᵀ≽0 for unit positive path weights. An interval orientation only changes the sign of its column, not its rank-one term. Binary optimality instead tests 0/1 edge-cut words, where the negative interval crosses iff its selected-edge count is odd. This supplies an explicit signed-matrix / XOR rule dictionary. For disjoint intervals Gram conditions separate, whereas overlap creates the missing positive cross-terms. The four-vertex example is the first overlapping two-interval construction with both lengths two.

## 4. Connection to other ongoing work

The same failure of separate checks occurs in the named return-arc H3 discussion: two endpoint marginals can vanish while a checkerboard pairing survives, and in the moving-seam AP problem the average collision cost does not fix a common named seam. Here the missing cross-term has an explicit positive-semidefinite test. The theorem is a conditional *design criterion* for local gluing models. It does not identify actual primes with such a weighted graph, prove a prime deficit estimate, or solve the 24p/25 analytic correction target.

A natural next test is to compute the resistance matrix for a physically marked tournament-tile attachment rather than a modeled cycle. The goal is a provable comparison between its integral and real feasible gluing ranges.
