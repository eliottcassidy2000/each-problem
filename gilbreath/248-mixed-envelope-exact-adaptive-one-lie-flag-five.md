# Three independent 248-guard witnesses give sharp noisy verification prices

Combine the [mixed envelope](https://github.com/eliottcassidy2000/math/commit/d45d1326e83d1aebc07ee6074b42ed0dd753eeac) with the [earlier two-witness price](https://github.com/eliottcassidy2000/math/commit/7371de9423b1c922e780a6c672f119a61ccab0ea). Use the same staggered guard and the same supplied depth-172 packet: 22 cold heights may reach 8, all 31 hot heights may drop by four, and +40,+41,+42 may additionally drop anywhere in their mod-four classes. A binary probe is an XOR of unary equality flags on named heights. We must accept the actual row and reject every unsafe row; other safe rows may be left uncertified. This is not the full guard decision problem.

**One erasure costs four probes. One wrong reply costs six fixed or exactly five adaptive probes.**

## The three-dimensional witness cube

Take three independent binary changes to the actual row:
1. +98 goes from 4 to 0. The guard then fails at offset 98 after one fold; that cone cannot see the other changes.
2. +16,+17 go from 6,8 to 2,4, using the early breach witness from the combined envelope. The guard fails at +32 after 63 folds; its right endpoint is too early to see changes 1 or 3.
3. +40,+41,+42 go from (24,22,24) to (4,2,0). The guard fails at +66 after 31 folds. Its seed starts at +35, so neither earlier witness can cancel it.

Each change means one toggle of the entire listed packet. Their supports are disjoint, and the named failure cones do not see the other two packets. Thus all seven nonzero cube members are unsafe. On this cube any allowed XOR probe is affine: every individual height takes only two values as a function of its associated packet bit. These are synthetic witness inputs, not changes to any prime.

## Fixed and adaptive bounds

Reference equality flags at +98, +16 and +42 (or the alternative marks in the combined-envelope certificate) suffice in clean conditions. Code those three flags. The four-symbol even-parity code gives erasure distance two. The binary simplex code with any one of its seven nonzero columns deleted gives six probes with distance three. Conversely, on the witness cube any verified fixed bank must give a three-dimensional binary linear code with the corresponding minimum distance. Each nonzero query is one on four of the seven nonzero cube vectors. Thus a distance requirement D forces 4n≥7D, giving four reads for D=2 and six for D=3.

For the adaptive one-lie upper bound, ask the three reference flags, written as deviations. If at least two are 1, reject. If exactly one is 1, repeat that flag twice, accepting iff both repeats are 0. If all three are 0, ask for their XOR, accepting after a zero reply and repeating after a one reply. At most five queries are used; an unsafe row cannot enter an accepting branch with one false answer.

For the lower bound, take any purported four-probe adaptive tree and follow the reference answers for its first three probes. Remove constant offsets so those answers are zero. If the first three linear forms have rank less than three, a nonzero witness matches all three. It then matches either the reference's truthful fourth answer or the reference's fourth answer with a lie. If instead the forms are independent, change witness coordinates so their answers are the three standard bits. A nonzero unit input can give three zero replies by lying on its single 1. If the fourth probe is zero on that unit input, it shares the all-honest reference transcript. If it is one, it shares the reference transcript with a final lie. Both are impossible. The same argument for a shorter tree follows by padding it. For an erasure, any erased position leaves at least three independent answers necessary on the reference branch.

The same upper and lower arguments give an exact general law: a free k-dimensional witness cube and k sufficient equality flags cost k+2 adaptive binary parity probes against one lie (k≥1). An accepting path need not use a single fixed linear code. None of these prices implies a cap envelope for the prime array.
