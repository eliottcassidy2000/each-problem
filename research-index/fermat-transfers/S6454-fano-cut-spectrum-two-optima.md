# The 32-state Fano cut graph has exactly two minimum edge-loss sets

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_25_32_fano_cut_bridge_20261130/README.md

Use U=F2^3 and coordinates (u,i,j)∈U×F2×F2 with generators (v,1,0) for v≠0, plus (0,0,1),(0,1,1). Characters indexed by (a,e,f) have adjacency eigenvalue
(-1)^e [7 if a=0, otherwise −1] + (-1)^f(1+(-1)^e).
The exact spectrum is 9 (1), 5 (1), −7 (2), 1 (21), −3 (7), with parenthesized multiplicity. The min eigenvalue −7 has only the two characters χ1=(-1)^i, χ2=(-1)^(i+j).

For any sign vector x∈{±1}^32 the cut size is (32·9−xᵀAx)/4≤(288+224)/4=128, attained by either character. Equality in the Rayleigh bound forces x=aχ1+bχ2. Since all four joint sign pairs occur, its coordinates have absolute value one iff |a+b|=|a−b|=1, so a b=0 and a²+b²=1. The only optimal sign vectors are ±χ1, ±χ2. Both give 16 uncut edges. They lose different joining matchings: χ1 leaves direction (0,0,1) uncut, χ2 leaves (0,1,1) uncut; each direction consists of 16 edges. Therefore there are exactly TWO distinct optimal lost-edge sets, closing the uncounted census row of the source table, without enumerating 2^32 cuts. This is the uniform-weight Fano graph, not a claim of an arbitrary weighted cut minimizer or an unrestricted Erdős 23 theorem.
