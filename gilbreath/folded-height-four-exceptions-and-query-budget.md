# Height-four folded collisions: exact exception count and a constant query loss

Continue the [height-three Pascal mask](https://github.com/eliottcassidy2000/each-problem/commit/c5622b9ca4c8f32507fc9b67b4d409560e006b8a), [Gauss's general sparse correction](https://github.com/eliottcassidy2000/each-problem/commit/a551a314504e1989c7bf344b32c25e8a71bde996), and [the affine exception lower bound](https://github.com/eliottcassidy2000/each-problem/commit/24011818548ea70e71274db60669a6d48056577e). With equal marks 4 and k>=2 binary interior bits, there are exactly **2(2^b-1-b)** exceptions to the Pascal bit, where b=popcount(k). Each exceptional apex has height 2. If k is a power of two the only active sites in the Pascal mask are the two endpoints, so one comparison (or two singleton parity reads, optimally, in the literal interval bank for k>2) suffices. At any other width the worst-case cost is at least k−3, even for arbitrary subset parity queries and feedback.

## Exception count

Write L_j and R_j for the boundary bit forms, 0<=j<k, each triangular bank being invertible. The ledger sums are S_L=1+wt(L), S_R=1+wt(R). Folding a mark of 4 yields the parity bit plus two exactly when its ledger is at most two. At x=0 both sums equal 1 so the two extra twos cancel. Else an exceptional height of 2 occurs precisely when one bank is a unit vector and the other has odd weight >=3. Other cases leave the ordinary Pascal bit unchanged.

Use zero-based indices. The right form at depth j is z^(k-1-j)(1+z)^j, which in the left basis (1+z)^s has coefficient binom(k−1−j,s−j) at s>=j. Thus if L=e_s, the right weight is the number W(t) of integers n with t⊆n<k in binary, where t=k−1−s. The parity of W(t) is binom(k,t+1) mod 2 by the hockey-stick identity. Hence it is odd at precisely the 2^b−1 values for which j=t+1 is a nonzero submask of k. Among these W(t)=1 iff the smallest strict supermask t+lowbit(j) is at least k, equivalently k−j<lowbit(j). Since k−j consists of the omitted set bits, this means j is a nonempty upper prefix of the set bits of k (possibly all), giving b choices. The rest each produce one exception, and reflection doubles without overlap.

## Query lower bound

On an exceptional transcript every consistent input belongs to E={apex=2}. E lies in the union of the inverse images of the two standard unit bases under the invertible left and right transforms. Each of those sets is affinely independent. Hence an affine subspace of dimension r contained in E satisfies 2^r <= 2(r+1), so r<=3. An adaptive parity transcript is affine of codimension at most the number of reads, giving the k−3 lower bound with no extra Pascal read. Reading all k bits is always sufficient; this note does not determine the intermediate optimum.

Direct integer replay checked 32,764 tapes through k=14. These are synthetic binary interiors, not asserted to occur among consecutive primes.
