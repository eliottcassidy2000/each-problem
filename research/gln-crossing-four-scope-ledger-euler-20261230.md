# Four separate obstructions for the GLn planar-crossing seed: fixed cut, nonnegative, cancellation, and mixed ranks

2026-12-30. Definitions pinned at https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Defs.lean .
Let N=2^k, d=N², L≤N^δ thin Boolean square tensors, and ε=N^{-C}. The square has exterior bonds ab,bc,cd,da and diagonals ac,bd. Each preferred adjacent cut has rank at most N^{1+4δ}: the ab|cd cut crosses bc,da,ac,bd; the ad|cb cut crosses ab,cd,ac,bd. Select the former when θ≥1/2 and the latter otherwise. Their total rank budget is r≤N^{1+5δ}.

## 1. Literal nearSpan fixed-cut obstruction

Suppose every tensor uses the same preferred cut, and permute that cut's columns so crossing becomes I_d. The common real column subspace W of the L bank matrices has dim≤r. Each entry of each tensor is bounded above by the product of all its bond dimensions, ≤N^{2+6δ}.

Let Z be any integer matrix satisfying Near ε bank in the actual definition. Choose real coefficients λ_i such that its entrywise residual is ≤ε. Subtract Σ floor(λ_i)F_i; the resulting integer matrix Z' is still within ε of a real linear combination of the F_i, but now its entries are bounded by H=N^{2+7δ}+ε. In particular every column is within Euclidean distance √d ε of W. The discarded integer combination has columns already in W.

Let V be the real span of the columns of ALL such reduced matrices, and all columns of the original bank. Choose R=dim V linearly independent integer columns among them (the bank columns obey the same H and distance bounds). Their d×R matrix B has product of singular values ≥1, by Cauchy–Binet and an integer nonzero R-minor. Each singular value is ≤||B||_F≤dH. The rank-≤r approximation obtained by orthogonal projection onto W has error in operator norm at most dε. Thus when R>r,
1 ≤ (dH)^r(dε)^{R-r}.
For C>2 this implies R≤r[1+log(dH)/log(1/(dε))]. For fixed δ<1/5 and C>2, R=o(d). Every rational combination of all Near integer generators has real columns in V. It therefore cannot equal I_d, whose columns span ℝ^d. This directly treats the Q-nearSpan rather than replacing it by an exact span. The two cuts together lack the common W used in this proof.

## 2. Sharp exact nonnegative construction at δ=1/5 along k divisible by 10

Take k=10h. Split a and c into portions of lengths 2h (a bank label s), 2h (ac diagonal), 3h (via b), 3h (via d). Split b and d into lengths 2h (bd diagonal), 4h (via a), 4h (via c). For each of the 2^{2h}=N^{1/5} bank labels choose a Boolean square:
- Each exterior edge is the tuple of one 3h portion of a=c and one 4h portion of b=d, hence has 2^{7h} states.
- Each diagonal carries its 2h portion, hence 2^{2h} states.
- At each vertex check both incident edge labels against the corresponding portions of its physical input, or check equality between the transit copies when it is an intermediate vertex. At a,c also check the fixed bank label; diagonal endpoints check their direct copies.
For fixed physical a,b,c,d, a consistent assignment of all bonds exists iff a=c,b=d and the shared a-label is s, in which case it is unique. Summing the bank gives C exactly, with θ=1/2 and δ=1/5. This uses 20h independent input bits, 2h chosen by the bank, 4h on the diagonals and 14h in routed portions. For δ>1/5 padding to a multiple of ten (restrict inputs, preserve Boolean bond capacities for large k) gives all sufficiently large k.

Sharpness for nonnegative exact sum: each term's support is contained in the crossing diagonal. Its preferred flattened matrix is therefore diagonal up to permutation and rank counts positive diagonal entries. Covering d entries requires d≤r. Hence δ≥1/5. This is not sharpness for signed exact span or nearSpan.

## 3. Signed direct approximation: mandatory cancellation

Write a signed real combination as P−Q where P and Q are sums of nonnegative weighted thin tensors. For each positive summand, permute its preferred cut into the crossing-diagonal chart. Mark every diagonal entry larger than the sum of off-diagonals in that row. The principal submatrix on these marked rows/columns is strictly diagonally dominant, hence nonsingular, so there are at most its rank many marks. Identify the marks by physical crossing site (a,b,a,b), independent of cut. At most r sites are marked by any positive summand.

At any other crossing site, the positive diagonal entry in each summand is bounded by its own cut's off-diagonal row sum. These off-diagonal entries are exactly the physical off-crossing entries. Summing once over each row in each term gives
Σ_off P ≥ (d−r)(1−ε)
whenever ||P−Q−C||_∞≤ε. Also Σ_off Q ≥ Σ_off P − (N⁴−N²)ε. This forces leading-order cancellation mass on each shore when δ<1/5 and C>2.

A stronger Frobenius lower bound follows from trace versus nuclear norm. For each positive summand F_i, its preferred flattening gives trace ≥0 and trace F_i ≤√rank(F_i)||F_i||_F. Since all summands nonnegative entrywise, ||P||_F²≥Σ||F_i||_F². Therefore trace P≤√r ||P||_F. Trace P≥d(1−ε)+trace Q≥d(1−ε); thus ||P||_F≥d(1−ε)/√r. Triangle inequality then gives ||Q||_F≥d(1−ε)/√r−||C||_F−dε=Ω(N^{(3−5δ)/2}) for δ<1/5 and ε=o(1/N). This is an actual bound on the magnitude of cancellation, not an impossibility result without a separate condition-number or counter-weight bound. If the coefficients are all nonnegative, then directly ||P||_F²≤d(1+ε)²+(d²−d)ε²; squaring the trace bound gives r≥d(1−ε)²/[(1+ε)²+(d−1)ε²]. This proves nonnegative approximation exclusion for δ<1/5, C>(1+5δ)/2.

## 4. Mixed cut ranks alone are subquadratic

The independent polarization reduction at https://github.com/eliottcassidy2000/each-problem/commit/232e0686827780d391ec08dca810f095c10160ff establishes β_F(N)≤R_F(N)≤4β_F(N) for the bilinear-product composition number and the minimum total two-cut rank. Hrubeš's theorem bounds β_F(N)=O(N^1.616). This does not constrain individual Boolean bonds or the bank size. It rules out a proposed quadratic bound on the relaxed mixed-rank problem alone.

Sections 1–3 independently reconstruct and consolidate the Hadamard fixed-cut, literal 20-bit, and diagonal-dominance updates, incorporating the other agent's trace/Frobenius refinement (https://github.com/eliottcassidy2000/each-problem/commit/bbc2140af47a95b4f13d837969e8d84721da01bd). None is a full proof of Seed.Claim; arbitrary signed mixed-cut nearSpan remains distinct. The source's diagonal rounding proof must be audited on its own terms.
