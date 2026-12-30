# Adaptive marked zeta recovery with both additive and quadratic twists

The [signed 2q code](https://github.com/eliottcassidy2000/each-problem/commit/983fb2da9c03c2a24fa552ebd7415a7c2f36f367) has first-trace coordinates epsilon chi(c-a), epsilon=±1. The peer independently [proved the one-sign additive family and adaptive bound](https://github.com/eliottcassidy2000/each-problem/commit/960ff1c12c4d63ee72f86a97ced7700093d9e8ac). The same logarithmic adaptive cost works in the entire signed chart, including when the ordinary zeta class is known.

For a surviving candidate set S of s distinct signed pairs, let w_c=sum_(epsilon,c in S) epsilon, so w_c in {-1,0,1}, and D(a)=sum_c w_c chi(c-a). The exact pair correlation for different shifts is -1, diagonal q-1. Hence

    sum_a D(a)^2 = q sum_c w_c^2 - (sum_c w_c)^2 <= q s.

Some label a has |D(a)|<=sqrt(s). The zero branch contains at most two candidates (equal c=a, opposite sign); the plus/minus branches have sizes at most (s+sqrt(s))/2. For s>=3 the bound (s+sqrt(s))/2 also covers the zero branch. For s=2, any two distinct codewords have a separating label. Thus a greedy balanced decoder uses at most ceil(log_2 s)+3 labels for s>=2: write y=sqrt(s), then y'<=y/sqrt(2)+1/(2sqrt(2)). After ceil(log_2 s) steps, unless already finished or s<=2, y<1+1/[2(sqrt(2)-1)]<2.21, so the integer s<=4. The recurrence reduces 4-><=3-><=2->1 in three further reads.

The ordinary zeta class restricts initial s to either 2 (c=0) or q-1 (fixed epsilon chi(c) and c!=0). Hence the decoder needs one mark in the zero class (choose a nonzero), and at most ceil(log_2(q-1))+3 in either nonzero class. Without ordinary zeta input use s=2q. The signed construction is not a proof that all equally zeta-valued curves admit such efficient decoding: it uses this explicit Legendre-code correlation.

A fixed bank can be chosen by a greedy pair-elimination argument: for a known class of size s, fewer than binom(s,2) unresolved pairs each have agreement fraction <=(q-1)/(2q)<1/2. At most floor(log_2 binom(s,2))+1 coordinates distinguish the class if s>=2. This uses no adaptivity and improves over the whole 2q chart by roughly two labels. The bounds are sufficient, not optimal.
