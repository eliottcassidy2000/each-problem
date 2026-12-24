# A short-range repulsion law for twisted winding sheets

This extends the user's [all-winding local sheet criterion](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) using [S319 occupancy extreme law](https://github.com/eliottcassidy2000/each-problem/commit/fa9cfb2b161df6b60b1f27216d249920a94e3ca1). It gives a closed first-order defect estimate for every named support, not the requested exact quadratic ternary transfer.

Let n=2m+1, support X of k distinct vertices on the cyclic interval tournament, q>=2 winding sheets. Independently assign each marked vertex a uniform color mod q and extend the word by the required twist (subtract 1 at a full turn). Legal color words divided by q count directed cycles of winding q on that support, by the cited criterion. Define l_i as the number of marked vertices strictly after x_i within the next m circle steps, and a=1−1/q. Define A_i that the next l_i marks all differ from the color at x_i in the twisted extension. A bad gap between occurrences of a sheet exists iff at least one A_i holds, because each sheet recurs in the infinite twisted word. A_i is n-periodic in position, so there are exactly k events. P(A_i)=a^(l_i).

For any two distinct marked starts choose their ordering with physical clockwise separation h<=m. The second lies in the first window, the two forward windows extend at most 2m<n steps from the first, and hence no base vertex is repeated. Across the seam individual colors are shifted by constants, still mutually independent. The two starting colors (read in this contiguous lift) must differ. Let g be the number of marked positions common to their forward windows, excluding starts. Then exactly as in S319,
P(A_i A_j)=a^(l_i+l_j−2g)*(1−2/q)^g <= a^(l_i+l_j).
The first power includes the probability a for distinct start colors and excludes the already prescribed second start from one window. This proof also covers l_i=0 for isolated marks: order the pair so that the second belongs to the first window, necessarily l_i>=1. If windows do not overlap g=0.

Put S=sum_i a^(l_i). Bonferroni and the union bound give the explicit named-support count bounds:
q^(k−1)*max(0,1−S) <= HC_q(X) <= q^(k−1)*min(1,1−S+sum_(i<j)a^(l_i+l_j)).
Thus whenever S is small, HC_q(X)=q^(k−1)(1−S+O(S²)), without a transfer state enumeration. On the full n-support each l_i=m. For every fixed q>=2,
HC_q = q^(n−1) [1−n(1−1/q)^m+O(n²(1−1/q)^(2m))].
In particular q=3 has leading 3^(2m) and defect n*3^m*2^m to first relative order, while q=2 recovers the first two terms of [the exact two-sheet formula](https://github.com/eliottcassidy2000/each-problem/commit/dfd37bdc34a43868ce4824fb72bc3d565dfdc32f).

This gives a cheap explicit upper/lower count from the k individual marked gap counts, and shows exactly why missing-color-window events are negatively correlated even after the twist. It does not supply exact winding-three multiplicities for dense exceptional supports or prove a quadratic-size exact transfer.
