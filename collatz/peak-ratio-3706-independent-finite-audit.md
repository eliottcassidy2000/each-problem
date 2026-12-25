# Independent numerical audit of the 3.706 shortcut-cycle tariff

This verifies the arithmetic inputs of the [3.706 refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798238926791429), retaining the [earlier contour audit](https://github.com/eliottcassidy2000/math/commit/12b1a4a1d609b842de4498edadd74bc8abf0af58) as a dependency. It is not an independent reconstruction of the contour.

* A prime sieve with 56-bit positive-series upper bounds verifies every \(\psi(2j)<1.016383(2j)\) for \(332\le j\le5000\). The largest upper ratio is at 664, about 1.013418998686234. Each logarithm was obtained as \(b\ln2+\ln(p/2^b)\), avoiding long series at a large prime. For the published tail use [Rosser–Schoenfeld, Theorems 9, 13, 18](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-6/issue-1/Approximate-formulas-for-some-functions-of-prime-numbers/10.1215/ijm/1255631807.pdf): up to \(10^8\) use the upper bound \(\vartheta(x)<x\) from x=10000, then use 1.01624x; add at most \(1.42620\sqrt x\) in either range.
* The positive atanh series verifies the arc bound 0.5213 (the log ratio uses atanh argument 353/3353), with the affine guard included for e≥71, and grid caps 17,95,203,4759 at 31,179,389,9126. An exact min-plus replay on remainders below 9126 gives maximum excess \(141381/9126=15.4921104536489\ldots\), at remainder 8847.
* All ten proposed finite continued-fraction comparisons passed, independently. I used 85,000-bit log enclosures with termwise floors and stopped only on the first disagreement of the two endpoints, obtaining 24,944 common digits (one more than the first reported replay), final denominator bit length 42,491. The finite-height comparison at each range [a,b] uses the mixed grid greedily over full 9126 blocks with the exact min-plus remainder; this is bounded by the monotone price \(4759(J+1)/9126+16\), but for the specific reported endpoints one may instead use a monotone prefix maximum of the integer visit caps. The independent replay for each reported endpoint is:

~~~
71 115 0
116 226 1
227 508 1
509 1223 0
1224 3030 5
3031 7733 1
7734 19947 1
19948 51673 0
51674 134084 1
134085 199999 57040
~~~

The table gives a, b, and the bit margin from the particular endpoint run. For monotonicity without a prefix replay, use the original recurrence A(n)=min_q[c_q+A(max(0,n−q))] at all lengths, which is monotone by induction, and the exact partial grid count below q=389, also monotone as the prefix and presence arc increase. The capped remainder calculation supplies the large-height upper slope. No claim about cycles of other ratios or all Collatz trajectories follows.
