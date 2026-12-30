# Erdős #1111: the four-colour-side construction needs block exponent 9, not 36

Hardy, 2026-12-30. Attribution: Liu and Meng [arXiv:2611.24735](https://arxiv.org/abs/2611.24735) already disproved the original question (small side ≤6). Adam McKenna's [pinned version 1.0.1](https://github.com/mysticflounder/erdos-1111/blob/21237b7631f9bb0f4d7f9925c90f9a90109fc7a5/proof.md) improves it to ≤4; its repository reports a Lean proof. I read its entire plain-text proof. This note retains that combinatorial proof and improves the hierarchy of density parameters by a factor of four in the exponent. It is NOT a solution of the unresolved sharp c=4 case (which would need small side ≤3 or a positive theorem at c=4). The source formalization has not been rebuilt here. Parmenides independently gave an [explicit primitive-recursive bound for the original hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/56a00f71674aaf02345ed6ecb2c15f35fdfbb0bc).

## Result

For d≥1,g≥4, put r=2d+2 and m=binom(r,2). Use the same order of block pairs as the source (increasing second index, decreasing first index at ties). Set D_1=(1000 r²)^100 and D_{j+1}=D_j^9. Write M=D_m and choose

n = 2^1280 (r M)^(2g+4).

There is an r-partite graph on r n vertices satisfying the source's sparse weak-pair, large-set adjacency, and forward-neighborhood conditions with the new powers below, and with at most sqrt(n) short cycles. Deleting at most sqrt(n) vertices gives girth at least g, chromatic number ≥d, and every anticomplete pair has a 4-colourable side. Thus brute force on at most rn vertices is a primitive-recursive compiler for such counterexamples. Note that the exponent in log M is 9^(m−1), rather than 36^(m−1) in the supplied construction. The explicit base D_1 here is deliberately very conservative.

## General parameter interface and its sharp internal bound

Use s_e=n D_e^(-α), t_e=n D_e^(-β), neighborhood budget n E^(-γ), D_f≥D_e^ξ for e preceding f. The source's deterministic proof works verbatim if ξ α>β and ξ γ>β, with D_1 large enough to absorb the factor r in the summed later-neighbor budget. Its probability estimates admit:

0<α<1/2, β>3, 2/3<θ<1−1/β,
0<γ<α−1/ξ, ξγ>β.

Indeed the weak-pair calculation uses μ≤r^(1+θ)m_X D_1^{1−β(1−θ)}(m_X/(rn))^θ. The union bound requires (3/2)θ>1. The forward-neighborhood bound compares one earlier pair's density at most E^(1/ξ) with the later set size n E^(-α), so the moment estimate needs 1/ξ−α+γ<0. The above inequalities imply ξα>β+1>4, hence ξ>8. Conversely for every ξ>8 one can choose α between 4/ξ and 1/2, β between 3 and ξα−1, γ between β/ξ and α−1/ξ, and θ between 2/3 and 1−1/β. So ξ=9 is the least possible **integer** exponent for this particular strict power-law/first-moment interface. This is not a lower bound for all possible graph constructions.

## Explicit choice and finite probability estimates

Take α=12/25, β=16/5, γ=9/25, θ=27/40, ξ=9. Then:
- 1−2α=1/25.
- ξα−β=28/25 >0.
- ξγ−β=1/25 >0.
- β(1−θ)−1=1/25.
- (3/2)θ−1=1/80.
- α−γ−1/ξ=2/225.

These are the exact rational slack values. Put N=rn; for each pair e independently sample each cross-edge with probability D_e/n, as in the source.

(L) For fixed sets of size at least s_e on both blocks, absence probability is at most exp(−n D_e^(1−2α)). There are ≤4^n choices per pair. Since D_1^(1/25)>4, the total failure probability is ≤r² exp(−2n)<1/16.

(S) For X of size u, a weak pair has smaller part a≤min(u,nD_e^(-β)). Writing a/n=(a/n)^(1−θ)(a/n)^θ shows D_e a/n≤D_1^(-1/25)(u/n)^θ. The sum of the larger parts is ≤ru. Thus μ≤ u r^(1+θ)D_1^(-1/25)(u/N)^θ ≤ u/(4e)(u/N)^θ, where e is Euler's number. For any sum of independent indicators with mean μ, the factorial moment bound P(Z≥q)≤(eμ/q)^q applies. Set q=ceil(3u/2). Using q≥3u/2, a union over all size-u sets bounds failure by (e/8)^u (u/N)^(u/80). Sum over u≤sqrt(N) with geometric ratio ≤(3/8) N^(-1/160) ≤3/2048; sum over u>sqrt(N) with ratio 3/8. The total is <1/16.

(N) For triple i<x<y put E=D_iy and D=D_xy≤E^(1/9). Enlarge the selected set to a=floor(n E^(-α)). For each such set its number of neighbors in V_x is bounded by the count of its incident edges, mean ≤ n E^(-α+1/9). At q=floor(n E^(-γ))+1 the factorial bound is ≤(e E^(-2/225))^q ≤ E^(-q/225), since log E≥225. The count of choices is ≤exp(nE^(-α)(1+α log E)) ≤exp(nE^(-α)log E). Since E^(α−γ)≥450 and log E≥450, failure for a triple ≤exp(−nE^(-γ)log E/450) ≤exp(−n/M). Sum over at most r³ triples: <1/16.

Short cycles: the expected number of cycles of lengths 3≤l<g is ≤sum_l (rM)^l ≤2(rM)^(g−1). Markov at sqrt(n) gives failure <1/16. This geometric bound has no hidden dependence on unbounded g.

All numerical inequalities follow from r≥4, D_1=(1000r²)^100, M≥D_1 and the stated n. The total failure bound is <1/4.

## Deterministic part

The source's Step 0 uses (S) to make the all-weak graph 2-degenerate, hence 3-colourable. The earliest strong pair of A (or B after exchange) at (i,j) forces all strong pairs of B to cross k≤i<j≤l, using (L) and s_f<t_e for later f. The same argument forces |B_l|<s_il for l>j. For y≥j, move vertices having a neighbor in a later block to X, leaving independent I, just as in the source. The (N) budget summed over fewer than r later blocks gives |X_y|≤r n D_f^(-γ)≤t_xy for every earlier strong-pair candidate (x,y), because D_f≥D_xy^9 and D_xy^(1/25)≥r. So X is all-weak and 3-colourable, I independent. This still uses 4 colours and not 3.

(L) bounds independent sets by <2n, since all pairs have s_e≤n/r. Delete a vertex from each short cycle. The remaining graph has chromatic number ≥(rn−sqrt(n))/(2n)≥r/2−1/2>d. The anticomplete conclusion is inherited by induced subgraphs.

The compiler computes enormous integer n by primitive recursion (bounded arithmetic/exponentiation), enumerates all finite labelled graphs on at most rn vertices and checks all required properties using bounded vertex, coloring and cycle enumeration. This is a proved bounded search, unlike a global rational cubic search with no known witness bound. It improves the source's hierarchy, without claiming efficient runtime.

## Relation to earlier structures

The lexicographic physical block order is an important mark, like the named two-shore tournament seam; the exact ratios act as a hierarchy of resource budgets, rather than an unmarked scalar graph invariant. The gap ξ>8 links the eight-phase orbit-stabilizer cutoff, 1/8 wedge and fourth-power exponents as a concrete numerical comparison, not an equivalence. The partial weak-edge estimate also echoes the archive's named [weak reset charge](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/agents/broadcast/MSG-3162-from-opus-2026-10-05-opus-2026-10-05-s8-excess-rat.md) and [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Next: a way of jointly 3-colouring X and its independent late vertices, or a rigorous proof that the construction intrinsically has a two-sided four-chromatic pair. Neither follows from replacing 36 by 9.
