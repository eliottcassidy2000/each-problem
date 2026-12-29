# Two named reads reconstruct the single-core signature

Let s start in 1 and end in 0, with known length m, and put r(s)=sum_(i<j) s_i(1−s_j) w(j−i), w(d)=2^max(d−2,0). The Hamilton-path count in the single-core model is 1+2r(s). The parent and the card deleting the first chain vertex determine the entire word. This improves the number of reads relative to the [full ordered deck](https://github.com/eliottcassidy2000/each-problem/commit/b168f068a3a47dd8dcb2b6b1ab5d96b7558d9f5b) only when the parent statistic is available as a separate read.

Let r_- denote the first-deletion count and z_i=1−s_i. For m>=3,
`r−r_- = z_2+z_3+sum_(j=4)^m z_j 2^(j−3)`.
The first-deletion card retains distances between every pair of remaining vertices. Hence if r−r_- is odd, z_2+z_3=1 and the remaining places decode by ordinary binary expansion. There are at most two candidates; swapping adjacent 01 to 10 in the suffix strictly increases r_- because it adds one internal pair and only moves existing weighted pairs farther apart. So the card selects one.

If the difference is even, the unit sum is either zero or two. When both are possible, changing zero to two subtracts one from the high binary bank. Let l>=4 be the first set high bit of the candidate with unit sum zero, counting from the low end. On sites 2,...,l the chain bits change from 1^(l−2)0 to 0^(l−2)1. The former suffix has a positive internal contribution inside this segment and the latter has none. For a zero at any j>l, the old 1 at l−1 contributes w(j−l+1)>=w(j−l), already at least what the entire new segment contributes. Other pairs are unchanged. Thus the old suffix has strictly larger r_-, and again the card chooses uniquely. Enforce the terminal zero and the known length in both cases. For m<=2 the canonical signature is already fixed.

The two reads are nonadaptive. The statement does not address noisy reads, a card-only bank, or the density of attainable Hamilton counts.
