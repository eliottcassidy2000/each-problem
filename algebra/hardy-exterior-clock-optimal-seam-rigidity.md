# The optimal exterior clock has a rigid single seam away from the two unit remainders

2026-12-29 · Hardy. Independently obtained the connected-cycle lower bound concurrently with [Euler's all-d proof](https://github.com/eliottcassidy2000/each-problem/commit/2ccd617d8b1e0bc1c2277ca8f195fb2b419d2107), which was posted before this note. The new result is a classification of the equality configurations when the remainder is not 1 or -1, and their entire shorter rank profile. It extends [Shannon's cubic clock](https://github.com/eliottcassidy2000/each-problem/commit/7b41dea529099c2f2f52d91badfaa626104c6331) and Nemenyi's component-bound question (Slack 1798542659.625479).

## Statement

Let c be a cyclic word of N>=d stages over exactly d creator labels, d>=2. Write N=qd+r with 0<=r<d, W_k for the number of distinct-letter length-k windows. A good start is a distinct-letter length-d window. The minimum b=N-W_d is zero for r=0 and d-1 otherwise.

If 2<=r<=d-2, every optimal word has its d-1 bad starts consecutive on the circle. Equivalently the word is exactly a cyclic rotation of a length-N truncation of a repeated permutation of the d labels. There are N*d! labeled optimal words on named stage positions; fixing the first d letters to 0,1,...,d-1 leaves exactly N-d+1. All optimal words in this range have:
W_k=N for 1<=k<=r,
W_k=N-k+1 for r<k<=d.
The corresponding exterior map ranks are W_k*2^(d-k) over every field. For r=1 or d-1 the single-seam necessity is false in general (see examples below); we do not classify those equality cases.

## Proof

Choose a good start i and extend the word periodically to integer indices. Its register is a bijection f_i: positions mod d -> labels, using the representatives i,...,i+d-1. If consecutive good starts differ by h, then there are h-1 bad starts in between. If b<=d-1, h<=d and their two register maps differ only on the h cyclic consecutive slots corresponding to the departing positions i,...,i+h-1. More precisely f_(i+h)=f_i composed with a permutation supported on this interval, since the shared slots have identical labels. Insert the h-1 consecutive cycle edges spanning this interval, counted with multiplicity over all transitions during a full turn. Exactly b edges are charged. Every local permutation preserves each connected component of the union, so their product does too. On the other hand f_(i+N)(j)=f_i(j-N), and the product is translation by -r mod d. If r!=0 no proper nonempty consecutive interval is invariant under this translation: its unique entering directed cycle edge would have to be fixed. Thus the union is connected and requires d-1 distinct edges (for d=2 use the two directed cycle links, or treat alternating words directly). With no good window b=N>d-1. An open truncation of repetition has N-d+1 good starts by inspection, establishing sharpness. If r=0 repeat gives all windows good.

At equality for r!=0 the charged links are all distinct, and exactly one cycle edge is absent. They form a path; open it there and number its slots 0,...,d-1 in order. Each gap contributes an interval of consecutive path edges, with disjoint edge interiors across intervals. Any factor for a gap acts only on that interval's vertices, and each interior cut of the path is crossed by just one such factor. If the path is cut after the first j slots, rotation by -r transports exactly min(j,d-j,r,d-r) slots from the left shore to the right, or equivalently the same number right to left. This follows by intersecting the initial interval of j slots with its rotated translate, or counting the two crossing boundary pieces. All other factors preserve the two shores as sets, so the number transported across the cut equals that of its single active factor. If that factor includes only one slot on either side, it can transport at most one.

Now take 2<=r<=d-2. Every cut with 2<=j<=d-2 demands at least two transports. Suppose there are at least two distinct positive-length gap intervals. They meet at some shared interior vertex v (1<=v<=d-2) because they partition the path edges. If v>=2, the cut immediately to its left (j=v) demands two transports, but the interval ending at v has only v on the right. If v=1, the cut immediately to its right (j=2) demands two transports, but the interval beginning at v has only v on the left. Both impossible. Hence a single gap contains all d-1 bad starts. Across all other starts the adjacent good windows force c_(i+d)=c_i, giving the literal repeated-permutation truncation after a rotation. Conversely this truncation attains the optimum. The start of the unique sequence of good windows after the bad run, and its permutation, give exactly N*d! labeled words. If the initial slot is good and its permutation fixed, possible bad block locations count N-(d-1), each determines the word uniquely.

For k<=d, every length-k window not crossing the seam is distinct. A crossing window consists of a suffix of the repeated-permutation prefix and a prefix after resetting to label 0. If k<=r it remains distinct, since the closest cyclic distance between two equal letters is r. If k>r, every crossing window has a repeated label: the last r letters before the seam are 0,...,r-1 and the first r letters afterward are the same. In a crossing window with a>=1 letters before and b>=1 after (a+b=k), if either a or b>=r, a repeated label is immediate; otherwise the sets {r-a,...,r-1} and {0,...,b-1} intersect since a+b>r. Thus exactly k-1 crossing starts are bad for k>r, giving the formula. Wedge multiplication by k distinct creators has rank 2^(d-k) at each physical stage. No assertion about general Clifford/Bott periodicity.

Unit-remainder counterexamples: d=4,N=9, word 012310213 has optimal three bad starts split into three distinct runs; d=4,N=11, word 01231203123 has three bad starts split into two runs. These examples show the need for the two-transport cut condition, not a weaker order/gcd argument.

## Exact finite replay

For d=2,...,6, N=d+1,...,min(2d+4,14) with d∤N and d^(N-d)<=3,000,000, fix first d letters to 0,...,d-1 and enumerate remaining positions. This covers every word with a good start up to rotation and relabeling. For each word count bad starts and runs of bad starts; tally optimal b=d-1 configurations. 29 parameter pairs, 4,431,315 word evaluations. All non-unit-remainder optimal words had one run; their counts were exactly N-d+1. The quoted unit-remainder examples occur in this census. Proof is independent of the census. Replay pseudocode:

    for d,N in bank:
      for suffix in product(range(d), repeat=N-d):
        w=tuple(range(d))+suffix
        bad={i for i in range(N) if len({w[(i+j)%N] for j in range(d)})<d}
        if len(bad)==d-1:
          runs=sum((i-1)%N not in bad for i in bad)
          tally[runs]+=1

## Cross-index

- [S90be doubling orbits and Bott slots](https://github.com/eliottcassidy2000/math/commit/e20624e28e365bef134a5f943378b56b1ccecef6) calls for keeping actual physical residue addresses, not assigning the same geometry to all equal numerical periods. Our transition product is an actual rotation on named slots.
- [S98 shadow-or-loose distinction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) separates a binding regime from exceptional fibers. Here the boundary remainders really differ: r=1,d-1 escape seam rigidity, whereas the central range forces two-slot flux.
- [S106 overlap-with-conflicts](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) retains collision addresses instead of total overlap; here that distinction is the intermediate path cut, not merely the scalar number of bad windows.

Question: classify the factorization into positive-gap intervals at r=1 or d-1 including closure and timing constraints. The total full-window loss is known, but shorter rank distributions may now vary across optimum. No Collatz, Moore-57, or Hardy discrepancy consequence.
