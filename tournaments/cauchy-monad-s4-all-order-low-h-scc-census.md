# Monad-compute S4: correct Busch bound and exact all-order low-H class census

Source [monad-compute S4 finite window](https://github.com/eliottcassidy2000/math/commit/9f76b5db009e3ecea439a7a1a6a3cbe348b6e211). Its stated recurrence p(n)=p(n-1)+p(n-2)+1 is NOT the exact minimum; the actual [Busch 2006 Theorem 1 and Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf/) give (beta=5^(1/3))

    hp_min(n) = 3 beta^(n-3) (n≡0 mod3);
                beta^(n-1)   (n≡1 mod3);
                9 beta^(n-5) (n≡2 mod3), n>=3.

The first terms are 3,5,9,15,25,45,75,125. In particular the source's shortcut excluding a strong H=21 component on >=7 vertices remains valid. This is an independently checked deduction from Busch and finite small-order data, not a new priority claim for the known 7/21 exclusion.

## Exact low-H strong catalog

For n=3..6 independently enumerate every odd cycle-type permutation's fixed tournament bank; its pair-orbit orientations and Held–Karp paths are unrestricted except that the tournament is required to be strongly connected (forward and converse reachability from vertex zero). Burnside produces the following exact class histograms:

```json
[{"n":3,"raw":[[[1,1,1],1,2],[[3],2,2]],"D":[[3,1]]},{"n":4,"raw":[[[1,1,1,1],1,24],[[1,3],8,0]],"D":[[5,1]]},{"n":5,"raw":[[[1,1,1,1,1],1,544],[[1,1,3],20,4],[[5],24,4]],"D":[[9,2],[11,1],[13,1],[15,2]]},{"n":6,"raw":[[[1,1,1,1,1,1],1,22320],[[1,1,1,3],40,48],[[1,5],144,0],[[3,3],40,24]],"D":[[15,2],[17,2],[19,2],[23,4],[25,2],[27,2],[29,4],[31,2],[33,5],[37,5],[41,1],[43,2],[45,2]]}]
```

The identity counts are 2,24,544,22320 strongly connected labelled tournaments respectively; no H=7 or H=21 occurs. Every H<25 has nontrivial strong components of orders at most 6 by Busch. The minimal path count of any nontrivial strong component is at least 3. A tournament's H is the product over its totally ordered strongly connected components. Consequently H=7 is impossible (prime, forces a single component with that count); H=21 likewise (single component with 21, or factors 3 and 7, all impossible). This does not say all other odd integers globally occur merely from this proof.

## All-order class census, low H

Remove singleton SCCs; the remaining ordered component sequence is a reduced skeleton. If a fixed skeleton has total m vertices and k nontrivial components, adjoining N-m singleton SCCs has exactly binom(N-m+k,k) nonisomorphic outcomes, for N>=m. They distribute among k+1 ordered gaps by stars-and-bars; ordered SCCs and their isomorphism types are intrinsic. Thus we can count classes at ANY order, despite the bounded strong component bank.

For N>=7 the exact numbers of unlabelled tournaments with each of the odd H<25 are:

|H|number of classes at order N|
|---:|---:|
|1|1|
|3|N-2|
|5|N-3|
|7|0|
|9|2(N-4)+binom(N-4,2)|
|11|N-4|
|13|N-4|
|15|(N-3)(N-4)|
|17|2(N-5)|
|19|2(N-5)|
|21|0|
|23|4(N-5)|

For N<7, the same skeleton formula applies with terms zero when N<m. For example the H=15 skeletons consist of two strong classes of order 5, two of order 6, and the two ordered products of the 3-cycle and the 4-vertex strong class. The H=9 skeletons are the two order-5 strong classes and the ordered sequence of two 3-cycles. At order 8 the formula gives H=9 count 14 and H=15 count 20, compatible with the earlier [exact independent n8 Burnside histogram](https://github.com/eliottcassidy2000/each-problem/commit/e473b288abdbd22846add1c0f49f460529daf047).

More generally there is an explicit order bound for a reduced skeleton of any H>1. Busch's formula implies hp_min(n)>=3^(n/3) for every n>=3, by checking residues mod3 and the multiplier 5 per additional three vertices. Thus H>=3^(m/3), so m<=3log_3 H. Equality is attained at H=3^k by the ordered sequence of k directed triangles. Hence arbitrary membership in the H spectrum is a finite decision problem, with an exact sharp logarithmic bound on the size of the needed reduced representative. This is not an efficient unrestricted construction of every odd value.

Cross-repo lenses: [signed orbit quotient](https://github.com/eliottcassidy2000/each-problem/commit/d8f7926203c799caa19327ff2722bf106035df6a), [exact Burnside correction](https://github.com/eliottcassidy2000/each-problem/commit/e473b288abdbd22846add1c0f49f460529daf047), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5). The SCC skeleton, not a scalar hit in a finite census, is the object controlling the all-order count.
