# Exact Hamilton-path edge-cover number of a square-sum biclique frame

Source: [S57 prime-plane frame theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/prime-plane-frames/prime_plane_frames.md). Its disjoint frame K_{p,p} has p² distinct cross-edge labels and two Hamilton paths cannot cover them for p≥5. The exact optimum for K_{m,m}, every integer m≥2, is floor(m/2)+1 Hamilton paths. If every path must have one fixed vertex as endpoint, the exact optimum is m.

Proof of the first lower bound: one Hamilton path uses 2m−1 edges. Thus at least ceil(m²/(2m−1))=floor(m/2)+1 are necessary.

Label shores L_i,R_i, i mod m. Perfect matchings M_j={(L_i,R_(i+j))} partition the edges. Two consecutive matchings form a Hamilton cycle, because traversing their alternating edges shifts index by one.

If m=2k+1 is odd, pair M_(2j−1),M_(2j) for j=1,...,k, leaving M_0. Cut each cycle at edge L_(−j)R_j in M_(2j), making k Hamilton paths. The remaining uncovered graph consists of M0 plus those k removed edges. Contract M0: the added edges pair the distinct indices −j and j, j=1,...,k. Hence the uncovered graph is a union of k disjoint alternating length-three paths and one matching edge. Every component has opposite-shore endpoints; orient each from L to R, concatenate them in any order by an available cross-edge. The resulting Hamilton path covers every remaining edge. Total k+1.

If m=2k is even, pair M_(2j),M_(2j+1), j=0,...,k−1. Cut at L_(−j)R_j in M_(2j). The k removed edges form a matching (both endpoints pairwise distinct), which can be extended to a perfect matching and then to a Hamilton path by concatenating its opposite-shore endpoints. This covers all remaining edges in one additional path. The lower bound is therefore attained.

If every path must have L0 as endpoint, its m incident edges require at least m paths. Take any Hamilton path starting at L0, and translate *only* the R labels by each shift. Each L_i is incident with at least one original path edge, whose m translations cover all its incident edges; the resulting m paths cover everything. Every start remains L0.

Applied to any disjoint unique-sum frame from S57, this counts the exact minimum number of Hamilton paths required to expose each of the p² marked edge-sum labels, p odd. The two-path certificate is exactly the p=3 rung. At p=5 it costs 3, at p=7 it costs 4. No extra assumption that arbitrary graph labels are squares is made, and the result is not a magic-square existence proof.