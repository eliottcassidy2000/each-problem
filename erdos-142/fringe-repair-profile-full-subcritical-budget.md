# The full subcritical budget for planting a fringe repair profile

The [arbitrary repair-profile construction](https://github.com/eliottcassidy2000/each-problem/commit/5298c37c434192463e30f4e32055e78c54ef8a74) works whenever
`Q + sum_(j<Q) k_j = o(1/delta)`,
where delta=r_3(N)/N, Q is the number of consecutive exterior candidates, and k_j are their prescribed nonnegative joint-disjoint blocker costs. The board, construction, and average planting bound are unchanged. The earlier Q by Q symmetric scale was only a convenient sufficient choice.

To check fit, set beta=log_3 2 and M=sum k_j. The two offset rows have perturbation O(Q(M+1)^(1/beta)). Since 1/delta=O(N^(1−beta)) by the elementary ternary digit construction, even Q and M both O(1/delta) give a perturbation O(N^(1/beta−beta))=o(N), as 1/beta−beta<1. Thus the two prescribed rows can still be separated near N/4 and N/2 and the scan continues to have length comparable to N.

With p=2M, the relative deletion loss is `O(p/R + (p+Q)delta + (p²+pQ)/N)`. The middle term tends to zero by the stated hypothesis; the first and last tend to zero already under O(1/delta), since 2(1−beta)<1. Therefore bounded costs can be prescribed on nearly 1/delta named exterior candidates (for example floor(1/(delta log(2/delta))) consecutive sites), or every site can be assigned growing cost with both length and cost of order delta^(−1/2)/log(2/delta). No uniform information on exact extremizers, other seams, or signed means follows.
