# Every fixed strict-triple deficit is a checkerboard Ferrers partition

30 December 2026. Extends [the exact one-deficit theorem](https://github.com/eliottcassidy2000/each-problem/commit/4c41d7039bc1b5c5069fc34ef63f9e9387f7e97b) and [Riemann's strict-triple maximal shell](https://github.com/eliottcassidy2000/each-problem/commit/c807ec53aecda75c548221462a7737342b598c5d). This is an actual Ferrers bijection, not a numerical analogy. It concerns the strict-triple count, not general LRC.

## Stable finite kernel for all fixed deficits

For a strictly increasing integer speed list v_1,...,v_n, define the local deficits d_j=floor((j−1)/2)−number of strict earlier pairs summing to v_j, and D_actual=Σd_j. Fix D>=1 and assume n>=10D+3. Set T=4D+1, L=n−T. Every list with D_actual<=D is a positive integer dilation of a list of the form
  1,2,...,L, L+b_1,...,L+b_T,
with b_i increasing and i≤b_i≤i+2D+1.

Proof: among the last 2D+2 odd indices at most D can be deficient, so there must be adjacent perfect odd sites j,j+2. The smaller is at least n−4D−3>=5, and the larger at least L. By the paired-reflection proof in the one-deficit theorem the prefix through j+2 lies on two arithmetic rails, v_(2i−1)=a+(i−1)h, v_(2i)=ih. If 2a≠h then each even index 2r with r>=2 loses ceil((r−1)/2)≥1 triples, because only even+even sums can hit even sites. There are at least floor((L−1)/2)−1>D such sites since L>=6D+2. Thus 2a=h. Divide the AP prefix by a. Each later index has at least one valid pair (its allowance is greater than D), so it too is an integer multiple of a.

For the next site s=L+b_i with t=i−1 previously added sites, at most t summing pairs use a tail site, since pairs at the given target are disjoint. Initially it needs at least floor((L+t)/2)−D−t = floor((L−t)/2)−D≥1 pairs within [1,L]. The exact number there is max(0,floor((2L+1−s)/2)), so s<=L+t+2D+2, equivalently b_i<=i+2D+1. Hence all tail offsets lie in [1,T+2D+1]=[1,6D+2]. Every earlier tail entry can be paired with a distinct prefix entry given by the positive offset difference (<=6D+1<=L), and no two tail sites sum to the target (2L+3>L+6D+2). Thus the exact local deficit is
  d_(L+i)=floor((L+1−i)/2)−floor((L+1−b_i)/2).

## Exact marked bijection

Set h_i=b_i−i, a nondecreasing list of nonnegative integers. Reverse it to form a partition λ_j=h_(T+1−j), 1≤j≤T, dropping zero parts. The formula above becomes
  D_actual = Σ_j [floor((n+j)/2)−floor((n+j−λ_j)/2)]
           = #{(j,c)∈λ: n+j+c is odd}.
So for odd n the deficit is the black-cell count of a checkerboard Young diagram (black at (1,1)); for even n it is the white-cell count. This is the entire mark, not merely a bound.

Conversely any ordinary partition with chosen-color count <=D has both its width and height <=2D+1: a row or column of length 2D+2 includes D+1 of each color. Pad to T rows, reverse to get h_i, set b_i=i+h_i. These satisfy the exact terminal bounds; the pair count formula proves the required deficit. The maps are inverse and gcd(1,2,...)=1 ensures unique normalized speed lists. Hence for n>=10D+3 the exact count of normalized lists at deficit d<=D is independent of n except parity.

## Closed generating functions for stable deficit counts

Write (q;q)_∞=∏_(k>=1)(1−q^k). The classical two-runner abacus bijection decomposes every partition into its unique 2-core staircase (r,r−1,...,1) and two arbitrary quotient partitions. Explicitly, pad the parts to an even t large enough, form beta-numbers λ_i+t−i, and separate their parity. A removable rim domino moves one beta-number down by two into a vacant nonnegative position. Packing the two parity runners gives the core; the displacements from packed positions, divided by two and listed in decreasing runner order, are two independent ordinary partitions. Conversely the two displacement partitions reconstruct the beads. Increasing the even padding by two leaves the core and quotients unchanged. No rim domino can remain exactly when successive positive parts differ by one and the last is one: otherwise a gap permits a horizontal domino, or a repeated part permits a vertical domino at the end of its block. Thus the core is a staircase. Each removed domino has one black and one white square, so its chosen-color contribution is one, the total |quotient_0|+|quotient_1|.

The staircase of height r has ceil(r/2)^2 black cells and floor(r/2)(floor(r/2)+1) white cells (sum the odd and even diagonal lengths respectively). Therefore the two stable generating series are

  F_odd(q) = [1+2Σ_(k>=1) q^(k²)] / (q;q)_∞²,
  F_even(q)= [2Σ_(k>=0) q^(k(k+1))] / (q;q)_∞².

Their coefficients at d=0,1,2,3,4,5 are odd 1,4,9,20,42,80 and even 2,4,12,24,50,92. In particular the 0- and 1-deficit exact classifications agree. These are stable series: for a specified coefficient apply the theorem when n>=10d+3 (or for d=0 use the known maximizer theorem n>=5). They are not asserted to describe smaller n without separate analysis.

## Independent exact replay

For D=1,...,5 and n=10D+3,10D+4, start from the proven AP prefix and recursively extend by every integer sum of distinct preceding sites larger than the largest site, discarding any branch whose deficit exceeds D. This recurrence directly evaluates physical triples, not diagram colors. The ten resulting coefficient vectors matched the series through D: [1,4]/[2,4], [1,4,9]/[2,4,12], [1,4,9,20]/[2,4,12,24], [1,4,9,20,42]/[2,4,12,24,50], [1,4,9,20,42,80]/[2,4,12,24,50,92]. Total 9,695 recursion nodes (25+27+124+129+420+431+1211+1232+3028+3068). The proofs above, rather than these ten samples, give all D.

Three archival lenses now have a literal connection: [marked Zeckendorf–Ferrers fibers](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) retain a choice diagram rather than its scalar norm; [actual Ferrers minor addresses](https://github.com/eliottcassidy2000/math/commit/8b1270a8ae2a0fd4d5695651825624871f33d97c) likewise distinguish named row and column marks; [Hardy's generalized parity-weight Ferrers shadow](https://github.com/eliottcassidy2000/math/commit/94101c8a99e81bfeba6b0294607d5aaa706d3e65) is another exact rather than metaphorical reduction of a rank problem to an order ideal. Here the original speed list is recovered from the marked partition, and its strict-triple deficit is exactly one color of the diagram. No assertion about an arbitrary speed list far from maximal, or about a proof of LRC.
