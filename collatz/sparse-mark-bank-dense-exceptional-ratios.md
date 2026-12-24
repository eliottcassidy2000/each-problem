# A sparse Collatz mark bank with dense programmable exceptional ratios

2026-12-24. The [Plasma sparse-index theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/geometric_progressions.tex#L1378-L1455) chooses one density-zero index bank for which every fixed q>1 has convergence for almost every multiplier t. Its null set is permitted to depend on q. The following construction makes this quantifier distinction explicit for one bank.

Fix a binary Collatz mark f of natural mean p in (0,1), for example the public visit-to-five mark. One can choose the same bank k_i (still exceeding any prescribed lower bounds) with both properties:
1. For each fixed q>1 and almost every t>0 the sampled mark averages converge to their natural means, simultaneously for all marks as in the source theorem.
2. For every t>0, every open interval J of ratios in (1,infinity), and every binary tape (b_i), some q in J has f(floor(t q^(k_i)))=b_i for all sufficiently large i. For the fixed mark f, the q having liminf zero and limsup one of the sampled averages form a residual set for each t. Consequently for almost every t this residual set has Lebesgue measure zero, by Fubini and property 1.

## Compose the stage bounds

The source chooses k_i above any finite lower threshold enforcing its finitely many uniform decorrelation inequalities on q in [1+1/i,i]. We impose one more finite lower bound at each stage. Start with any positive width epsilon_1. For all t in [1/i,i] and every closed parent ratio interval of length epsilon_(i-1) in [1+1/i,i], demand that its middle third [u,v] has
```
t u^(k_i) >= R,   (v/u)^(k_i) >= 3.
```
Here R is fixed sufficiently large that for every A>=R the interval (A+1,2A-1) contains an integer with each mark s in {0,1}. Existence of R follows from natural density p in (0,1), since the counts in [A,2A] are p A+o(A) and (1-p) A+o(A). The stage bounds are uniform because u>=1+1/i, t>=1/i, and v/u>=1+epsilon_(i-1)/(3i).

For either target bit s, take a marked y in (A+1,2A-1), A=t u^(k_i). Its entire unit interval [y,y+1) lies in the image of the middle third. On the ratio domain the derivative of q->t q^(k_i) is at most k_i i^(k_i), so the inverse unit plateau has width at least 1/(k_i i^(k_i)). Put epsilon_i=min(epsilon_(i-1)/4,2^(-i),1/(4 k_i i^(k_i))). Place a closed child of width epsilon_i inside that plateau. The choice is possible for every parent, either bit, and every t in the stage compact set. The extra lower bound on k_i does not disturb the source's decorrelation guarantee or density zero.

For fixed t and open J choose a bounded open subinterval with closure in (1,infinity). All sufficiently large stage compact sets contain t and this subinterval, and a parent of width epsilon_(i-1) fits inside. Follow the nested closed children using the prescribed tail of the tape. Their unique common ratio gives property 2. To get a residual extreme set, for each tolerance and each lower deadline take the union of interiors of finite ratio plateaus on which one sufficiently late sampled average is within the tolerance of the requested extreme. These unions are open; they are dense because within any J a finite all-zero or all-one tail block can be made to dominate the arbitrarily assigned initial segment. Intersect for both extremes over countably many tolerances and deadlines. The failure-of-convergence set is Borel in (t,q) since every sampled value is Borel, so Fubini applies on increasing compact rectangles.

This is for the specially constructed sparse bank, not every sparse subsequence, and it does not apply an almost-everywhere assertion to a predetermined integer multiplier or a specified ratio chosen after t.
