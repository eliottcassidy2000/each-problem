# S316 transfer: exact failures of two spectral shortcuts and the correct joint Delsarte register

Actual archived source https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a computes an unweighted Hoffman number, raw weighted chart adjacency (including diagonal), and an origin-weight rather than pair-distance Krawtchouk distribution. Here are two exact counterexamples and the correct all-order formulation.

## 1. Ordinary cardinality Hoffman bound fails on the actual n=5 metagraph
Use forward adjacent arcs, lexicographic nonadjacent chord mask, low bit first. Converse-merged representatives [0,1,2,4,5,6,8,12,13,22] have simple adjacency rows
```
0111001000
1010100000
1101111010
1010110100
0111010010
0011100011
1010000100
0001001010
0010110101
0000010010
```
The four reps 0,5,12,22 form an independent set. The degree vector d=(4,3,7,5,5,5,3,3,5,2) has d^T A d=906, d^T d=196, so lambda_max>=906/196>9/2. Leading principal minors of A+3I are 3,8,20,48,99,228,509,909,664,1203, all positive. Thus lambda_min>−3. The archived cardinality formula alpha<=10/(1−lambda_max/lambda_min) would give alpha<4, contradiction. Numerical spectral ratio 2.600115459 and claimed alpha<=3.8459831 therefore do not furnish an independent-set bound. The actual alpha is 4 in the exhaustive class census.

For a symmetric nonnegative *zero-diagonal* adjacency with Perron eigenvector v>0 normalized to norm one, the correct nonregular independent-set bound is **sum_{i in I} v_i^2 <= -lambda_min/(lambda_max-lambda_min)**. Indeed the vector w supported on I with w_i=v_i has norm squared mass mu, inner product with v equal mu, and w^TAw=0. The spectral decomposition gives 0>=lambda_max mu^2+lambda_min(mu−mu^2). Summing over color classes gives the usual Hoffman chromatic lower bound even when nonregular. It does not bound the number of vertices unless Perron weights are uniform.

## 2. Raw chart-weight adjacency is not a chromatic matrix
At n=4 the merged simple graph is K_3, while the archived raw flip-count W (including loops) at reps 0,1,2 is
```
0 2 1
2 0 4
1 4 10
```
Its Perron value is at least 10, and W+5I is positive definite (leading minors 5,21,246). Therefore 1−lambda_max/lambda_min>3, even though chi=3. The cause is precisely the diagonal raw flip count: within-class cube moves must not be treated as proper-coloring edges. Removing W's diagonal restores the zero-diagonal bound. At n=5 it changes the weighted Hoffman value from 2.4237670 to 2.2200085; at n=6 from 3.0391636 to 2.6866078. These numbers do not approach the exact values 4,5 by this route.

## 3. Correct joint Delsarte constraints
For any chosen chart fiber F, the pair-distance (not origin-weight) enumerator B_i=|{(x,y) in F²:dist(x,y)=i}|/|F| satisfies sum_i B_i K_k(i;m)>=0. The identity is the sum over all k-element coordinate subsets S of |sum_(x in F) (-1)^(S dot x)|²/|F|. Origin weight gives a single Fourier sum and can be negative. More importantly, a bandlimit of the scalar Hamilton statistic does NOT bandlimit fiber indicators. The transitive class has a singleton strict chart at every order (all adjacent arcs dictate the unique Hamilton spine), hence its indicator has nonzero Fourier coefficients at *every* degree. Therefore the proposed aggregate zero of nonnegative class Delsarte energies at high degree is impossible at every n>=3, regardless of the exact scalar bandlimit.

The actual positive-semidefinite object is a **joint** matrix indexed by chart classes:
```
G_k(C,D)= sum_(|S|=k) hat(1_C)(S) hat(1_D)(S).
```
It is PSD, and G_k times the all-ones vector is zero for k>0, because the class indicators partition the cube. Let h be the Hamilton count vector. The scalar bandlimit of H=sum_C h_C 1_C implies G_k h=0 at degrees beyond that bandlimit, not G_k=0. The diagonal of G_k is the pair-distance Krawtchouk energy, and its trace is strictly positive at every degree from the transitive singleton. This gives the exact signed cross-class mark that was lost by the archive's sum of diagonal terms. It is a valid input to a joint SDP, not by itself a chromatic proof. A proper class-coloring also permits within-class adjacent charts and hence its color fibers need not themselves have code minimum distance >=2.

S313 independently determined chi=6 ordinary and merged at n=7, with clique number 4 in the merged graph, so the conjectural clique proof already cannot extrapolate from n<=5. See https://github.com/eliottcassidy2000/each-problem/commit/742dbf9a60d4adee54fd59400d0ce1be1ed1d0df. The source's S316 proposed Delsarte shortcut thus needs a genuinely joint marked constraint rather than the scalar H-bandlimit or the observed orbit count.

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76). The operative higher-order structure is a PSD matrix of signed class overlaps, not independent diagonal constraints.
