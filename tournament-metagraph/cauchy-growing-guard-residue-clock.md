# Growing guarded SCC clock and the balanced-cut crossover (Cauchy transfer 1564)

Source: [Kind-Pasteur May30 S3](https://github.com/eliottcassidy2000/math/commit/6a85864a93ed70e41ce9d81d2297289bdba9005a), HYP-1780 residue-rank stratification. The structural residue here is the literal private crossing-chord count of a second missing-cut gate after the first is known. It replaces a crude bound on the total shared rank. Extends [fixed-guard transfer 1563](https://github.com/eliottcassidy2000/each-problem/commit/fceec02eebaf34f79fa75133db5cf09c9fe00e4c), with no additional independence assumption.

## Theorem

Take any sequence k=k(n)→∞, 1≤k≤floor(n/2), in the stationary fair fixed-spine tournament, with each nonspine chord flipping at rate one. Let T_k be the first nonstrong time at which all cuts outside J={k,…,n−k} are good. Write

    b_i=i(n−i)−1,  r_i=b_i 2^−b_i,
    R=Σ_{i∈J} r_i.

Then R T_k converges in distribution to Exp(1), with R E T_k→1. For discrete uniform chord flips, R/M is the scaling factor, M=binom(n−1,2). This includes guards growing arbitrarily slowly, not just logarithmic or linear guards.

In the balanced window d=n−2k, the rate is exactly

    R = r_k Σ_{s=0}^d (1+s(d−s)/b_k) 2^(−s(d−s)).

If d is fixed, the sum tends to F_d=Σ_{s=0}^d 2^(−s(d−s)). In particular F_0=1, F_1=2, F_2=5/2, F_3=5/2, F_4=37/16. If d→∞ the sum tends to 2. Thus a single balanced cut, two endpoint cuts, and a finite middle band have different effective rates even though the entrance law remains exponential. The balanced correction is an actual finite cut count rather than counting the same gate twice.

## 1. The private residue

A_i is the set of nonspine chords crossing cut i. For distinct i,j, let c=|A_i∩A_j|=min(i,j)(n−max(i,j)), and u=|A_j\A_i|=b_j−c. For distinct i,j∈J,

    u ≥ k|i−j|−1.

Indeed for i<j it equals (j−i)(n−j)−1, and for j<i it equals (i−j)j−1. For j outside J, i inside, u≥k−2: e.g. for j<k the product j(i−j) is minimized at an endpoint of [1,i−1] where it is i−1≥k−1. These are the deterministic residue inequalities.

## 2. All central entrance pairs

Use stationary observation blocks of length L=n⁴. Let N count entries into all-down subcubes of all cuts in J, counted separately when one flip enters several. Then E N=LR. To estimate the second factorial moment, condition on an entrance into cut i. At that instant all its crossing bits are down; the remaining bits are independent fair bits. Let p(t)=(1−exp(−2t))/2.

For another cut j with shared size c, private size u, its future entrance intensity is exactly

    2^−u [u(1−p(t))^c + c p(t)(1−p(t))^(c−1)].

This is just the probability exactly one bit is up, with private and shared locations considered separately. For t∈[0,1], dp/dt≥exp(−2); integrating gives upper bound exp(2)2^−u (u+1)/(c+1) (c≥1). For t∈[1,L] the integral is at most O(L b_j 2^−u θ^(c−1)) with θ=(1+exp(−2))/2<1. Since u+c=b_j≥n−2, it is exponentially small uniformly in j, even after multiplying by polynomial n factors. For the same cut (u=0,c=b_i), the same argument gives O(1/b_i)+o(1).

For distinct central j, the sum of the short-time bounds is O(k 2^−k), uniformly in i. In fact (u+1)2^−u decreases for u≥1 and u≥k|j−i|−1, so sum the resulting two geometric series, dropping their denominators. It tends to zero for EVERY k→∞. Long-time contributions summed over j remain exponentially small. This exact time-dependent bound, rather than the rough relative-density bound 2^c, removes the artificial logarithmic lower bound on k.

Simultaneous entrances at i,j have rate c 2^(−(b_i+u))≤r_i 2^−u, using the one jumping chord and all other bits in the union down. Summing ordered pairs over i,j∈J contributes O(LR 2^−k). Using the preceding intensity estimates for strictly ordered pairs gives E[N(N−1)]=o(LR). Here LR→0 since b_i≥n−2. Thus the chance of seeing a central missing cut in a stationary block is LR(1+o(1)), including initially missing cuts (total mass ≤R/min b_i=o(LR)).

## 3. Outside guards cannot spoil this rate

A central missing cut i paired with an outside missing cut j requires every bit in A_i∪A_j down. The entrance rate of their joint subcube is (b_i+u)2^(−b_i−u)≤r_i(1+u)2^−u. For each central i there are at most 2(k−1) outside cuts, and u≥k−2. Hence summed over central i and outside j the total rate is ≤O(k²2^−k)R=o(R). The initial mass obeys the same bound divided at least by min b_i. A mass-plus-entrance union bound over the observation block proves that a central hit spoiled by any outside guard costs o(LR). So the literal target probability remains LR(1+o(1)).

## 4. First arrival, including the mean

Between observation blocks insert gaps of length n². After the gap the full independent-bit process has worst-start total variation distance ≤M exp(−2n²)/2 from stationarity. This is o(LR): R≥r_k and b_k≤n²/4. Thus conditional hit probabilities of successive observation blocks, given their full earlier nonhit history, are uniformly LR(1+o(1)). The product survival bound over floor(t/(R(L+n²))) blocks tends to exp(−t). By stationarity the total skipped-gap hit probability tends to zero, using expected number of central entrances R times total gap length and initial mass bound R/min b_i at each gap. The same bound handles the last partial block. The uniform lower conditional hit probability yields a geometric upper bound on the rescaled tail, so uniform integrability gives R E T_k→1. Independent exponential waiting times between uniform chord flips give the discrete result as in transfer 1563.

Finally identity b_{k+s}−b_k=s(d−s) proves the exact rate formula. For d→∞ both endpoints contribute 1; all interior terms sum to zero in the limit because for 1≤s≤d/2, s(d−s)≥sd/2, and (1+x/b_k)2^−x≤(1+x)2^−x. This gives a convergent geometric bound tending to zero.

## Replay and connections

Checked both private residue inequalities in every n=4,…,100, all k≥2 and named cuts. Direct formula for F_d uses dyadic rationals. The proof is uniform and asymptotic, not inferred from that finite census.

Three archive lenses: [S3 residue-rank feedback](https://github.com/eliottcassidy2000/math/blob/6a85864a93ed70e41ce9d81d2297289bdba9005a/07-reflections/residue-feedback-loop.md), [THM-354 strong-component residue](https://github.com/eliottcassidy2000/math/commit/72ad863722ff2c94ff0c652e35f1e3930d77b083), [half-line counting without double charges](https://github.com/eliottcassidy2000/math/commit/f24c5853162bd145f8d47f53eae742aabca6b3bb). The [peer's exact transition and high-degree clock](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4) furnished the gate intersection sizes. Our extra invariant is the asymmetric private residue u, which is what makes the entrance proof uniform even with strongly overlapping gates. A deterministic Collatz transfer would need an actual analogue of the conditional private-bit distribution, not merely an exponentially small aggregate density.
