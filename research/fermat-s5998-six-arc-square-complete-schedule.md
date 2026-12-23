# S5998: exact scheduling law for the noncrossing six-reversal sevenfold square

Source [increasing square](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_increasing_square_20261117/README.md) gives one six-arc route that increases every vertical track and keeps horizontal order at every step. We classify **all 720 single-flip orders** in that fixed physical cube, for every possible common two-cover fiber, and find the optimal number of fully asynchronous batches. Unlike the old five-arc ratio-64 obstruction, this exterior is robust under many but not arbitrary schedules.

Number the six named flips 0,...,5 in the source order; flip 4 is (5,7). For a two-track pair h_-<h_+ with common P=P₂, all partial exteriors read H_s=alpha_s P+beta_s h. Define x=P/h_+>=2, the smaller ratio. For more than two tracks use the largest h in the fiber. Horizontal ordering is unchanged iff beta_s>0 and a step increases each track iff its two endpoint ratio tests hold.

**Theorem.** The exact number of strictly increasing, noncrossing orders of the six named flips is

    312 + 12[ x>2 ] + 12[ x>13/4 ] + 36[ x>32/5 ] + 24[ x>28 ].

In particular 312 work for every actual source profile, 396 is the maximum even at arbitrarily large ratio. All possible failures are associated with the scheduling of flip 4. No pairwise precedence poset encodes the universal safe orders: each ordered pair of distinct flips occurs in both orders among the 312 valid permutations, yet not all permutations are valid.

For any x>=2, three asynchronous batches are necessary and sufficient, where all permutations inside each simultaneous batch must remain strictly increasing and noncrossing at every individual step. A valid schedule is {0}, {4}, {1,2,3,5}; its largest freely permutable batch has size four. No valid schedule can contain a batch of size five.

## Exact 64-mask certificate

Independently compute the two-run coefficients by substituting TT1 and TT2 into each partial exterior, as the source does for seven stages. All 64 quotients are strong, checked by reachability. Every edge adding any flip other than 4 is strictly increasing for every x>=2 and has both beta positive, except when it starts at mask16 (flip4 alone, beta=-5), which is already invalid. For flip4 the complete classification is given below. Let s be the bitmask of the subset of the five OTHER flips that precede 4. Table entries are s: (delta alpha,delta beta), grouped by exact condition.

Always permitted at x>=2:

    1:(47,4), 2:(49,6), 3:(67,14), 6:(24,-16),
    7:(26,-12), 8:(39,0), 9:(58,8), 10:(63,12),
    11:(73,14),13:(11,-20),14:(26,-16),15:(20,-10),
    32:(11,-18),33:(24,-14),34:(30,-10),35:(34,-8),
    40:(28,-10),41:(33,-10),42:(42,-4),43:(38,-6).

Additional permit conditions:

    5:(12,-24),       x>2
    12:(8,-26),       x>13/4
    38,46:(5,-32),    x>32/5
    4:(1,-28),        x>28.

Never permitted:

    0: beta after flip is -5;
    36:(-8,-36),37:(-11,-42),39:(-7,-34),
    44:(-3,-36),45:(-14,-38),47:(-15,-30).

Every listed increment with positive alpha is tested on x=P/h_+, since the larger ratio on the other tracks only increases the gain; the never cases have both increments negative or fail beta positivity. No hidden tradeoff between both tracks remains.

For independently reproducible checks, start from the source's rows (318,8,2,20,38,78,159,63,254) and six flip pairs (1,6),(2,6),(2,7),(3,6),(5,7),(3,7). For each mask s flip its named bits, compute H1 with the last slot singleton via ordinary subset path DP, and H2 replacing it by a transitive pair. Then alpha=(H2−H1)/2,beta=H1−2alpha. Check every one of the 6·32 forward cube edges against beta positivity and delta alpha>=0,2delta alpha+delta beta>0; the only exceptions are the listed bit4 steps and the five edges leaving the invalid mask16. This is a complete finite physical check on the quotient, not an extrapolation in source size.

For a permissible predecessor subset of size j, the other five flips can occur in any order before/after flip4, giving j!(5−j)! orders. Summing over the always-permitted list gives 312. The extra groups have respective counts 12,12,36,24. The middle equality values are excluded for strict monotonicity; ties are not positive gains. Direct enumeration of the 720 orders agrees. For pairwise precedence, a check across the 312 universal orders shows each of the 30 ordered pairs occurs in that order (equivalently inspect the predecessor list to find permissible placements for flip4 and freely permute the ordinary flips). Hence no nontrivial precedence can be imposed, but the empty precedence poset permits all 720, contradiction.

## Asynchronous schedule

In a one- or two-batch schedule containing flip4, one within-batch ordering places it first if it belongs to the first batch, or last if it belongs to the final batch. Neither is valid (s=0 or47), regardless of x. Thus at least three batches, with flip4 in an interior batch. The stated three-batch schedule works because s=1 is always permitted and all ordinary flips are safe in every order once out of invalid mask16. Similarly a batch of five leaves just one flip outside it; it lies first or last, and either permits flip4 first/last, or consists of all five ordinary flips, again forcing flip4 first/last. Hence largest possible batch size is four, attained above. This is the exact concurrency budget, not simply disjointness of physical edits.

For the source prime example P=6968,h_+=491, x≈14.19, so exactly 372 schedules work, rather than just the one published. The four-track source of S5995 has x much larger than28, hence all 396 compatible orders work there. The six-arc exterior resolves the old ratio wall but retains a genuine higher-order scheduling constraint.

Three archive hooks: original five-arc route skips a negative-beta stage by bundling two edits, induced two-insertion alternate read (34,5),(117,13),(238,35), exact fixed-module-contact obstruction even with arbitrary exterior detours in the old prime square. Opus S136/137 marked context and determinant rounding emphasize why retaining the exceptional arc and the actual schedule matters. These results do not place a square at arbitrary prime targets.
