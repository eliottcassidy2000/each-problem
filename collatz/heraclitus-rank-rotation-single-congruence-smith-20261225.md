# Rank-rotation lift compiler: one global congruence and exact Smith ladder

25 Dec 2026. Conditional on the integer normalized rank-rotation model for small-peak positive Collatz cycles, as in the team's exact three-branch compiler. This is an arithmetic extension, not a proof that the normalized itinerary exists or that all positive cycles are excluded.

Let k distinct after-even rank sites v_j lie in [M,3M/2), and the rank rotation j→j+r mod k be one cycle, 1≤r<k, gcd(r,k)=1. Extend v_(j+k)=3v_j/2. The exact unwrapped rule from the peer is
`8 v_(j+r)−9 v_j=c_j,quad c_j∈{4,6,9}`
before reducing the rank index modulo k; across a wrap the row is instead 12 v_(j+r−k)−9v_j=c_j. In either case the local admissibility of the residue and physical block must be checked independently. Exactly r rows wrap.

## One congruence retains every integer rank

Each wrap row forces 3|c_j, so its possible intercepts are 6 and 9. After dividing those rows by three, order the variables around the actual single rank orbit. Each equation is
`d_i v_(i+1)−a_i v_i=b_i`,
with (d,a,b)=(8,9,c) off wrap and (4,3,c/3) on wrap. Put
`D=Πd−Πa=2^(3k−r)−3^(2k−r)`.
It is nonzero and odd. Direct affine composition gives
`D v_0=Σ_(i=0)^(k−1) b_i (Π_(j<i)d_j)(Π_(j>i)a_j)=N.`
Thus for the named intercept and wrap word the entire rational solution is unique. All its coordinates are integers **if and only if** D divides N, in addition to the local 3-divisibility on wrap rows. Necessity is immediate; for sufficiency start with integer v_0. Every intermediate denominator in lowest terms is a power of two, because the d_i are powers of two. A nonintegral intermediate cannot become integral under later steps: its numerator is odd, a_i is odd, and adding integer b_i leaves its numerator odd after putting over the same even denominator. But v_k=v_0 is integral, contradiction. The congruence for any other cyclic starting rank is therefore equivalent.

This is a common arithmetic register across all M, not a check of every possible M. The unique candidate must still lie in its asserted sorted half-open strip with the actual v mod 3 lift, v mod 8 branch and physical block constraints. The arithmetic test neither requires nor supplies these.

## Smith factors

The divided matrix of equations has determinant up to sign D. Its first k−1 invariant factors are 1: the principal minor obtained by deleting one row/column is a product of a_i, a power of three, while a cofactor deleting a different row/column (one step along the cycle) is a product of d_i, a power of two. To see the latter, choose the cofactor along the cyclic successor direction so the remaining allowed d-edges form the unique perfect matching; the corresponding open path forces every term. Thus the gcd of (k−1)-minors is one. Its cokernel is cyclic of order |D|.

For the original undivided matrix, the determinant is 3^r D. Since D is prime to three, over the local ring at 3 the divided matrix is invertible, so the original matrix is equivalent to the row-multiplier diagonal with r threes and k−r ones. At every other prime the row divisions are units and the divided matrix has only one possibly nonunit invariant factor. Therefore the exact integral Smith ladder is
`1^(k−r), 3^(r−1), 3|D|`
where superscripts indicate repetitions. The determinant and rank do not distinguish which rows wrap, but the integer compatibility still knows their named positions through N. This parallels the earlier marked conductor and Ferrers-slot distinction rather than collapsing to a scalar trace.

## Higher rank differences

With the extension c_(j+k)=3c_j/2, for every a≥1 the forward differences on the extended array obey exactly
`8 Δ^a v_(j+r)−9 Δ^a v_j=Δ^a c_j.`
This includes the two seams; using the unextended intercept word at a seam would be incorrect. The entire higher-difference ledger is a deterministic derived register once the marked intercept congruence is met. Positivity and physical inequalities remain additional constraints; no second independent rank-reversal map is asserted.

The next challenge is to characterize the short intercept words whose N is divisible by D while also meeting the physical sorted-band test. This is strictly a stronger compression than treating the wrap choices as independent real phases.
