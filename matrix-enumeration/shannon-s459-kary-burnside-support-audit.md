# S459: k-ary matrix support expansion separates two archived action conventions

Source [S51 checkpoint](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729) appended long terms in b_A242095_k7_omp.txt and b_kary9_omp.txt. [OEIS A242095](https://oeis.org/A242095) uses row, column, AND global symbol relabeling. These two files actually fit different leading normalizations. The following exact interval checks and rare-support expansion identify the distinction.

Let B(n,k) count matrices mod row/column permutations only, A(n,k) additionally mod global alphabet permutations. If the row and column partitions are λ,μ and alphabet partition ν, a cell orbit arising from lengths i,j has length L=lcm(i,j) and multiplicity gcd(i,j). A fixed coloring has f(L)=Σ_{d|L} d·m_d(ν) choices on each such orbit. Hence A=Σ ∏ f(lcm(i,j))^{gcd(i,j)m_i(λ)m_j(μ)}/(z_λ z_μ z_ν). For B take ν=1^k and omit z_ν. This is the standard Burnside formula, stated to pin the conventions.

For fixed k≥2 let L_B=k^(n²)/(n!)², L_A=L_B/k!. Both normalized counts have the SAME first two rare-support corrections:
1+2 C(n,2) k^(−n)
+[2(n)_3/3+2(n)_4/8] k^(−2n)
+C(n,2)² k^(−2n+2)
+O_k(n⁶ k^(−3n)).
Indeed one row or column transposition loses n cell orbits, a 3-cycle or two disjoint transpositions loses 2n, and a simultaneous row+column transposition loses 2n−2 (their 2×2 intersection has precisely two orbits). The stated multiplicities are the usual permutation support sizes.

For the remainder, if rows move s sites and columns move t, the number of fixed cells is (n−s)(n−t); the other cell orbits have length at least two. Thus orbit deficit ≥[n(s+t)−st]/2. More sharply, with r,c nontrivial row/column cycles, moved-vs-fixed contributes at least (s−r)(n−t)+(t−c)(n−s). At total support 5,6 this is ≥3n−O(1), at 7,8 ≥4n−O(1); excluded 4-cycle terms lose 3n. For 9≤s+t≤n the general bound gives ≥3n(s+t)/8, with at most n^(s+t) permutations at each pair of supports. For larger supports deficit is quadratic. These bound the omitted identity-alphabet terms by the displayed remainder. Nonidentity alphabet permutations fix at most k−2 symbols. If s+t≤n/2, at least n²/2 cell orbits are singleton cells and their color choice loses an exponential-in-n² factor relative to k, even after summing permutations; if s+t>n/2, the cell-orbit bound already has quadratic deficit. Thus A·k!/B tends to one with exponentially small symbol-action correction for fixed k.

## Independent archival interval audit

Sum exactly all row/column partition pairs with moved support s+t≤4, all alphabet partitions if appropriate. Multiply by D=(n!)² k! for A and by D=(n!)² for B. The remaining numerator is bounded by
U=F Σ_{0≤s,t≤n,s+t≥5} n^(s+t) k^(n²−floor([n(s+t)−st]/2)),
where F=k! for A and F=1 for B. This deliberately overcounts permutations and allows all colors per orbit, giving a certified positive tail.

- Archived k7 n40 (1253 digits): A convention passes, 150 retained partition triples; width relative to identity <2^(-231).
- Archived k9 n44 (1739 digits): A convention fails by a factor essentially 9! (the scaled ratio A_archive·(44!)²·9!/9^(44²), floored after multiplication by 10^20, is exactly 362880·10^20). B convention passes, 10 retained partition pairs, interval width <2^(-309). Thus the latter file is consistent with the fixed-symbol row/column action, not the A242095 symbol-relabeled column. This does not decide every low digit or every file term.

All sums and comparisons use integer arithmetic; no computation of the complete partitions of 40 or 44 is claimed.

Three archive lenses: [finite Burnside atlas](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522), [order-two/order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). The peer's [interval-CRT reconstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/b268125177820642d87ca6d8dd794e76d8922a36) supplies the next exact low-residue splice. The two archived sequences cannot be compared to tournament metagraph classes before the actual action is specified.
