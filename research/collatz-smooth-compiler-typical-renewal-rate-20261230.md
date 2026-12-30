# Typical optimal contiguous smooth compiler: rate within 0.000046 of 1/3

2026-12-30. The smooth block language uses full length L>=2, including free final bit. Permit singleton columns (always smooth). Basic blocks are 1^a0X, a>=0, X arbitrary. The exact minus-basin census (8ad94b5ea31f488b1b125e36c143a3209070a086) shows that through L=270 the only nonbasic words are
p 1^j 0 X, p=10011001001000000, j=L-19>=0.
Here p is the 17-letter first-hit word of minus seed 547.

Let B_n be the minimum group count for a binary word of length n using only basics and singletons. Greedy takes the longest basic prefix through the first zero and one following letter; if no such prefix exists, use singletons. This is optimal: replace the initial groups of any partition through the greedy endpoint with the greedy group; an intersected further group has a suffix still in the allowed language (basic or singleton). The greedy group is the only basic prefix at the current start; thus the replacement never raises cost. Repeat on remaining suffix.

For an infinite fair iid sequence, greedy full groups have independent length Geom(1/2)+1, mean 3. A terminal unfinished run contributes o(n) almost surely (exponential tails). By the strong law B_n/n -> 1/3.

Let M_n minimize using *all* smooth words and singletons. Expand every nonbasic block of any optimal partition into basic blocks and singletons. For length 19..270 the special word splits into exactly 7 basic groups: 100 | 1100 | 100 | 100 | 00 | 00 | 1^j0X (the first six groups concatenate to p, of length 17). Thus replacing it spends 6 extra groups. For L>=271, use at most L singletons. The peer's all-length count a_L<=2L holds by injection of q-O into positive odd integers bounded by L (the last bit is free).

For each starting site define nonnegative random charge Z=6 times the number of matching nonbasic words of lengths 19..270 plus the sum over L>=271 of (L-1) times the indicator of any matching smooth word. Then
B_n <= M_n + sum_{i=1}^n Z_i
even if a word occurrence extends beyond the observed n, because we only overcount. The stationary charge is integrable:
E Z <= 6 sum_{L=19}^{270} 2^(1-L) + sum_{L>=271}2L(L-1)2^-L
< 6*2^-17 + 2^-250.
The last inequality follows from the geometric sums of 1,j,j²; tail = 2^(2-271)*(271²+271+2) < 2^-250 (the expression is an upper bound).
The ergodic theorem gives almost surely liminf M_n/n >= 1/3 - 6*2^-17 - 2^-250 > 0.33328755. The basic construction gives limsup <=1/3. Uniform residue seeds modulo 2^n have precisely fair length-n parity words, so the corresponding in-probability lower bound also holds for ordinary finite cylinders. This is much stronger than the previous 9/40 entropy bound. It does not establish the exact optimal rate or a deterministic restriction on positive integer trajectories, and does not address noncontiguous regrouping.

The archive's two long cores are not ignored: their entire infinite tail is charged by occurrence density, not by simply replacing all long blocks with an arbitrary cutoff.

## Strict improvement and existence of limiting rate
Group the original infinite greedy renewal sequence in chunks of seven full basic groups. The chunks are iid and have mean length 21. With probability 2^-18 the complete chunk is exactly p0X (either free last letter), because the displayed segmentation is greedy and prescribes the first 18 fair bits. In that event replace its seven groups by one; otherwise keep them. By the renewal strong law, limsup M_n/n <= 1/3 - 6/(21*2^18) < 0.33333225. Partial terminal chunks cost o(n) almost surely. Also M_{m+n} <= M_m + M_n after shifting by m, so the subadditive ergodic theorem gives an a.s. constant optimal limiting rate. Hence 0.33328755 < rate < 0.33333225. This is purely a statistic of the fair parity-cylinder law.