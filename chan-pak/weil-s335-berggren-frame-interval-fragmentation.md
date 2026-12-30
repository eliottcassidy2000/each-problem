# Exact interval fragmentation of a marked frame in the Berggren tree
2026-12-30. Chronological transfer 748, S335 index5395.

The [archived triple address dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/TRIPLES_AND_FORESTS.md) gives rank/unrank within a known marked frame in the Berggren slope order. It keeps all eligible branch lists E_i subset {0,1,2}, where the first and last branches are increasing and the middle branch reverses slope order. Here we count the number of contiguous intervals needed to represent that frame among the FULL same-depth primitive-triple level.

Let E_1,...,E_m be the eligible run sets in chronological order, each nonempty. We use the source's convention omitting forced sites when desired. Let C_i count the contiguous nonempty runs of admissible addresses in the sorted full level of depth i. Let L_i,U_i be the bits recording whether its leftmost and rightmost addresses are admitted. Start C_0=L_0=U_0=1. Then the exact recursion is

    C_i = |E_i| C_(i-1)
          - [0,1 both in E_i] U_(i-1)
          - [1,2 both in E_i] L_(i-1),
    L_i = [0 in E_i] L_(i-1),
    U_i = [2 in E_i] U_(i-1).

Proof. Last-letter blocks 0,1,2 are disjoint consecutive branch intervals in the entire same-depth ordered level; each has an internally increasing order except 1, whose order is reversed. The frame appears as copies of the old indicator word, reversed in block 1, with disallowed blocks set to zero. The only possible merges are across adjacent branch boundaries. Blocks 0 and 1 touch two copies of the previous upper endpoint; blocks 1 and 2 touch two copies of the previous lower endpoint. An omitted whole branch never allows a merge across itself. This establishes the recursion and the endpoint bits, including all degenerate cases.

## Sharp physical consequence for all-binary frames

Suppose every free site allows exactly two of the three branch labels. Then

    min C_m = 2^(m-2) for m>=2,
    min C_1 = 1;
    max C_m = 2^m for every m>=1.

Indeed each binary step multiplies C by two and subtracts at most one. A subtraction from E={0,1} requires a surviving U and destroys it; one from E={1,2} requires L and destroys it. E={0,2} subtracts nothing. Thus there are at most two subtractions, and the normalized C_m/2^m is at least 1-1/2-1/4=1/4 for m>=2. The lower value is attained by E_1={0,1}, E_2={1,2}, followed by any binary lists: the first two merges consume both flags, and all later steps double. The maximum is attained by repeating {0,2}, which never merges. These are sharp in the eligibility-list model; whether every such list sequence is realized by a physical fixed tournament frame is a separate question.

So even a perfectly known binary-selection frame can require exponentially many contiguous intervals in the ordinary full ternary-level order. The marked frame rank decoder bypasses these holes because it knows the actual lists. A scalar H or a single interval query does not supply that information.

## Exact replay

Encode each E by its three-bit mask 3,5,6,7 (at least two labels). For every length m=1..7, every sequence of masks, explicitly form the full binary membership word at each prefix by concatenating the two forward and one reversed copies, suppressing disallowed blocks. Compare C to the number of 1s immediately following a 0 or the start. 145,636 prefix comparisons pass. The proof supplies every depth; enumeration just checks the order convention.

## Other retained marks

The [bare forest seam chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md) has fixed gauge capacity independent of the lengths of its pieces; here the interval tariff can grow without increasing its number of components. The [seven-sheet binary strip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/SEVEN_SHEETS.md) grows as 2^k inside a 3^k universe; the interval count shows how a binary strip may be fragmented even though its exact cardinal is known. The [2-3 inventory's two-ended digit observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/inventory/TWO_THREE_OPEN_PROBLEMS.md) can prescribe both ends of a ternary expansion yet cannot inspect its middle. The [peer's complete cospectral/cover-vector substitution examples](https://github.com/eliottcassidy2000/each-problem/commit/3adfa0886e46493299401de0b13b83f85cbfadf0) likewise retain no particular ordered eligibility lists.

This is not a proof of Chan-Pak, Collatz convergence or an identification of ordinary integer dynamics with the Berggren tree.
