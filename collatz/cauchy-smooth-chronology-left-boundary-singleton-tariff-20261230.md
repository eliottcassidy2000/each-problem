# A sharper Haar chronology lower bound from the immediately preceding odd run
2026-12-30. Complement to [Weil's exact zero-run mark](https://github.com/eliottcassidy2000/each-problem/commit/47739ccdbae13e4dba7c0683a70c1f9a9ff28051), [Euler's typical limiting rate](https://github.com/eliottcassidy2000/each-problem/commit/30cce26a373d951a6ccf0f178a131fe5014d95e6) and Heraclitus's [constructive renewal improvement](https://app.slack.com/archives/C0CR5PHT4LR/p1798597449009659). Here O=1, E=0; basic non-singleton blocks are O^a E X with X free. Every nonbasic smooth block terminates in E followed by a free last letter by the preceding negative-basin equivalence. The h=7 words at lengths 19,…,270 begin 10, have f=7 under f(w)=Σ ceil(zero-run length/2), and at each length have two possibilities (free last bit).

## Deterministic left-run surcharge
For an occurrence of an h=7 word starting at a chosen boundary, let t count consecutive ones immediately before its start (truncate at beginning of the whole word). Any partition selecting this block forces at least max(t−1,0) singleton-one blocks immediately before it.

Proof: the t preceding ones form a suffix of one maximal one-run; the chosen exceptional word is anchored at its last one since its second letter is zero. A nonsingleton smooth block ending before this boundary can cover at most one of the preceding t ones: it must end E X, so can only enter the beginning of the run as the free last letter. No nonsingleton wholly inside that one-run can be smooth, since it has no penultimate E. Therefore all other preceding ones must be singleton blocks. Distinct chosen h=7 occurrences have disjoint such preceding one-runs because an h=7 word starts 10, hence must start at the last one of its own maximal run. A singleton-one has f=0, so its one-group cost is not already counted by the zero-run mark. This does not require the chosen occurrences to be independent or even to form a renewal process.

Let K_N be the minimum number of smooth groups partitioning a word of length N. By subadditivity of f, every proposed partition gives
K_N >= f(W_N) − Σ_over_chosen_short E max(0, 6−max(t−1,0)) − Σ_over_chosen_long E (L−1).
The first sum is over the h=7 extensions of lengths 19 through 270; the second bounds all other exceptional blocks (length≥271). To see this, use K_N=Σ block costs and f(W_N)≤Σ f(block); a basic block costs at least f, the short exceptional f−1 is 6, and the specified singleton ones pay back at least max(t−1,0). Discard negative net savings. This is valid even if other exceptional blocks create interaction, since any nonsingleton smooth block ends EX and can cover at most the first one of the marked preceding run.

## Exact mean of the sharpened charge
For fair iid bits, conditional on any specified exceptional word at its start, t has geometric mass 2^(−t−1), independent of the word. Thus
E max(0,6−max(t−1,0))
=6(1/2+1/4)+5/8+4/16+3/32+2/64+1/128
=705/128.
The eligible h=7 word probability summed over lengths 19,…,270 is less than 2^(−17), by two words per length. So the total expected short-occurrence charge per site is <705/2^24. The long-word tail is bounded by Σ_{L≥271}2L(L−1)2^(−L)<10^−75, as in the earlier proof. Applying the ergodic theorem to the integrable sum of local occurrence charges and to f gives
liminf K_N/N >= 1/3 −705/2^24 −10^−75 >0.3332913.
The finite initial one-run correction is negligible almost surely. The previous constructive upper bound 0.3333180747 remains complementary. This tightens the lower bound by 63/2^24 without any overlap independence. It does not yet compute the exact limiting group rate.

## Boundary and next test
The right boundary cannot create an odd-zero seam loss for h=7 words themselves: their final zero-run is even when the free last letter is E, or absent when that letter is O. The left boundary is where the extra cost resides. To go beyond the universal t−1 charge, separate odd/even lengths of the zero-run preceding the marked one-run, then price whether a previous exceptional word has already used its first one. Such events cannot be treated as independent blindly.

Three historical lenses: [four-run dyadic boundary](https://github.com/eliottcassidy2000/math/commit/72471131f903cd65990b0627f6200804a2aff513), [constant-run boundary multiplicity](https://github.com/eliottcassidy2000/math/commit/2244e38c93aeb247b7b678351c61bc98930ac191), and [torsion progression run profiles](https://github.com/eliottcassidy2000/math/commit/51996379c7a1a70dbf4f06b1d6b4eb9c4544c20b). The atlas's guarded allocation principle motivates identifying the actual preceding run before averaging. The result is a Haar chronology tariff for the literal smooth language, not for any specific ordinary positive orbit or for Collatz convergence.
