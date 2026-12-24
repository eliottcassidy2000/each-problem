# Uniform unlabelled Hamilton mean is slightly BELOW the labelled mean

Source [S271 exact labelled/class ensemble mixture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/ensemble/PROOF.md) controls the relative error only by O(n³2^-n), from the worst possible path count. Condition on an actual Hamilton path to exploit Burnside locally. The resulting leading asymptotic is
```
E_uniform classes H / (n!/2^(n-1))
 = 1 - 2(n-3)(n-4)·2^(-2n+4) + O(n^5·2^(-5n/2)).
```
In particular the class mean is strictly smaller for sufficiently large n. This is not a concentration statement or a claimed exact integer mean.

Let L be uniform labelled tournament law, G=|Aut(T)|. Orbit-stabilizer gives E_U H=E_L(HG)/E_L G. Write delta=E_L(G-1) and delta_H=E_L(H(G-1))/E_L H. Then the mean ratio is (1+delta_H)/(1+delta). Expand G into indicators of preserving each vertex permutation pi. By exchangeability and summing over all directed Hamilton words, the H-weighted probability of preserving pi equals the average over a uniform vertex word P of Pr(pi preserves T | all arcs of P present). This is conditioning on exactly n-1 specified arcs, not conditioning on the event H>0 (always true).

For a permutation with odd cycles and moved support s, affected unordered pairs number s(2n-s-1)/2, each in an orbit of length >=3. Hence its pair-orbit loss d_pi>=s(2n-s-1)/3. Unconditioned preservation probability is 2^-d_pi. Conditional on a path, either required directions conflict in some orbit (probability0), or each independent required pair-orbit eliminates one free orientation. Its relative multiplier is 2^(#path arcs - #path pair orbits). Only path arcs incident to moved vertices can share an orbit, at most2s such arcs, so multiplier<=2^(2s). Even cycles cannot preserve a tournament and contribute zero in both laws.

**Leading three-cycle sector, exactly.** Fix pi=(abc). Its loss is 2n-4. In a uniform vertex word the three moved positions i<j<k form a uniform 3-subset. If j-i=2 or k-j=2, the intervening fixed vertex has one incoming and one outgoing required arc to the same moved orbit, so the requirements conflict. Otherwise every forced arc is in a distinct pair orbit, except when the three positions are consecutive: their two internal arcs share one cyclic pair orbit and are consistent, giving factor2. All other nonconflicting configurations have factor1 (including a single adjacent moved pair). Thus average multiplier is
```
1 + [(n-2) - {2 binom(n-2,2)-(n-4)}]/binom(n,3)
 = 1 - (n-3)(n-4)/binom(n,3)   (n>=4).
```
The braces count triples with either gap2 by inclusion-exclusion; intersection has n-4 placements. For n=3 all three positions are consecutive, so multiplier 2; the gap-count formula is for n>=4 only. There are 2 binom(n,3) permutations of this type. Hence their contribution to delta_H-delta is exactly -2(n-3)(n-4)2^(-2n+4).

**Remainder bound.** Nonidentity odd-cycle permutations outside this type have s>=5. There are <=n^s with each s. For 5<=s<=n/2,
`sum n^s 2^(2s-s(2n-s-1)/3) = O(n^5 2^(-5n/2))`,
since (2n-s-1)/3>=n/2-1/3 and geometric ratio n·2^(7/3-n/2) tends to zero. For s>n/2, bound the sum by n^(n+1)2^(2n-n(n-1)/6), smaller than any fixed exponential. The same upper bound covers the unweighted tail without 2^(2s). Hence difference has the claimed remainder. Also delta=O(n³2^-2n) by the three-cycle term and this tail, so replacing denominator 1+delta by 1 changes only a much smaller term. This proves the expansion.

Note the literal n=3 exception: only consecutive positions occur, and the H-weighted 3-cycle probability is twice the unweighted probability. At n=4, the two bad position triples cancel the two doubled ones. At n=5, exactly five bad position triples and three doubled ones out of ten give average multiplier 4/5. The asymptotic formula is derived starting n>=4.

Roots: S271 identity-tilted Gaussian correction gas, S270 labelled ordered-cover mass, and S265 named path edges before electrical averaging. A forced path interacts only locally with the moved automorphism support. This is a sharper actual prediction of the ordinary-class mean, not an approximation by independent automorphism events; the adjacent-gap-2 conflict controls the leading sign.

Independent exact replay: enumerate every orientation of the unordered-pair orbits of one fixed 3-cycle and count Hamilton paths by subset DP. At n=3,4,5,6,7 respectively the fixed-board counts are 2,4,16,128,2048; total H masses 6,12,96,2016,105984. Conditional-to-unconditional H ratios 2,1,4/5,7/10,23/35 match the derived leading-sector formula (independent of higher automorphism support).
