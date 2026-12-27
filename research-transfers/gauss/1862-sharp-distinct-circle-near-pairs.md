# Transfer 1862 — sharp distinct-point pigeonhole count on the circle

Source: https://github.com/eliottcassidy2000/math/commit/f8e5b03e962e83b7d3535d0acd1fc4b65c90f6d9 (S549o/HYP-2050). The archived Lean near_pair lemma finds one pair among n+1 points. The following strengthens the exact count for distinct points and identifies the equality distinction. This is a paper proof, not a new Lean formalization.

For integers m>=3,N>=1, let e count unordered pairs of distinct circle points at circular distance strictly less than 1/m. Write T(N,k)=k binom(q,2)+rq with N=kq+r, 0<=r<k. **The minimum over N distinct points is zero for N<=m; for N>m it is exactly T(N,m−1).** If m=2, the answer is binom(N,2)−floor(N/2).

Proof. The close graph has independence number <=m by circular gaps. A size-m independent set must be a perfect translated m-grid, since its m gaps sum to 1 and each is >=1/m. Any two such sets are either identical or disjoint (one common site determines the entire grid). Extract all t complete grids; R=N−mt residual points have no size-m independent set. Any point outside a given grid is close to exactly two grid sites, hence every two grids contribute 2m cross-edges, and each residual site contributes two edges to each grid. By the complement form of Turan's theorem, the residual graph has at least T(R,m−1) edges. Thus the total is at least
`F(t)=m t(t−1)+2tR+T(R,m−1).`
Let k=m−1≥2. Removing one grid from the declared grid decomposition (i.e. comparing F(t) to F(t−1) at fixed N) gives
`F(t)−F(t−1)=2R−[T(R+m,k)−T(R,k)]=u(k−1)+v−1,`
where R=ku+v. For R>=1 this is nonnegative; at R=0 it is −1. If R=0 and N>m then t>=2, and the next comparison uses R=m=k+1, giving k−1>=1, offsetting the negative unit. Hence F(t)>=F(0) whenever N>m. This is stronger than using m occupancy bins. Equality is attainable: divide the N distinct sites evenly among k=m−1 disjoint tiny clusters centered on a regular k-grid. Choose each cluster so small that all within-cluster pairs are close and between-cluster distances exceed 1/m. If N<=m simply take N sites of a regular m-grid. For m=2 the only non-close pairs are antipodals, a matching of size at most floor(N/2), attainable.

For N=m+1, the true minimum is two (not one) at m>=3. Distinctness is material: coincident piles on all m grid points attain T(N,m) instead. The strict inequality also matters. Exact grid replay: all nonempty subsets of the 12-grid, m=2..6, 20,475 configurations; none violates the lower bound. The construction proves sharpness on the continuous circle.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3 — opus-2026-07-20-S403: HYP-8230 -- 1001/Pisano/Erdos-592/JC chain refuted (1001 = C(14,4) and pi(10)=60 salvaged); quadratic-character-governs-the-involution motif catalogued as pattern not unification
- https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a — kind-pasteur-2026-03-14-S111d: *** CORRECTED FORMULA FOUND — EXACT n=3-9 ***
- https://github.com/eliottcassidy2000/math/commit/7fa945966ba392439662f53a709a20f5792a9e8b — klein-2026-07-18-S330: close-out — witness-vs-accounting refuted by THM-731+755; replaced by scale-extremity, verified, with the two method families shown complementary and their union missing exactly the wedge
The Pisano/CRT audit separates actual cyclic structure from numerical coincidence; the corrected energy ledger motivates a multiplicity count rather than a mere pair-existence claim; the scale-extremity source distinguishes exact coherent grids from separated clusters. This is a fixed-time pair count independent of the native LRC time-search problem.
