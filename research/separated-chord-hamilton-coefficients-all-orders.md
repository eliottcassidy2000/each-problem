# Separated chord matchings: exact Hamilton mixed coefficients

Take the transitive order with shores L and H of k vertices each and m middle vertices, ordered L<M<H. Match the low and high shores and make just those k arcs reversible. Let K(m) be the coefficient of the product of all k Boolean reversal variables in the multilinear Hamilton-path count. This is the full alternating flip sum. It extends the [interleaved two-chord calculation](https://github.com/eliottcassidy2000/each-problem/commit/c87b856540bd1721f163b234c64dbafdefc4d20c) and answers the three-chord question.

## Exact contraction
Expand the count path by path. Any path not using at least one marked arc cancels in the alternating sum. A path using them all with s descending marks has sign (-1)^(k-s); every other edge ascends. Remove the middle vertices. Each marked chord remains consecutive in the resulting endpoint word. Every now-adjacent pair either was already adjacent, or straddles a nonempty increasing middle block and goes from L to H. Thus precisely the following skeletons qualify: permutations of the 2k endpoints using all marked adjacencies and having no unmarked descents. Conversely, insert each middle vertex into any unmarked L→H slot, including external slots with a virtual initial low and virtual terminal high; sort vertices ascending in each occupied slot. This accounts for all paths uniquely. A marked L→H adjacency must remain literal and cannot receive an insertion.

There are s downcrossings of the shore cut and therefore s+1 upcrossings including the two possible external transitions. Exactly k−s of these are marked. If A_s is the number of qualifying skeletons with s descending marks, this proves
K(m) = sum_s (-1)^(k-s) A_s (2s+1−k)^m,
with A_s=0 if 2s+1−k<0 and 0^0=1. In particular A_k=k! (any order of the descending blocks). There is no base between k+1 and k−1.

## Exact second term
For each chord j let l_j be the number of other low endpoints smaller than its low endpoint; let h_j be the number of other high endpoints larger than its high endpoint; let c_j count the other chords satisfying both conditions. Make exactly j forward. If first or last, there are (h_j+l_j)(k−2)! skeletons: choose the one neighboring block and order the remainder. In an interior position choose a preceding descending block with smaller low and a distinct following descending block with larger high. There are l_j h_j−c_j choices, (k−3)! arrangements of the others, and k−2 possible interior positions. For k≥3,
A_(k−1)=(k−2)! [k(k−1)+sum_j(l_j h_j−c_j)].
The remainder of K(m) has bases ≤k−3, with finite coefficients independent of m.

## Three chords
Write B=sum_j(l_j h_j−c_j). Then A_2=6+B. For s=1 the only possible order of the two forward blocks and the descending block is F D F. Choosing the two distinct forward blocks around D imposes the same low/high requirements as the middle-position count for one F and two D, with the two candidates interchanged. Thus A_1=B and
K(m)=6·4^m−(6+B)·2^m+B·0^m.
For the six matchings 012,021,102,120,201,210 (high endpoints indexed by increasing low endpoints), B is 1,1,1,2,2,2 respectively. Direct Hamilton subset DP checked 384 physical boards (all eight flip masks, six matchings, m=0,…,7). The argument proves every m, not just the checks. No exact odd-integer realization follows from a mixed coefficient alone.

Archive comparisons: [mid-band localization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20542-L20551) retains the physical interval, as the middle block does here; [Chan–Pak pullback admissibility](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43741-L43751) insists a formal read lift to a legal board, as the unique insertion does; [productive closure of H=7 and 21](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69435-L69445) distinguishes actual counts from arithmetic combinations, just as this coefficient must not be confused with a path count.
