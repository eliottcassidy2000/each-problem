# Exact joint law down to depth 230: six factors and a two-test adaptivity gap

Extend the [row-232 audit, definitions and complete executable verifier](https://github.com/eliottcassidy2000/each-problem/commit/950a716c3356dd6102023e807998c514e83e6090) on the [five-guard, 2²⁴ half-gap tape](https://github.com/eliottcassidy2000/each-problem/commit/808fe2a16b3b4e26c73ed1298f57ef51e452c68a). Start at 3; retain the actual parity and least dyadic ceiling of every consecutive prime half-gap. Completions have those readings and avoid endpoint multiples of 3,5,7,17,53 except equality. Write H_d(i) for the ordinary iterated adjacent absolute difference of the half-gaps, indexed by the rightmost zero-based gap index i. Its parity is fixed by XOR. Record δ=floor(H/2), **not** just a flag.

The exact numbers of distinct complete row words at depths 230 through 238 are

    768 → 216 → 18 → 8 → 4 → 4 → 4 → 4 → 1.

In particular the last three new regions are not artefacts of a free-entry bound. Even pinning the exact final endpoint does not remove their alternatives.

## Six independent factors

Each header is reference index I, singleton cuts l and r (gap interval [l,r)), peak weighted states and local tape count. Each subsequent line gives the depth, offsets relative to I, then possible δ words with probabilities under uniform compatible tapes. Unlisted entries are zero. The six factors are independent at a fixed depth. Between depths there is no resampling: apply the absolute difference rule to the reconstructed word.

~~~
10655497 10655258 10655551 3648 7212656295936000
230 [-5, -3, 11, 13, 49] [('00000', '521/756'), ('00001', '89/756'), ('00110', '19/252'), ('11110', '89/756')]
231 [-5, -4, -3, -2, 12, 13, 14, 49] [('00000000', '521/756'), ('00000001', '89/756'), ('00001110', '19/252'), ('11111110', '89/756')]
11765470 11765161 11765500 51730 2549427030593372160000
230 [-79, -17, -15, -1, 27] [('00000', '148931/148940'), ('00001', '3/148940'), ('01110', '3/148940'), ('10000', '3/148940')]
231 [-78, -16, -15, -1, 0] [('00000', '74467/74470'), ('01111', '3/148940'), ('10000', '3/148940')]
11911924 11911687 11911943 31416 113422673903616000
230 [-4, 0, 2, 4, 6, 8, 10, 12, 14] [('000000000', '107/120'), ('010000000', '1/40'), ('021111111', '1/24'), ('100000000', '1/24')]
231 [0, 1, 2, 3, 5, 6, 8, 9, 11, 12, 13, 14, 15] [('0000000000000', '14/15'), ('1100000000000', '1/40'), ('2211111111111', '1/24')]
13799023 13798793 13799043 2089287 663826025180705587200000
230 [0, 8] [('00', '91439/91441'), ('11', '2/91441')]
231 [] [('', '1')]
15952841 15952604 15952848 49686 71453097857433600000
230 [0, 2, 6] [('000', '3767/3780'), ('111', '13/3780')]
231 [0, 1, 2] [('000', '3767/3780'), ('111', '13/3780')]
16653434 16653203 16653467 986733 1883369078349889536000
230 [0, 6, 26, 30, 32] [('00000', '300931/304500'), ('00110', '563/60900'), ('11101', '13/5250')]
231 [0, 1, 6, 26, 30] [('00000', '300931/304500'), ('00011', '563/60900'), ('11110', '13/5250')]
~~~

In particular at index 11911924 the depth-230 heights include 1,3,5. A single binary flag there loses a real distinction.

## Optimal coordinate decoding

Ask whether H_230(i)>1 at a named index. To determine the whole depth-230 word the worst-case minimum is **11 adaptive tests but 13 fixed tests**. The separate costs in table order are (2,3,2,1,1,2) versus (3,3,3,1,1,2).

Indeed ignore constant and duplicate flag columns in each factor. The first and third four-word factors each give a three-edge chain of dependencies in the following sense: three distinct test columns are necessary (omit any column and two words coalesce), but a balanced first split leaves two pairs, each separated by one more read. Use offsets 11 and 0 respectively as the balanced first reads. The second four-word factor is a zero vector and three disjoint nonempty alternatives, so the all-zero branch costs three even adaptively. In the last factor two tests suffice, e.g. offsets 0 and 26. Two-word factors cost one. Costs add because the possible set is a Cartesian product and each coordinate addresses one factor. Formally an adversary for each factor always chooses a branch maximizing remaining optimal decision depth, so their sum can fall by at most one per query. For exact-height rather than flag reads the third factor needs only two fixed sites (−4 and 0), giving 12 fixed and still 11 adaptive. This is a coordinate model, not a bound against arbitrary coded questions.

## Reproducible enumeration and gluing

Repeat the source audit with threshold 230 instead of 232 in **both** DEEP and EARLY checks. The complete block receipts linked there, including interrupted ranges and their restarts, leave only these six possible blocks (the three additional ones are in the [right section](https://github.com/eliottcassidy2000/each-problem/commit/3cd91457bcb2a28a87a2c65f1bb1096ad917dc0e)). I reran these six with G=94605, 500-site collars and depth 238:

~~~
PASS 10485760 10747904 237 10655497 2639364 396779923 298857000
PASS 11534336 11796480 233 11765470 569996 297918507 236419837
PASS 11796480 12058624 237 11911924 930455 326001593 259978712
PASS 13631488 13893632 230 13799023 5421592 452506621 336923867
PASS 15728640 15990784 231 15952841 1966766 376978314 298015413
PASS 16515072 16777216 231 16653434 4180635 525623136 371534945
~~~

The startup corner had no EARLY records, PASS 238 256 8 238 20 1796 1737. Convert DEEP positions by adding the block start, deduplicate (position,depth), and use these replacement calls to the source Python replay (raise its 300000 state guard to 2700000):

~~~python
replay(10655497,191909149,[(-5, 230), (-5, 231), (-5, 232), (-5, 233), (-5, 234), (-4, 231), (-4, 233), (-3, 230), (-3, 231), (-3, 234), (-2, 231), (-2, 235), (-1, 236), (0, 237), (11, 230), (12, 231), (13, 230), (13, 231), (14, 231), (15, 232), (49, 230), (49, 231)])
replay(11765470,213137633,[(-79, 230), (-78, 231), (-17, 230), (-16, 231), (-15, 230), (-15, 231), (-1, 230), (-1, 231), (-1, 232), (0, 231), (0, 233), (1, 232), (1, 233), (2, 233), (27, 230)])
replay(11911924,215949031,[(-4, 230), (0, 230), (0, 231), (0, 232), (0, 233), (0, 234), (0, 235), (0, 236), (0, 237), (1, 231), (1, 233), (1, 235), (1, 237), (2, 230), (2, 231), (2, 232), (2, 236), (3, 231), (4, 230), (5, 231), (6, 230), (6, 231), (8, 230), (8, 231), (9, 231), (10, 230), (11, 231), (12, 230), (12, 231), (13, 231), (14, 230), (14, 231), (15, 231), (16, 232), (17, 233), (18, 234)])
replay(13799023,252311819,[(0, 230), (8, 230)])
replay(15952841,294151069,[(0, 230), (0, 231), (1, 231), (2, 230), (2, 231), (6, 230)])
replay(16653434,307829413,[(0, 230), (0, 231), (1, 231), (6, 230), (6, 231), (26, 230), (26, 231), (30, 230), (30, 231), (32, 230)])
~~~

For the two largest frontiers I also used a compiled implementation: fix the two cuts found by the collar pass, compute viable residues backwards from the unique exit using precisely the allowed bands, start at the unique entry, and merge by (current residue, truncated difference column, all heights already read). Extend the column by the new gap then successive absolute differences against the preceding column. Omitted trailing binary entries are the known XOR parities. Sum weights with checked unsigned 128-bit additions; the Python version uses arbitrary integers. The last factor agrees between the two runs. To obtain the displayed marginals, retain the coordinates at that depth, integer-divide each by two and sum multiplicities by the resulting string. The six support sizes multiply to the claimed totals.

Every compatible tape survives the free collars, which force singleton residues at both cuts of each factor. The maximum segment length is 339, so its displacement is positive and at most 339·256=86784 < 94605. Equal endpoint residues therefore force **exact** displacement. Interior legal paths can be substituted freely and simultaneously into the actual tape; conversely each global path restricts to six such paths. The external choices contribute the same multiplicative count for every combination, with or without the fixed final endpoint. This proves the support and probabilities without assuming mixing or independent prime gaps. It is a finite observation theorem, not Gilbreath's conjecture.
