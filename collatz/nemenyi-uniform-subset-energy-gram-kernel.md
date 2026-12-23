# Uniform subset-energy observer: exact Gram kernel and minimal repair

Sources: [math S75 final pairing guards](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session75_final_mathematics_20261027/PAIRING_GUARDS.md) and [spectral programme](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session75_overnight_black_root_spectral_20261027/README.md). This extends the four-child averaging and parity reconstruction while distinguishing raw vector sums from energies.

## Uniform grouping
For n real Hilbert vectors x_i, C=sum ||x_i||² and P=||sum x_i||². If k divides n, a uniformly random equipartition into k-element groups has expected summed group energy C+(k-1)(P-C)/(n-1): a pair occurs in the same group with probability (k-1)/(n-1). This recovers the three pairing average at n=4,k=2. It is not a positive-part invoice identity.

## Full Gram observer
Let n>=4 and 2<=k<=n-2. For every k-subset S of [n], read E_S=||sum_{i in S}x_i||². The linear map on real symmetric Gram matrices has exactly n-dimensional kernel. Its elements are precisely
```
g_ii=d_i,
g_ij=-(d_i+d_j)/(2(k-1)), i != j,
```
with arbitrary real d_i.

Proof: every displayed matrix has zero k-energy by counting each diagonal contribution in k-1 pairs. Conversely for any kernel matrix fix distinct a,b. Subtract the two zero energies on R+a and R+b, with R a (k-1)-subset disjoint from a,b. Then
d_a-d_b+2 sum_{i in R}(g_ai-g_bi)=0.
Since 1<=k-1<=n-3, swapping a single element in R implies the summands g_ai-g_bi are constant as i varies outside a,b. Consequently g_ai-g_bi=-(d_a-d_b)/(2(k-1)). The off-diagonal entries h_ij=g_ij+(d_i+d_j)/(2(k-1)) now agree along each row or column of the off-diagonal array and hence all equal a common h. Substitution into any k-energy gives k(k-1)h=0, hence h=0.

Thus the rank of the energy observation is n(n-1)/2, independent of k in the stated range. The kernel is genuinely present even on positive definite Gram matrices: perturb a sufficiently large positive multiple of the identity by any sufficiently small nonzero kernel matrix. It cannot be removed by taking more k-subset observations.

## Exact optimal repair by a second size
Choose any l with 1<=l<=n-1 and l != k. On the kernel above its l-subset energy is (k-l)/(k-1) times sum_{i in S}d_i. The l-set incidence vectors span R^n: differences give every e_i-e_j, and one incidence row has sum l !=0. In fact exactly n distinct probes suffice: on the first l+1 vertices take the l+1 subsets omitting one vertex; then for each extra vertex take it together with a fixed l-1 of the first vertices. The first block is J-I, determinant +/-l, and remaining columns are unit pivots. All n new energy probes reconstruct the missing diagonal bank. Fewer than n real linear probes cannot annihilate the n-dimensional kernel. This optimality holds on the positive definite cone as well, not just on formal symmetric matrices.

Integral side: the chosen n by n incidence matrix has Smith factors 1 repeated n-1 times and l once. The full l-subset incidence matrix has the same factors: by row differences its integer row span contains every e_i-e_j, and every row has coordinate sum l; it therefore spans exactly the lattice of integer vectors with sum divisible by l. This separates the integral raw observation loss from real Gram energy loss, and generalizes S75's parity Smith factor. Over the complex numbers real energies read only the real symmetric part of a Hermitian Gram; imaginary skew entries are additionally invisible.

## Connections and scope
The S75 hidden parity in pair sums, the p^3 integral Paley carrier's named lattice index, and the S74 actual backward-cycle budget all distinguish a compressed measurement from its physical lift. Uniform grouping has a clean mean but retains n undetermined Gram coordinates. The two-size repair supplies a precise way to increase the information content rather than simply average a second time. This is a linear observation theorem, not an assertion about all dynamically admissible ROOT states or Collatz descent.
