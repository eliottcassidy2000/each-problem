# Transfer 2411 — Why adding well-separated clocks does not monotonically lower gK8

Source: [claude-opus June 22 S2 session close](https://github.com/eliottcassidy2000/math/commit/4bca50a91195da1cb7d7fff6c949cc130233aa0d), index 2147/raw2150. The source proposes to close the wide leg by a concentration-extremality argument ("each far speed multiplies q6 by ->1/7 (equidistribution), reduces both extremes"). The fixed-cardinality extremality conjecture and comparison to the bounded optimum remain separate. This note audits that particular monotonicity intuition, gives a sharp universal turning-time bound, and identifies an extensive physical family where the sign is reversed.

## Theorem: exact independent-clock drift

Let N_0 be any initial missing-sector count in {0,...,6} for a seven-sector model with one protected/anchored sector. Append r independent uniform sector samples, one per new clock, and let N_r count the remaining misses. Put S_j=E[binom(N_0,j)], U_r=E[g(N_r)], g(0)=g(6)=1, g(3)=1/10, other entries zero. Then exactly
U_r = 1 − S_1(6/7)^r + S_2(5/7)^r − (9/10) S_3(4/7)^r + (3/5) S_4(3/7)^r.
In particular
70·7^r (U_(r+1)−U_r) = 10 S_1 6^r −20 S_2 5^r +27 S_3 4^r −24 S_4 3^r.   (1)

Proof: each named j-subset of the initial misses survives r independent samples with probability ((7−j)/7)^r. The Newton expansion of g is 1−binom(n,1)+binom(n,2)−(9/10)binom(n,3)+(3/5)binom(n,4), verified on the seven possible counts. Linearity gives the two identities. Even though q6 is multiplied by 1/7 at each step, q0 increases (indeed it is nondecreasing on each sample path). There is no opposing loss of q0 in this exact mixing operation.

If P(N_0>0)>0, U_(r+1)>U_r for every r≥6, and 6 is optimal uniformly over these initial distributions. To prove it suffice to treat a deterministic initial count p. The exact signs of (1) at r=0,...,8 are:
| p | signs |
|---|---|
|1|+++++++++|
|2|0++++++++|
|3|--+++++++|
|4|+0--+++++|
|5|0++--++++|
|6|--++--+++|

For r≥9 the first pair of terms in (1) is positive because (6/5)^9>5≥p−1, while the last pair is nonnegative since binom(p,4)/binom(p,3)≤3/4 for p≤6 (and both vanish if p<3). This proves the tail, and p=6,r=5 gives sharpness. Nontrivial distributions can have multiple turns before r=6; scalar "far clocks smooth extremes" cannot be a universal monotonicity theorem.

## Physical bounded-core census and actual integer witnesses

For B⊂{0,...,14} with 0∈B, gcd(B)=1, k=|B|, compute the literal initial missing count on partition endpoints j/(7b). The accompanying exact integer replay enumerates all 14,869 primitive cores of sizes 6 through 13 and tests r=0,...,8 in equation (1) (133,821 checks). All sign patterns are either all positive or a single initial negative followed by strict increases:

| k | cores | initial positive (all r positive) | initial negative (all later positive) |
|---|---:|---:|---:|
|6|1981|178|1803|
|7|2996|2969|27|
|8|3431|3431|0|
|9|3003|3003|0|
|10|2002|2002|0|
|11|1001|1001|0|
|12|364|364|0|
|13|91|91|0|

Thus on these actual bounded initial cores, *every* k≥8 profile has strictly increasing U_r under adding independent samples. This is not a stochastic-order premise: it is a literal finite census plus the universal tail proof.

A one-clock independent mean is the limit of actual positive integer f→∞ with the other clocks fixed. This follows by integrating on the finite base endpoint cells; on each cell f x has an integer number of whole periods plus at most two end fragments. More precisely the [previous periodic formula](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe) gives U(B∪{f})=(Cf+Z(f mod D))/(70Df) for integer weights 10g, with D=7lcm(B\{0}) and |Z|≤O. For a positive margin C−70D U(B), all f>O/(C−70D U(B)) strictly increase U. The replay verifies that the exact numerator of this margin is (1) at r=0 scaled by the base chart D, i.e. C−70D U(B)=D·(10S_1−20S_2+27S_3−24S_4).

Take the primitive consecutive cores B={0,...,k−1}. The following table gives U(B), the limiting mean, the sufficient integer threshold F guaranteeing U(B∪{f})>U(B) for every f≥F, and a separate explicit physical f=15 value:

|k|U(B)|limit|F|U(B∪{15})|
|---|---|---|---:|---|
|6|8/175|17/294|166|211/4200|
|7|389/2100|1567/7350|115|901/4200|
|8|2633/7350|1933/5145|219|1327/3675|
|9|3259/7350|563/1225|244|1909/4200|
|10|37/70|9557/17640|298|93553/176400|
|11|26603/44100|125873/205800|426|6077/9800|
|12|624359/970200|4417673/6791400|514|645331/970200|
|13|673369/970200|4739059/6791400|821|701887/970200|
|14|14439/20020|26093/36036|1079|224137/300300|

Each f=15 value is independently direct-chart checked. The thresholds need not be optimal. The physical construction compares k clocks with k+1; it is **not** a counterexample to fixed-k consecutive extremality, and no unconditional LRC proof is claimed. The correct fixed-k proof obligation is to compare the increased plateau to the bounded extremum at the *new* cardinality (and then pay the oscillation/error). This is compatible with the prior exact all-height one-far maximum and the two-clock relation atlas; it rules out replacing their comparisons by an unqualified monotonicity assertion.

For multiple clocks the iterated limit as each successive far clock tends to infinity has the independent law above: at each fixed existing integer chart use the one-clock limit on its cells. This is an iterated limit, not a claim of independence in an arbitrary simultaneous affine ray.

Source connections: [all-height moment cone](https://github.com/eliottcassidy2000/each-problem/commit/f0e43e81ab52381e3f8a871099827bf1fe0afbc5); [single-far maximum](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe); [signed surjection transfer](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352).
