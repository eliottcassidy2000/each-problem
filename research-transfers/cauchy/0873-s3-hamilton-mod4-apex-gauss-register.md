# Transfer 873 — KPS S3: exact conditional mod-four Hamilton bias
Source [S3 session](https://github.com/eliottcassidy2000/math/commit/3a23ffecba550afe2415e98fca95dcebac698422), which reports finite mod-4 bias and an eventual-uniformity expectation. The following is exact for a fixed old board and a uniform random apex, not an unconditional limiting distribution.

## Quadratic phase of the apex
Fix an old tournament B on k sites. Write x_i=1 if a new apex v points to i. Let s_i,e_i count old Hamilton paths starting or ending at i, respectively, and let K_ij count ordered decompositions of all old sites into two nonempty directed paths, the first ending at i and the second starting at j. Then
[
 H(B+x)=\sum_i x_i s_i+\sum_i(1-x_i)e_i+\sum_{i\ne j}(1-x_i)x_jK_{ij}.
]
This follows by the unique position of v in a Hamilton path. Every value is odd by Rédei, so every nonconstant coefficient of this multilinear polynomial is even: evaluate it at the all-zero word, singletons, then pairs. Hence q(x)=(H(B+x)-1)/2 mod2 is a quadratic Boolean polynomial with
- constant (H(B)-1)/2;
- linear coefficient at j: (s_j-e_j+sum_i K_ij)/2 mod2;
- cross coefficient ij: -(K_ij+K_ji)/2 mod2.
The exact half-integers are integral before reduction. In particular the cross register requires both ordered endpoint-cover readings, not their total.

Let R be the alternating polar matrix (zero diagonal, cross coefficient off diagonal) and r=rank_F2 R. The signed bias E_x(-1)^q is either zero or ±2^(-r/2). Proof by squaring the sum: replace the second variable by x+h. Averaging in x annihilates every h with Rh≠0; on the radical q(h)+q(0) is linear, so its average is either zero or one. The squared bias is therefore zero or |ker R|/2^k. This gives a precise sufficient route to unconditional equidistribution: if the rank tends to infinity in probability for random old B, the averaged bias tends to zero. It is not yet a proof of that rank condition.

## Exact transitive backbone clock
If B is transitive with vertices 1,...,k, k>=2, K_ij=1 for i=j-1, zero for i<j-1, and 2^(i-j-1) for i>j. Indeed every vertex strictly between j and i can be assigned independently to the two increasing paths, and the others are forced. Thus q(x)=x_(k-1)+sum_{j-i=1 or 2} x_i x_j mod2. The quadratic interaction is the square of a path. It has a four-state transfer: order previous bits 00,01,10,11 and append c with sign (-1)^(c(a+b)). The row-to-column matrix is
[
 T=\begin{pmatrix}1&1&0&0\\0&0&1&-1\\1&-1&0&0\\0&0&1&1\end{pmatrix}.
]
Apply an extra (-1)^c on the penultimate appended coordinate; initialize with the sign of x_1x_2, with the linear sign included at initialization for k=2,3. The final sum S_k=2^k E(-1)^q. Direct multiplication gives T^6 rows (0,0,0,-8),(0,0,-8,0),(0,8,0,0),(8,0,0,0) and T^12=-64I. For k>=4, the same two boundary transitions follow k-4 ordinary transitions, so S_(k+12)=-64 S_k. At k=4,...,15 the values are 8,8,8,16,16,0,0,0,-64,-128,-128,-256. Consequently an apex on a transitive backbone has exact unbiased mod-four H iff k=9,10,11 mod12 for k>=4, and its signs/magnitudes outside those classes follow the scale-clock. No extension to arbitrary backbone rank is inferred.

## Replay
Every old labeled tournament k=2,3,4,5 with every apex word was evaluated by exact subset dynamic programming for H modulo four. The quadratic polynomial reconstructed from zero, singleton and doubleton inputs correctly evaluated all 33,864 extensions, and every conditional signed sum had the rank-predicted magnitude or zero. At k=5, 160 old boards have rank2 and positive bias, 704 rank4 and positive bias, 160 rank4 and zero bias (all 1024 old boards accounted for). This gives overall n=6 H≡1 mod4 proportion 20480/32768=5/8; observed bias depends on the old board, not a uniform independent-residue assumption.

## Crosswalk
- [Endpoint conservation](https://github.com/eliottcassidy2000/each-problem/commit/1b68f09a69d8bf22dd17d84f195c8c334d68b09d): the named incoming/outgoing endpoint vectors are exactly the linear part, while two-path covers give the quadratic part.
- [Half-open partition](https://github.com/eliottcassidy2000/math/commit/38f0e80de5a773dac800bf90a7231f8cba23ec34): partition at the unique apex position.
- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): a finite signed transfer can yield a second recurrence beyond a scalar count.
- [Cartan agenda](https://github.com/eliottcassidy2000/math/commit/fa3186cf9aa400c8c0d5071cb479974e4ed74601): the characteristic-two rank and the named parity seam are actual information, not a raw dimension tally.

No unconditional general H-spectrum or Chan–Pak conclusion.
