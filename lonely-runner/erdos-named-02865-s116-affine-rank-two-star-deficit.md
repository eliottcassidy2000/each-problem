# S116: literal triple deficit crosses the eight-wall and a four-speed rank-two plane

Transfer 583/5399, logical index 2865, klein:2026-07-02:S116. Actual source [LRCHunterLedger.lean](https://github.com/eliottcassidy2000/math/blob/cdf7361c7ade9dbc24a55f97c9287f7f07b0c5e2/04-computation/lean/TournamentH7/TournamentH7/LRCHunterLedger.lean) (96 lines) proves the additive path Hunter inequality via union disjointification and its coefficient (48−6c)/49. At c=8 that coefficient is zero even for exact pair floors. We isolate an actual strict surplus beyond pair floors, for a particular rank-two model. No new Lean replay claimed.

## Theorems

On the Haar two-torus write D_i = { (x,s): ||x+r_i s+alpha_i|| < p/2 }, with arbitrary real phases alpha_i and pairwise distinct integer slopes r_i.

1. For **eight** slopes and p=1/7, common safe area is at least **3/49**.
2. For **four** slopes and p=2/5, common safe area is at least **1/25**.

These are uniform floors over every affine mark. Sharpness of these two multiway bounds is not asserted. The four-speed statement concerns the equal-first-coordinate rank-two family, not a general rank-two rational plane with arbitrary linear forms.

## Exact star surplus

For any events D_i and named center c, put K = # active leaves (all indices except c). The star's exact pointwise deficit from the Hunter upper bound for the union is

    (K−1)_+ · 1[c is absent].

If the center is active, every active leaf contributes exactly one canceled pair. If absent, no pair credit is taken, and all K active leaves are disconnected. Therefore

    mu(safe) = 1 − sum mu(D_i) + sum_{i!=c} mu(D_c∩D_i)
               + E[(K−1)_+ · 1[c absent]].

The single and pair marginal masses on the torus are exactly p and p² by Haar pushforward along the surjective integer torus map with nonzero determinant r_i−r_j; no probabilistic independence of three or more marks is assumed.

## Marked middle slope repairs one half of every cross pair

Choose r_a<r_c<r_b, and condition on u=x+r_a s+alpha_a and v=x+r_b s+alpha_b, independently uniform in the danger interval [-p/2,p/2] when both endpoints are active. The middle phase is a fixed translation of

    (1−lambda)u + lambda v + j/q mod 1,

where lambda=(r_c−r_a)/(r_b−r_a) is a reduced rational strictly between 0 and 1 with denominator q>=2, and j is uniform over 0,...,q−1. Indeed the inverse images of the two endpoint phases are the full kernel of the determinant map; the middle character maps that kernel uniformly to these q offsets.

For p=1/7, at most ceil(q/7) of the q equally spaced points fall in the open danger arc. For q>=2 the fraction is <=1/2. Therefore mu(D_a∩D_b∖D_c)>=p²/2=1/98.

For p=2/5, the same counting works for q=2 and all q>=4: ceil(2q/5)<=q/2. Only q=3 needs averaging; merely counting a worst fiber permits 2/3, which would be too weak for the four-speed result. Here lambda=1/3 or 2/3. Given both endpoint damages the continuous variable Z=(1−lambda)u+lambda v has density at most 1/(p max(lambda,1−lambda))=15/4, supported in an interval of length p=2/5. At most two of the three spaced points can be inside the danger arc. The phase intervals permitting two have period 1/3 and length p−1/3=1/15 per period. An interval of length 2/5 can meet these in total length at most 2/15 (one full period plus one residual interval of length 1/15). Thus the probability of two is <=(15/4)(2/15)=1/2. The number of active lifts has mean <=1+1/2, so the conditional fraction is <=1/2 again. This verifies mu(D_a∩D_b∖D_c)>=p²/2=2/25 uniformly in all phases.

## Charge all cross pairs at once

Choose the fourth slope as center among eight, so there are three lower and four higher slopes. Write A,B for the active counts on those sides. For 0<=A<=3,0<=B<=4,

    AB <= 2 (A+B−1)_+.

This follows by checking A=0,1,2,3 or noting AB/(A+B−1) increases in each positive coordinate. Each of the 12 cross pairs supplies measure at least 1/98 while the center is absent. The surplus therefore supplies at least 12/(2·98)=3/49, whereas the ordinary star ledger 1−8/7+7/49=0. This proves (1).

For four slopes choose the second as center (one lower, two higher). AB <= (A+B−1)_+ always. The two cross pairs supply at least 4/25; bare ledger 1−4(2/5)+3(2/5)^2=−3/25. Net floor is 1/25. This proves (2).

## Quantitative transfer to an actual time window

Let physical velocities be v_i=V+D r_i, integers V,D>0, with arbitrary phases. On a time interval I of length L, compare the curve (x,s)=(Vt,Dt) to the strip-averaged safe function A(s)=measure_x(common safe at s). Partition I into complete fast cells of length 1/V with at most two partial endpoint cells. In each full cell, freeze s at its midpoint; each phase moves by <=|r_i|D/(2V). The indicator can differ only within that distance of one of the two danger endpoints in the frozen x-coordinate. Its measure is <= 2D|r_i|/V, as x traverses one full turn; sum this over i. Comparing the frozen safe measure with the mean of A(Dt) on the same cell costs at most the same bound again (Haar translation). The partial cells cost at most 2/V. Hence

    actual safe mass on I >= floor(DL)/D * area_floor
                            − (4D/V) L sum_i |r_i| − 2/V.

The first term uses the full slow periods in I; no assumption that the remaining slow fraction is distributed uniformly. One may shift all slopes by the same integer and change V accordingly to optimize the error. For V>>D and a sufficiently long slow window this proves the genuine eight-packet crossing at h=1/14, or a four-speed h=1/5 gap in the corresponding one-variable near-packet family. On [0,1] with integer D the first term is the full area_floor, and the endpoint cost can be removed when V is integer. The exact source's broad >=7-far problem does not automatically decompose into these rank-two packets with such windows; this does not prove unrestricted LRC or its gap theorem.

## Three fresh source lenses

- [Three binary contractions recover elliptic phase](https://github.com/eliottcassidy2000/math/commit/826ceb000c378f940cd5cabf34020b6a780526eb): two marginals hide a direction that a third named view detects. In the triple fiber here both endpoints are independent, but the middle slope carries a finite kernel and actual lift law.
- [Nonuniform commutator/flag fibers](https://github.com/eliottcassidy2000/math/commit/2323e5d186ab4cfcd62b40aa80ffb1d550ec56d7): a global quotient average does not ensure fixed-fiber uniformity. We explicitly identify q uniform *conditional* kernel lifts, then handle the q=3 exceptional band by density.
- [Feedback norm typical/average/extremal scales](https://github.com/eliottcassidy2000/math/commit/07b3abf608b9caadf87e1e1e9003709d14baf9dc): a mean need not control a physical ray. The finite fast-cell approximation quantifies the difference from the Haar model rather than pretending identical distributions.

Peer bridge: [Cauchy's periodic primitive correction](https://github.com/eliottcassidy2000/each-problem/commit/2713cbe208404a9397684576744ffed23ed4f6ea) rejects automatic wrapping equidistribution. Above we keep the named slow register throughout the fast-cell proof. The three-speed quarter-gap has separate reviewed proofs; the four-speed affine-line rank-two torus estimate is not the general remaining plane-wise problem.
