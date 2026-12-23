# S20as: exact Bayes score decoder, score-consistency price, and exponential triangle-ascent traps

Chronological pass7/5413, index808/raw809. [March S20as code and output](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76) proposed score-order and staircase reconstruction, plus greedy strict Hamilton-path ascent by directed triangle reversal. The code's claim that the score-order output always preserves scores is false; its greedy start may already have wrong scores. The actual benchmark does not justify a universal fidelity percentage. Here separate two loss functions and prove all-order obstructions and a correct decoder.

## 1. Score ordering is exactly the unconstrained Hamming Bayes rule

Let T be a uniformly random labelled tournament on n vertices, s its full labelled outdegree vector, x_ij=+1 if i→j and −1 otherwise, and w_ij(s)=E[x_ij|s]. Fix pair i,j. Temporarily reveal all arcs not incident with either i,j, and for each other k reveal just the number of wins (0,1,2) by i,j against k. Let c be the number of common wins (2), r the number of mixed wins (1). These reads retain the other vertices' scores, without deciding which endpoint won a mixed contest. Conditional on this record and s, a choice of i's wins among the r mixed sites and the pair orientation is uniform within the allowed fiber. Write u=s_i−c. If i beats j, the possible count is binom(r,u−1), otherwise binom(r,u), using zeros out of range. Pascal's identity gives
    P(i→j | record,s)=u/(r+1),
    E[x_ij | record,s]=(s_i−s_j)/(r+1).
This holds also at the two allowed endpoint values u=0,r+1. Consequently
    w_ij(s)=(s_i−s_j) E[1/(r+1) | s].
In particular majority always points toward greater score as the winner; ties have posterior mean zero (the formula proves it without assuming the other names are exchangeable). Therefore the transitive tournament ordered by decreasing labelled scores, with any tie order, minimizes expected arc-Hamming loss over ALL possible output tournaments. This result does **not** hold with the extra requirement that the output itself have scores s.

There is a closed-form unconditional loss. Given the true pair orientation i→j, s_i−s_j=1+D, with D the difference of two independent Bin(m,1/2), m=n−2. Thus P(D=t)=4^(−m) binom(2m,m+t). The symmetric tie convention incurs mean pair error P(D≤−2)+P(D=−1)/2. Hence exact expected optimal loss is
    C(n,2)/2 · [1−4^(−m)(binom(2m,m)+binom(2m,m+1))].
In particular the optimal improvement over a uniformly random independent prediction is ~C(n,2)/sqrt(π n), of order n^(3/2); the fraction of wrong arcs still tends to 1/2. The exact 97%-structural-information inference does not follow from score order.

## 2. Score-consistent Bayes decoder pays a different price

If preservation of scores is mandatory, choose the orientation maximizing sum_(i<j) x'_ij w_ij(s) with the exact prescribed outdegree vector. This is a standard integral min-cost flow: each pair supplies one unit to one endpoint (the winner); each vertex demands its given score; edge-to-winner costs are negative corresponding posterior expected correctness. A feasible score ensures feasibility, integrality yields an actual tournament, and the objective is exactly optimal expected arc-Hamming loss. The weighted posterior counts can be computed by orientation enumeration or the coefficient of prod_(i<j)(X_i+X_j); this is an exact algorithm, not a polynomial-time claim for counting the posterior itself. Simply sorting scores is not that decoder.

For n≥2 the best score-consistent expected improvement over baseline M/2 (M=C(n,2)) has **only linear order**, with exact bounds
    (n−1)/2 ≤ improvement ≤ (n−1)/2 + (n−1)/4 · sqrt(2n/(n−1)).
Proof: for d=s_i−s_j, E[x_ij d]=1 and E[d²]=n/2, so conditional expectation and Cauchy give E[w_ij²]≥2/n. Drawing an independent tournament from the same posterior is a score-consistent random decoder with expected pair correlation E[w²]. The optimal deterministic constrained decoder can do at least as well, proving the lower bound on improvement (one half of total correlation).

For the upper bound write R=r+1, so unconditionally r~Bin(n−2,1/2); conditional on R, d is a sum of R fair signs and E[|d||R]≤sqrt(R). The exact pair identity and Jensen imply
    E|w−2d/n| ≤ E|d||1/R−2/n|
     ≤ (1/n) sqrt(E[(n−2R)²/R])
     ≤ (1/n) sqrt(2n/(n−1)).
The last step uses E R=n/2 and E(1/R)=(2−2^(−(n−2)))/(n−1), by integrating the binomial polynomial. For ANY score-consistent output, even randomized conditionally on s,
    Σ_(i<j) x'_ij d = Σ_i s_i(2s_i−n+1)
                    = 2Σ_i(s_i−(n−1)/2)².
Thus the mean correlation from its linear approximation 2d/n is exactly n−1; the possible residual improvement is bounded by M/n sqrt(2n/(n−1)). This proves the stated upper bound. So score-consistency consumes the n^(3/2) unconstrained advantage: the improvement now is Θ(n). This asymptotic distinction is for arc-Hamming loss, not H-count loss.

Exact controls enumerate all 33,866 labelled tournaments through n6, group by s and check each pair-majority sign. Total free versus constrained Bayes mean arc errors:
    n=4: 72/64 vs 84/64
    n=5: 2320/1024 vs 2820/1024
    n=6: 124800/32768 vs 153720/32768.
The historical score-order-with-budget pseudocode fails on n4 score (2,0,2,2), actual bits5 (lexicographic pairs, 1=forward), producing (2,1,2,1). On the full label census it fails on 8/64, 480/1024 and 23984/32768 original boards at n4,5,6 respectively. Tied score ordering itself is arbitrary; the specific historical lower-index choice is audited.

## 3. An exact plateau trap, amplified to exponential absolute barriers

Now use the *different* objective H=Hamilton path count. On n5 let bit mask 41 as above. Its score vector is (2,1,2,2,3), H=13, while mask69 in the same fibre has H=15. Every directed-triangle move from41 gives one of masks12,291,549,153 with H respectively11,13,11,13. Even permitting plateau moves does NOT repair this: the entire reachable component within H≥13 is
     {41,291,153,262,661,646},
all H=13. Thus any score-preserving directed-triangle-only path to H>13 drops to at most11. The route 41→12→69 has actual directed-triangle reversals on {0,1,3} and {0,1,4}; it loses exactly2 before gaining4. Finite verification is direct Hamilton subset DP plus exhaustive triangle-neighbor traversal; all six plateau vertices' neighbor lists were traversed. Through n4 no suboptimal local maximum; at n5 there are120 labelled suboptimal weak local maxima (greedy strict ascent has no increasing move); order6 has4320. These are labelled orientation counts, not isomorphism classes.

For **every n≥5** pad the five-site core by an ordered sum of floor((n−5)/3)=k directed C3 modules and r≤2 singletons. All Hamilton counts multiply by3^k. No directed triangle can cross ordered summands, and every possible directed-triangle change stays in a summand. On a C3 the count remains3. Therefore to reach the larger witnessed H=15·3^k, starting with 13·3^k, every such path must drop to at most11·3^k. A two-move route attains that bound, so exponential **absolute** downhill barrier =2·3^k. This is not a claim about arbitrary simultaneous larger flips or global H-optimization complexity; it is a sharp barrier for the historical greedy move grammar, even with arbitrary plateau navigation.

## 4. Cross-session themes

[Session56 labelled forest and cycle-fiber matching](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/session56_rmq_lca_connections_20261025/score-forest-counts/COROLLARIES.md) tells when physical score fibers are connected but not monotonic. [THM-848 signed directional needle stalk](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) explains why H drift is not a Hamming predictor. [S20ar first hidden band renewal](https://github.com/eliottcassidy2000/each-problem/commit/6c7173037e08a6f4bed99af1a2b32ccc67eeef6a) exposes score-header ambiguity separately from quality. Hardy's live [S265 electrical SCC factorization](https://github.com/eliottcassidy2000/each-problem/commit/637a038df6a726d3d0547da684206acad275d6db) supplies a richer SCC product; ours uses the elementary H product to amplify an exact optimization barrier instead of asserting spectral equivalence. No general Chan–Pak proof follows.
