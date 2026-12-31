# Integral fake tournament spectra with every primitive-necklace count nonnegative

Transfer of [kind-pasteur June 14 S8](https://github.com/eliottcassidy2000/math/commit/004bc6efb6e9704e957d0d7092effd2b3a63f506), HYP-2507..2509: the spectral-moment relaxation has infinitely many explicit holes even if **all** trace moments and all primitive-necklace counts, not only a truncated initial segment, pass their nonnegativity and integrality tests.

Let n=4t+3≥7, m=(n−1)/2, a=(n+1)/4, and put
\[
B_n=\tfrac12(\sqrt{n+5}-\sqrt2)^2,\quad
b_n=\begin{cases}6&n=7,\\8&n\ge11.\end{cases}
\]
For each positive integer r≤floor(m/2) satisfying 2r<max(B_n,b_n), define the monic integer polynomial
\[
p_{n,r}(z)=(z-m)(z^2+z+a-1)^r(z^2+z+a+1)^r
              (z^2+z+a)^{m-2r}.
\]
There are n/4−√(n/2)+O(1) such choices as n tends to infinity in this congruence class, giving different characteristic polynomials at each fixed n.

**Theorem.** Each p_{n,r} has a real normal-matrix realization with the constant row-sum eigenvector and the paired skew spectrum of a regular tournament. If T_k is its k-th root power sum, then T_k and
\[
W_k=\frac1k\sum_{d\mid k}\mu(d)T_{k/d}
\]
are nonnegative integers for every k≥1. Nevertheless it is not the characteristic polynomial of ANY n×n zero-one directed adjacency matrix, hence not of a tournament. In particular the full nonnegative integral necklace spectrum is not sufficient for realization.

This is a continuous *spectral* relaxation; it does not impose entrywise 0≤A_ij≤1 on the real matrix. Indeed with that additional condition and tr(A²)=0 one would need true discrete orientations to attain the extremal triangle count. We do not identify this statement with the Hodge conjecture.

## 1. Exact arithmetic of the relaxation

Choose an orthonormal basis of 1^⊥, put a real skew operator S in 2×2 rotation blocks with squared frequencies n−4 and n+4 each r times, and n on the remaining m−2r blocks. Extend by zero on the span of 1 and define A=(J−I+S)/2. This realizes p. On the constant line A has eigenvalue m, and on the remaining plane pairs the eigenvalues are (−1±i√x)/2 with x the chosen frequency-square.

The formal doubly regular reference (all x=n) has
\[
c_3^*=\frac{n(n^2-1)}{24},\quad
c_4^*=\frac{n(n-1)(n-3)(n+1)}{64},\quad
c_5^*=\frac{n(n-1)(n-2)(n-3)(n+1)}{160}.
\]
All are integers in this congruence class (the second numerator contains factors 2,4,8; the third also contains five consecutive integers). The pair traces for z²+z+c satisfy p_1=−1, p_2=1−2c, p_3=−1+3c, p_4=1−4c+2c², p_5=−1+5c−5c². Hence the candidate has T_1=T_2=0, T_3=3c_3^*, T_4=4(c_4^*+r), T_5=5(c_5^*−2r). These last three are positive.

The full moment positivity is stronger than these first five checks. Write ρ=√(n+5)/2=√((m+3)/2)<m. The nonconstant eigenvalues have moduli ≤ρ, and therefore T_k≥m^k−2mρ^k. For k≥6 subtract even the absolute values of **all** smaller power sums at exponents ≤floor(k/2), which include every proper Möbius divisor:
\[
kW_k\ge m^k-2m\rho^k-n\sum_{j=1}^{\lfloor k/2\rfloor}m^j.
\]
Dividing by m^k, the losses are bounded by 2m(ρ/m)^k and n m^{1−ceil(k/2)}/(m−1). For m≥3,k≥6 the first is ≤2/9 (at m=3,k=6, since (m+3)^3/(4m^5) decreases) and the second ≤7/18. Their sum is <1. Thus all W_k for k≥6 are strictly positive. At k≤5 the given power sums suffice, as T_1=T_2=0.

Every T_k is integral by Newton identities because p is monic integral. To prove W_k integral without assuming a graph, let Q(x)=x^n p(1/x) and use the unique formal product 1/Q(x)=∏_{j≥1}(1−x^j)^{-b_j}; induction on j determines each b_j in Z from the coefficient of x^j after stripping the earlier factors. Its logarithm gives T_k=Σ_{j|k}j b_j, so Möbius inversion identifies b_k=W_k. Nonnegative W_k also implies nonnegative T_k by that equality. Therefore even the complete formal Bowen–Lanford/necklace test passes.

## 2. The actual realization obstruction

For an actual regular tournament, the integral Gram defect D=(SS^T−nI+J)/4 is symmetric, zero diagonal, has D1=0 and commutes with S. Its integrality follows by writing the offdiagonal Gram entry as 4λ−n+2, λ the number of common out-neighbors (also the common in-neighbor count by equal scores). Set M=Σ_{i<j}D_ij². Then tr(S^4)=n²(n−1)+32M. Equivalently the fourth adjacency trace increments by 2M above the formal reference, so the proposed p forces M=2r.

The decisive bound is **prior work**: [Lagrange, even defect eigenspaces](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/lagrange-regular-quartic-defect-even-eigenspaces.md), with quartic defect notation d=8M, proves that any nonzero M satisfies M≥B_n and M≥b_n. We independently rederived the support argument: nonzero defect eigenvalues pair on 1^⊥, hence ||D||op≤√M. If h vertices support e nonzero unordered pairs, h≤e by row balance. Pick a column v with support ≤2e/h; Sv has support within the same h vertices by commutation. As S has zero diagonal, |(Sv)_i|≤||v||₁−|v_i|; thus ||Sv||²≤(h−2)||v||₁²+||v||²≤(2e−3)||v||². Its exact Gram lower bound is (n−4√M)||v||². Since e≤M, one gets n+3≤2M+4√M and hence M≥B_n.

For completeness the small defect proof gives M even by row balance, and for M≤6 every nonzero entry is ±1 (a magnitude-two edge needs four other unit incidences to balance its endpoints). A four-edge balanced graph is the alternating square, whose nonzero defect eigenvalues ±2 are simple, impossible. Six edges give a balanced alternating hexagon or two triangles sharing one vertex (disjoint triangles cannot balance); the latter has eigenvalues ±1,±√5,0, again impossible. On a hexagon the kernel on its six sites consists of vectors constant on each alternating triple. Every outside S-row annihilates D and so presents each triple uniformly. For a same-triple pair of sites, at least n−6 positive Gram contributions come from outside and at worst four negative ones inside; the requisite Gram value −1 gives n≤9. Only n=7 is compatible. Thus b_n is as stated. This recovers Lagrange's bound, not a novelty claim for that bound.

Suppose a tournament had p. Its triangle count is c_3^*, the maximum over tournaments of odd order: c3=binom(n,3)−Σ_i binom(d_i^+,2), minimized transitive triples at equal scores by strict convexity. Thus the tournament is regular and its M=2r violates the cited/rederived bound. No tournament realizes p.

The extension to arbitrary zero-one adjacency matrices is immediate but useful. T_1=T_2=0 implies no loops and no directed digons, so complete missing arcs to any tournament. The triangle count cannot decrease; as it was already maximal, the completion is regular. Every arc i→j of a regular tournament lies on a directed triangle: if there were no j→k→i then N⁺(j)⊆N⁺(i)\{j}, contradicting equal degrees. Hence any missing arc strictly increases the triangle count upon completion. None can be missing, and the original digraph would already be a tournament, a contradiction.

No claim is made about adjacency matrices with nonnegative noninteger entries, or arbitrary multiplicities of arcs.

## 3. Replay and provenance

The first counts of the forbidden polynomials (distinct at fixed n because their fourth moments increase with r) at n=7,11,15,19,23,27,31,35,39 are 1,2,3,3,3,4,5,6,6. At n=199 there are 41. Exact integer power recurrence p_k=−p_{k−1}−c p_{k−2}, p_0=2,p_1=−1, checked all W_k through k=36 for 983 polynomials at n=7,11,...,199, for 35,388 nonnegative integer checks. The order-seven actual regular census (replayed all 2^21 labeled boards) independently recovered 240,1680,720 boards for M=0,6,14. No finite test is used as an infinite proof.

The key new work here is the **explicit entire fake integer characteristic-polynomial family**, plus the all-length positivity and exclusion even among zero-one digraphs, not the already-proved quartic bound. Compare the earlier [two-missing-rows Gram read](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/tournament_two_missing_rows_second_moment_compaction_20261209.md), showing that even a genuine full labelled second moment can miss orientation. Here the obstruction goes in the reverse direction: the complete scalar spectrum can be arithmetically valid yet come from no graph at all.

Independent review verified characteristic powers, all-length estimates, Euler-product integrality, nonrealizability and the zero-one digraph extension. This is not a Hodge, Chan–Pak, or unrestricted tournament realization proof.
