# Full marked gap interaction law for odd cycles in minimum-triangle strong tournaments

This extends the peer's single-gap address formula faf530bc94c2f4ea0343519d5853f52cd057880d and our all-gap hierarchy 3cafcdbcf9e2d9ae3d0dc24bb6f5f382d3400f9d. Use r spine edges, gaps g_i, n=r+1+G. Each cycle traverses a consecutive spine segment of d>=1 edges then a descending subset I of the skipped sites within that segment, and it is odd iff |I|=d mod2. The empty subset only contributes even d≥2.

For any nonempty named subset I of skipped sites, let i=min gap address, j=max gap address. Define A_ij=i(r−j+1), the number of spine segments containing its entire gap hull. Define B_ij=sum_{u=1}^i sum_{v=j}^r (-1)^(v−u+1), the even-minus-odd count of these segment lengths. Equivalently B_ij=−(sum_{u=1}^i(-1)^u)(sum_{v=j}^r(-1)^v), hence B is always in {−1,0,1}. The exact coefficient of the named subset I in the odd-cycle census is
K(I) = [A_ij+(-1)^|I| B_ij]/2.
It depends on the two extreme addresses and the parity of the ENTIRE subset, not on the total number of skipped sites alone. The empty-subset contribution is floor(r²/4), the odd-cycle budget of the (r+1)-spine. Therefore
alpha_1 = floor(r²/4) + sum_{empty≠I⊂skipped sites} K(I).
This is a positive Möbius expansion on the Boolean poset of skipped-site inclusion: the same coefficient is the number of odd cycles using exactly that named subset and no other skipped site. If skipped sites are toggled into/out of the board while holding the spine fixed, the finite difference indexed by I is exactly K(I). All higher interactions are nonnegative, not only the single-gap tariff.

Compress the exponential subset sum by hull endpoints. For active gap i (g_i>=1), the combined contribution of all subsets with min=max=i is
[A_ii(2^{g_i}−1)−B_ii]/2.
For active endpoints i<j with no restriction on intermediate gaps, write G_mid=sum_{i<k<j}g_k. The combined contribution is
[A_ij(2^{g_i}−1)(2^{g_j}−1)2^{G_mid} + B_ij 1_{G_mid=0}]/2.
Reason: endpoint groups select nonempty subsets; intermediate sites arbitrary. The total number of subsets is the first product, their alternating signed sum is 1 if no interior skipped sites and 0 otherwise (endpoint nonempty signed sums each −1). These expressions, plus floor(r²/4), are an exact O(r²) arithmetic evaluation using prefix counts of gaps. For g_i=1 alone they yield exactly the peer single-gap excess after subtracting floor((r+1)^2/4). For two named skips in different gaps the interaction is (A+B)/2 (even-length segments); for three skips it is (A−B)/2. In particular the higher-order parity register is not reducible to pairwise address totals except in special degenerate configurations.

One can also preserve the cycle-length register by replacing K(I) with the number of containing segments of length d=l−1−|I|, which is the count of integers u in [max(1,j−d+1), min(i,r−d+1)]. This gives an exact finite marked histogram, rather than just all odd cycles. No unrestricted strong-class or Hamilton extremum result follows.

Archive lenses: full bad-indicator span fcbab37127c5d3e2469ebd12d5738eca618a7633; literal boundary 731b1f75b71ae0d398f06a2d234db88d76788871; complement-support overlap 87533b9f8edbe2255f31a001ef9856b1eb6af4b0.
