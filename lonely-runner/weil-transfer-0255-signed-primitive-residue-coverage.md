# Transfer 255/5415: signed endpoint residue coverage

Pinned index 4900 Opus July24 S171 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-1554-from-opus-2026-07-24-s171-endpoint-primitive-sharpening.md). The archive seeks the actual signed endpoint primitive rather than paying one oscillation per component. For fixed rational interval endpoints, the entire scaled correction is a finite residue function, with exact cancellation in its period average but not pointwise.

Let p=2h, D_W={t:||Wt||≤h}, and H be the periodic primitive of 1_{||x||≤h}−p normalized by H(0)=0. It is odd and piecewise linear. For a finite union G of intervals (l_i,r_i),
    W(μ(G∩D_W)−p μ(G))=F(W):=Σ_i[H(Wr_i)−H(Wl_i)].
When every endpoint denominator divides M, F(W) is periodic mod M for integer W. Because H is odd, F(M−W)=−F(W), and Σ_{W=0..M−1}F(W)=0 exactly. This is signed residue cancellation, not an unconditional statement F(W)=0.

More strongly, **each residue class mod M has at most one positive covering W** when μ(G)>0: zero remaining safe measure is equivalent to W=F(W)/[(1−p)μ(G)], a single value of the residue function. It must also be an integer congruent to its own residue. Thus exact residue evaluation gives a complete finite set of possible single-stranger covers.

## Exact replay at h=1/14

Take the core [1,13] minus j, use reflection to retain G in [0,1/2], and compute rational endpoints by subtracting all centered danger bands. Let M be the lcm of endpoint denominators and14, L=M μ(G) integer. For endpoint x=a/M put r=Wa modM. Then 7M H(Wx) equals
    6r                   if r≤M/14,
    M/2−r                if M/14≤r≤13M/14,
    6(r−M)               otherwise.
Sum with sign + at right endpoints, − at left, to get the integer F_int(W). A covering W is exactly F_int(W)=6WL. The sum over a period is zero in every replay.

All-residue evaluation produced:
```
j   period   comp   measure numerator   max F_int   signed cap   single-band cap   covering W
1  28  1  1  13  2  4  1
2  728  1  11  604  9  9  2
3  1092  2  22  1324  10  12  3
4  16016  2  194  25680  22  19  4
5  40040  4  721  90755  20  20  5
6  24024  2  98  40236  68  52  6
7  720720  3  30233  1771644  9  9  7
8  42042  2  950  67267  11  10  8
9  112112  3  3273  263702  13  13  9
10  126126  2  1520  202852  22  22  10
11  152880  5  4733  569697  20  16  11
12  70070  2  426  110488  43  35  12,24
13  388080  6  6617  1484616  37  24  13
```
The zero-cover W list includes missing j itself, which restores the AP. The sole stranger>13 is 24 when j=12, recovering GW. The signed bound can be sharper or weaker than the single-longest-band cap; neither uniformly dominates. The explicit per-residue equation is more informative than either scalar bound. For example at j=12 only 2 of M=70070 residues have zero signed correction, yet the covering speeds are 12 and24, not those zero-correction residues. This illustrates why “exact independence” and “exact covering” must not be conflated.

The calculation uses only integer comparisons; W and endpoint numerators are below M, M≤720720, so products fit exactly in JavaScript's 53-bit integers. Reproduce using the rational interval subtraction in [transfer 248](https://github.com/eliottcassidy2000/each-problem/commit/d86a7c03387117c3b8e710f3041435ae75ba7c6f), converting scaled-time endpoints back by dividing by14, then looping W=0,...,M−1 through the formula above. For each positive F_int divisible by6L, set W'=F_int/(6L) and accept iff W' modM=W.

## CRT gluing

Endpoint terms can be grouped by denominators. If groups have respective denominator lcms M_j whose pairwise gcds divide a common C, condition on W modC (use C dividing all M_j, enlarging M_j to lcm(M_j,C) if needed without changing their functions). The compatible residual classes within different groups combine by CRT independently, so the exact maximum of F in that common residue equals the sum of group maxima in that residue. This supplies a correct max-sum compression in genuinely separated denominator banks; common prime powers or differing owner slopes cannot be discarded. It is not a proof that such separation always happens for the near-tight cores.

No unrestricted LRC or general T(C')≤14 claim. The signed primitive gives exact classification for rational fixed cores, but a naive full lcm period can be too large after adjoining multiple strangers.
