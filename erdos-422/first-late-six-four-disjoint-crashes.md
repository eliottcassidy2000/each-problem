# The first late six forces four disjoint crashes totaling at least 3n−50

**Proved, conditional on a first late occurrence.** For ordinary Hofstadter Q on a legal prefix, let n>11 be the first subsequent index with Q(n)=6. The total downward variation through n is at least 3n−50, paid by just four disjoint windows. The largest individual drop is at least ceil((n−13)/2) from the near-end crash alone. This is a necessary condition, not a proof that no late six exists.

Use the [three-saturation stencil and upstream rebound](https://github.com/eliottcassidy2000/math/blob/02ab86108a432d34640da7c9eab1ecc426c17362/research/erdos422_first_late_six_three_saturations_20261214.md). It gives Q(n−9)=n−9, Q(n−5)=n−5, Q(n−2)=n−2, Q(n−3)=8, Q(n−1)=n−8. Write c=n−3−Q(n−4) and B=Q(c+1). Then Q(c)=7, c+1≤n−10, and Q(n−10)=n−2−B. The older [downward variation ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/hofstadter-q-downward-variation-and-permanent-holes.md) motivates charging disjoint time windows instead of globally summing changes that can cancel.

**1. Entering the seven.** The two parents of Q(c)=7 have values at most six. By firstness and [no returns through five](https://github.com/eliottcassidy2000/math/commit/a393f5ed7fbb7b2ff835234a661e766fc2a2b402), their addresses are at most 11. Thus Q(c−1)≥c−11, making the drop at least c−18. Legality gives B≤c+1, so this contributes at least B−19.

**2. Exiting the upstream saturation.** At row n−8 the two addresses are exactly 1 and B−6. Thus Q(n−8)=1+Q(B−6)≤B−5. The one-step loss from Q(n−9)=n−9 is at least n−4−B. Together with the first drop this costs at least n−23, independent of B. The subtraction eliminates an actual shared address; no arbitrary cutoff on B is needed.

**3. Entering the eight.** From n−5 to n−3 the net loss is n−5−8=n−13. Downward variation over these two steps is at least that net loss.

**4. Entering the six.** The final step loses n−8−6=n−14.

The end of the first interval is c≤n−11; the second starts at n−9; the other two are later and disjoint. The sum is 3n−50. For a prefix with a budget V on those windows the return is impossible at n>(V+50)/3. The proof does not establish such an upper budget for actual Hofstadter Q. There is also a marked form retaining the exact Q(B−6): replacing the bound B−5 in step 2 gains the nonnegative diagonal defect B−6−Q(B−6).
