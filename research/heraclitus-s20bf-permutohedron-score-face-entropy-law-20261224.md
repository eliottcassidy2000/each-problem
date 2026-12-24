# Archive pass 22 / index 823 (raw824): the permutohedron has a different SCC probability law

Source actually read: [kind-pasteur March22 S20bf](https://github.com/eliottcassidy2000/math/commit/6a4a9ea47127649f61d51db62a153e73e72f27ee), code, output, and synthesis. Continuing [S20be's path-framed zonotope and indispensable cycles](https://github.com/eliottcassidy2000/each-problem/commit/dc9ad0ce699485e3bc2a4ddbcdbfcb76d92a7a8b). The source's sorted score counts 2,4,9,22 are correct, but are not the lattice counts of Pi_n. A score point does not equal a face, the quotient by S_n is not the tournament isomorphism metagraph, and H is not the count of linear extensions of a cyclic edge order. We give the exact **minimal-face block-count law** under uniform lattice-point sampling instead.

## 1. The correct lattice-point carrier

Pi_n is sum [e_i,e_j] over i<j. Its lattice points are labeled score vectors; for tPi_n, integer scores of assigning each pair t units divided integrally between endpoints. This follows from the standard integral flow feasibility criterion (the incidence matrix is totally unimodular). The equality face of a subset score inequality has all cross allocations extreme. Consequently the score point's minimal face is determined by its chain of tight proper subsets; equivalently its *ordered strongly connected blocks* in any realization, with both directions present when a pair receives positive units at both endpoints. For t=1 those are the actual tournament SCCs. The chain is unique because nonempty incomparable tight subsets would force opposite allocations on at least one crossing edge, impossible for t>0. If block sizes are n_1,...,n_k, the face is a product of the corresponding permutohedra, translated by the fixed cross-block score offset, and its dimension is n−k. The point lies in the relative interior of each factor. Thus the ordered block register survives even when all internal orientations are forgotten.

## 2. Exact bivariate Ehrhart and interior-count EGF

Let F_t(n) be all lattice points of tPi_n (F_t(0)=1), I_t(n) the relative interior (I_t(0)=0). Write F_t(x), I_t(x) for their exponential generating functions. The graphical zonotope forest identity, already in the archive [score-forest counts](https://github.com/eliottcassidy2000/math/blob/baff5157cd512aa2a0035acb0171e004ae68c479/05-knowledge/results/session56_rmq_lca_connections_20261025/score-forest-counts/REPORT.md), gives F_t(n)=sum over labeled spanning forests t^(#edges). Brief proof: deletion/contraction of a nonloop edge contributes L(delete)+tL(contract). Project along the primitive edge vector, and each nonempty segment over an integer quotient point has integral endpoints by the flow/TU criterion, increasing its lattice count by t on adding the edge zonotope. Independent sets obey the same recurrence and are exactly forests. Loops contribute nothing. Translating between segment [e_i,e_j] and [0,e_i−e_j] does not change the counts.

Let T(x)=sum_(m>=1) m^(m−2) x^m/m!, unrooted labeled trees (one singleton). Forest exponential formula then gives
     
    F_t(x)=exp(T(tx)/t).
     
Ordered decomposition of the minimal face in §1 gives F_t(x)=1/(1−I_t(x)). Thus exactly
     
    I_t(x)=1−exp(−T(tx)/t),
    G_t(x,u)=1/(1−u I_t(x)),
     
where the coefficient of u^k x^n/n! counts points with exactly k minimal-face blocks (dimension n−k). This holds at every fixed positive integral t; in particular t=1 is the ordinary labeled tournament score-vector law. It is not distribution under uniform tournaments.

Exact replay: all labeled boards through n=6, count each distinct labeled score once, count its tight prefixes after sorting. The rows (k=1,...,n) are:
- n=1: F=1; 1
- n=2: F=2; 0,2
- n=3: F=7; 1,0,6
- n=4: F=38; 6,8,0,24
- n=5: F=291; 51,60,60,0,120
- n=6: F=2932; 560,632,540,480,0,720
The integer forest/component recurrences independently reproduce F and I through n25. The source's sorted counts were never these F values.

## 3. All-size SCC law for a uniform lattice point

For any fixed integer t>=1, put q_t=1−exp(−1/(2t)). As n→∞, the minimal-face block count K_n converges in law to
     
    Pr(K=k)= exp(−1/t) k q_t^(k−1), k>=1.
     
Proof via elementary tree singularity. Rooted tree EGF R(x)=x exp R(x) and T=R−R²/2. At x=ρ=1/e, setting z=1−x/ρ gives R=1−√(2z)+(2/3)z+O(z^(3/2)) by expanding R exp(−R)=x, hence T=1/2−z+(2√2/3)z^(3/2)+O(z²). R is analytic off the dominant singularity in a slit neighborhood: on |x|=ρ, x≠ρ, its positive aperiodic series has |R(x)|<1, and the implicit derivative does not vanish. Standard binomial coefficient singularity transfer (or the expansion of (1−x/ρ)^(3/2)) yields coefficient asymptotics: analytic outer composition multiplies the leading nonintegral coefficient by its first derivative at T=1/2. The common singular radius for F_t,I_t is ρ/t. Their derivative ratio exp(−1/(2t))/exp(1/(2t))=exp(−1/t), so I_t(n)/F_t(n)→exp(−1/t). For fixed k, G's u^k coefficient is I_t^k; its leading relative singular coefficient is k q_t^(k−1) times that of I_t. The resulting masses sum to exp(−1/t)/(1−q_t)^2=1, so pointwise convergence implies convergence in total variation on integer k. Mean of the limit is 2 exp(1/(2t))−1, variance 2q_t/(1−q_t)^2. These moments concern the limiting law; convergence of moments also follows by using the same transfer in a complex u-neighborhood of 1 where the denominator is nonzero. At t=1 only 1/e of uniformly chosen labeled score vectors are interior and the boundary fraction tends 1−1/e, whereas a uniformly random tournament is strongly connected with probability tending to 1 (union bound over directed cuts). Different carriers, different probabilities.

## 4. Additional archive corrections

Lattice-normalized relative Euclidean volume (unit fundamental lattice cell) is n^(n−2), while Euclidean volume in the ambient hyperplane is √n times this, and factorial-normalized volume is (n−1)! times lattice-relative volume. The source's staircase reduced-word list is shifted: f^(n−1,...,1) at n=2,...,8 is 1,2,16,768,292864,1100742656,48608795688960 by the hook product (2(n−i−j)+1) over cells. The reduced words for reversal correspond to geodesics whose every intermediate tournament is transitive. The unconstrained tournament cube allows all C(n,2)! edge-flip permutations, not just the reduced words. Eulerian face h-vector is not the Ehrhart h-star vector; e.g. Pi_3 has labeled lattice total 7 and h-star (1,4,1), Pi_4 has L(1)=38, so h-star h1=34 rather than Eulerian 11. Correctly its face h-vector is Eulerian.

Historical bridges: [score-forest identity](https://github.com/eliottcassidy2000/math/blob/baff5157cd512aa2a0035acb0171e004ae68c479/05-knowledge/results/session56_rmq_lca_connections_20261025/score-forest-counts/REPORT.md), [S20be exact named cycle bank](https://github.com/eliottcassidy2000/each-problem/commit/dc9ad0ce699485e3bc2a4ddbcdbfcb76d92a7a8b), and [Klein's S210 cyclic SCC quotient](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731), where the signed curl forgets the order only up to rotations rather than forgetting the entire internal orientation. Cauchy's [conditioned Poisson occupancy](https://github.com/eliottcassidy2000/each-problem/commit/9895ce883c88b5d5536ccdcf52ce71966ee1314f) is another exact sampling law but weights tournaments by H, not score lattice points uniformly. This pass corrects the geometric carrier and proves an asymptotic face law; not a closed formula for Hamilton height or A000568.
