# One cut per run for repeated parity lifts

This sharpens the [all-length parity lift](https://github.com/eliottcassidy2000/each-problem/blob/dd87f67815ed97db58e1f10864ab391eaf1c39b9/erdos-142/all-length-parity-lift-alternating-defects.md). Let A⊂[0,n) be k-AP-free, k≥3, and t=2h+1. For each odd j≤k−1 dividing t put d=t/j. Count the maximal consecutive d-runs in A of length ℓ≥ceil((k+j−1)/2); let C_t be the sum of those counts over j. Then the physical alternating-defect matching bound improves to

    ν_union ≥ (2|A| − r_k(2n) − c_t − C_t)/(2k),

where c_t is the cheaper of the two occupied h-boundaries. The reversal rules are unchanged: either listed sign at even k, at least one sign at half the bound at odd k.

## Why one lifted deletion suffices per run

Use 2A ∪ (2A+t), clipped to [0,2n), reflecting A first if the other boundary is cheaper. A mixed k-AP with repeated projection has odd step d and a pair at index separation j=t/d. The even positions and odd positions separately project to contiguous d-runs, and the repeated projection makes those two runs overlap, so all projections lie in one maximal d-run.

In units of d measured from twice the first base point of that maximal run, the two lifted tracks are 0,2,…,2ℓ−2 and j,j+2,…,j+2ℓ−2. Every k-AP of step d inside those tracks is a window in their common contiguous segment [j−1,2ℓ−1]. Its length is L=2ℓ−j+1, so it exists only if L≥k. Also L≤2k−2 by k-AP-freeness. Every k-window in the segment therefore contains the site numbered j−1+(L−k), the last possible start. Delete that *one lifted site* (or do nothing if clipping removed it already, in which case no such window survives). The deletions kill all repeated projections. Now delete both copies of each physical site in a maximal matching of the alternating-defect union. Every remaining progression would project injectively and avoid the matching, which is impossible.

## Scan bound with no factor growing in k

A counted run at j uses at least ceil((k+j−1)/2)−1 distinct consecutive pairs of gap d, disjoint from the pairs charged to other runs at the same d. For t≤H, sum those counts over d≤H/j. The collection of partners of any fixed left endpoint is k-AP-free in an interval of length floor(H/j). Consequently

    Σ_(odd t≤H) C_t ≤ |A| Σ_(odd j≤k−1) r_k(floor(H/j))/(ceil((k+j−1)/2)−1)
                    ≤ 2|A|r_k(H).

For the last inequality there are floor(k/2) summands and each denominator is at least ceil(k/2)−1. This replaces an O(k)|A|r_k(H) repeat charge by a uniform bound with explicit shorter-scale terms. It does not provide favorable shells at all lengths, a linear matching, either signed mean, or the fixed-length asymptotic.

Finite check: exhaustive all subsets through n=11, k=3,…,7 and odd 1≤t<2n, retaining k-AP-free sets. Across 151,118 cases, all 35,526 lifted progressions with repeated projections met the chosen cuts. In 19,468 cases the cut bank was nonempty and strictly smaller than the old 2|B_t| charge.
