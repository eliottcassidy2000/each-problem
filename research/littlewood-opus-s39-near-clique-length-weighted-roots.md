# Opus March S39 transfer: realizable near-clique conflict graphs and an infinite weighted-root failure

2026-12-24 · pass 382/5,413 · manifest index 118/raw119. [Pinned S39](https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498) reduces H=21 to possible conflict graphs, and records the size-weighted odd-cycle polynomial. The exact omission of 21 is already resolved in [THM-1370](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md); it is not a new proof or an open target here. The new direction is a physical family of near-complete conflict graphs with controlled missing pairs and an infinite failure of weighted real-rootedness, despite claw-freeness.

## 1. Complete graph-level ledger for I(G,2)=21

For any simple graph on v vertices, I(G,2)=1+2v+4 i2+8 i3+… . Thus v≤10 and v even for this target. At v=2 there is no solution (I≤9). At v=4, i2+2i3=3, so i3=0 (an independent triple alone forces i2≥3). The complement is triangle-free with exactly three edges on four sites, hence P4 or K1,3: G is P4 or K3⊔K1. At v=6, exactly two nonedges are possible (either incident or disjoint), and at v=8 exactly one; at v=10 the graph is complete. This completes the old finite classification including the larger dense graphs. The connected candidates are P4, K6 minus two edges in the two types, K8 minus an edge, and K10. The disconnected K3⊔K1 is precisely the 7×3 factorization.

The [SCC/conflict-component theorem](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session81_counterexample_families_20261028/CONFLICT_IMAGES.md) and [full path exclusion](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session313_zeckendorf_target_selection_20261113/FIBONACCI_CONFLICT.md) already exclude P4 as a complete component, and THM-1370 excludes all the H=21 candidates at once. The issue raised by S39 was not that every near-clique is impossible; actually they admit a systematic infinite realization with a prescribed number of missing pairs.

## 2. Two feedback cores with one return: exact conflict graph, not just H

Take nonempty strong tournaments A,B of orders at least 3, with named a∈A,b∈B. Assume every odd simple directed cycle inside A contains a, and every one inside B contains b. Write α,β for their odd-cycle counts, and A_l,B_l for counts by length. Insert a transitive ordered block L of t≥0 vertices and start with the ordinal join A→L→B and A→B. Reverse exactly the arc a→b to b→a. The result T is strong: within each end core there are paths to/from its marked vertex; the remaining cross arcs go forward and the return closes all slots. This allows arbitrary transitive-core order t without changing the disjoint-pair count.

Any cycle crossing cores has to use this single return b→a and hence meets every cycle in A and B and every other mixed cycle. All internal cycles in either core mutually intersect; every A-cycle is disjoint from every B-cycle. There are no cycles inside L. Therefore the *complement* of the full conflict graph is exactly K_(α,β) plus M isolated sites, where M is the number of crossing odd cycles. No arcs between the two shores are inferred merely from counts: every cycle is a literal directed cyclic word modulo rotation. In particular the conflict graph G itself is claw-free, because its independence number is two. For fixed A,B, the complete nonedge bank remains precisely αβ, regardless of t.

Let F_A(u)=Σ_P u^e(P) over all simple directed paths starting at a in A, inclusive of the singleton; let F_B(u) similarly count paths ending at b in B. Put P(u)=F_A(u)F_B(u)(1+u)^t. To construct a crossing cycle, concatenate such end paths with an ordered subset of the t middle vertices and close using b→a. The sole invalid direct a→b is the length-two even "cycle," which the odd extraction discards. The cycle length is 2 plus the exponent counted by P. Thus its complete length inventory is
    M(u) = u² [P(u)−P(−u)]/2.
In particular M=M(1), with
    M = (F_A(1)F_B(1)−F_A(−1)F_B(−1))/2  if t=0,
    M = 2^(t−1) F_A(1)F_B(1)   if t≥1.
The exact multivariate independence polynomial in cycle-length fugacities y_l is
    (1+Σ_l A_l y_l)(1+Σ_l B_l y_l)+Σ_l [u^l]M(u) y_l.
Consequently H=(1+2α)(1+2β)+2M, and all typed coefficients are explicit. After t=1 each further singleton exactly doubles the number of universal cycle sites, preserving the complete nonedge graph (not just its total).

For extreme-backarc cores of sizes p,q≥3 (reverse the arc joining the first and last vertex of a transitive order), choose a as first and b as last. Each internal odd cycle contains both endpoints, with α=2^(p−3), β=2^(q−3). The respective simple endpoint path polynomials are (1+u)^(p−1)−u and (1+u)^(q−1)−u. This realizes the complement K_(2^(p−3),2^(q−3)) plus M isolated sites, all M as above. Thus there are infinite strong examples with arbitrarily large fixed complete bipartite nonedge banks. With A=B=C3 the complement is just ONE edge and isolated sites:
    t=0: M=4, Ω=K6−e, H=17.
    t≥1: M=9·2^(t−1), Ω=K_(2+M)−e, H=9+9·2^t.
This is not a near-H=21 realization or a completeness result for all possible M.

## 3. Exact weighted-root threshold even though Ω stays claw-free

For A=B=C3, F_A=F_B=1+u+u². Therefore
    P_t(u)=(1+u+u²)²(1+u)^t.
Let u_T(m) be the principal size-weighted polynomial in [THM-078](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/01-canon/theorems/THM-078-uT-size-weighted-independence.md). Write u_T(m)=Σ_j a_j m^(N−2j), N=t+6. Ignore the forced monomial power and use the nonzero-root polynomial R_t(w)=Σ_j a_j w^(D−j) with D=floor((t+5)/2). The typed formula gives
    a_0=1, a_1=4+2[u]P_t(u)=2t+8,
    a_2=4+2[u³]P_t(u)=(t³+3t²+14t+24)/3,
    a_j=2[u^(2j−1)]P_t(u) for j≥3.
There are no other contributions: the two internal triangles contribute (1+2/m²)^2, and all mixed cycles are universal vertices. The unweighted independence polynomial is 1+(2+M)z+z², always real-rooted. Nevertheless R_t is real-rooted **if and only if t≤4**.

For t=0,…,6 the exact polynomials and Sturm-sign certificates at −∞ and 0 are:

    t  descending coefficients       signs at −∞   signs at 0
    0  1,8,8                        +-+            +++
    1  1,10,14,2                    -+-+           ++++
    2  1,12,24,8                    -+-+           ++++
    3  1,14,40,24,2                 +-+-+          +++++
    4  1,16,64,60,12                +-+-+          +++++
    5  1,18,98,132,46,2             -+--+-         ++++--
    6  1,20,144,264,140,16          -+--+-         +++---

The Sturm sequences are ordinary negative remainders with positive rational factors removed; a terminal nonzero constant certifies no repeats. For t=5,6 the degree is five but there are only three negative roots, hence a nonreal conjugate pair. For illustration the t=5 ascending integer Sturm polynomials after positive rescaling are
    (2,46,132,98,18,1),
    (46,264,294,72,5),
    (389,1916,1656,158),
    (1120,−7025,−13976),
    (−424448,−935797), (−1).
For t≥7 no further root calculation is needed. If all roots were real, positive coefficients force them negative, and Newton's inequality would require
    a_1² ≥ [2D/(D−1)] a_2.
At t=7: 484 < 12·204/5; t=8: 576 < 12·280/5. For t≥9, already
    a_2−a_1²/2=(t³−3t²−34t−72)/3>0
(the cubic is positive at 9 and strictly increasing thereafter). So Newton fails forever. The zero monomial power does not repair a nonreal pair. In particular at odd t=5 the order is 11, the actual conflict graph is K146 minus one edge, and the size-weighted polynomial has nonreal roots despite the smallest possible nontrivial complement. This sharp threshold is for this family only, not for all claw-free tournament conflict graphs. It confirms the archive's explicit warning that univariate claw-free real-rootedness or same-phase stability does not imply a length-dependent specialization.

## 4. Exact replay

For each of seven rooted strong apex tournaments of orders 3–5 with transitive remainder, choose them independently as A and B, and t=0,1,2,3. Enumerate every directed odd simple cycle by its smallest starting label; independently count simple rooted endpoint paths by their lengths. Check the number of internal and mixed cycles, their marked endpoint supports, and every unordered pair of directed cycles. The predicted M and αβ disjoint-pair count hold in all 196 boards, with 30,975 cycle visits and 5,105,405 pair tests. All root signs above were obtained by exact integer pseudo-remainder elimination; the infinite threshold beyond them uses Newton, not numerical roots.

## Cross-index

* [SCC conflict images versus sparse graphs](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session81_counterexample_families_20261028/CONFLICT_IMAGES.md): the present near-cliques are physical strongly connected images, not abstract independence graphs.
* [Graded cycle gate spectrum](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/session210/graded-spectrum-gates/PROOF.md): the whole rooted endpoint length polynomial survives the marked closure, not merely H.
* [Fibonacci conflict path obstruction and two typed digits](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/session313_zeckendorf_target_selection_20261113/FIBONACCI_CONFLICT.md): formal tiling spectra can collide in H without sharing a realizable conflict graph; here unweighted real-rootedness similarly fails to imply the size-weighted root claim.
* The [peer extreme-return wrapper](https://github.com/eliottcassidy2000/each-problem/commit/1035037192355a3f3154505aefadea10fccc8ce6) keeps a physical bridge across blocks, whereas here all crossing cycles are a clique and the two old cycle banks specify the exact complement. The [peer fixed-score Hamilton dimension spectrum](https://github.com/eliottcassidy2000/each-problem/commit/e87e67af1606a154663927a7783bff426f3fc4cc) similarly uses a single return, but permits much richer cores.

A precise next question is whether the one-nonedge weighted-root threshold family has exactly one conjugate pair for all t≥5; the Sturm data through t=20 suggest this, but the Newton proof proves only nonrealness. Another is whether there is a smaller claw-free physical counterexample than order 11 outside this family. The unrestricted Chan–Pak spectrum is still open.