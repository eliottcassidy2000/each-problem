# Exact fourth forward-count cumulant at every order

Source [S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3) asks for general fourth cumulant. Let Y=Σ along a uniform permutation of ±1 edge signs, N=n−1, and F=(Y+N)/2. Write c3,c5 for directed cycle counts and d2 for unordered disjoint directed triangle pairs.

Put P_j=Σ_{|U|=j} E ∏_{i∈U}X_i for selected physical edge positions. Then E exp(tY)=cosh(t)^N Σ P_j tanh(t)^j. Odd runs cancel, so only even j survive. Define

P2 = −(n−2)/3 + 8c3/[n(n−1)] for n≥3.

For n≥5, the contiguous four-edge run contributes
P4a = 16(n−4)[C(n,5)−C(n−3,2)c3+2c5]/(n)_5.
For n≥6, the separated two-wedge pattern contributes
P4b = C(n−4,2)[4C(n,3)C(n−3,3)−32 C(n−3,3)c3+128d2]/(n)_6.
Omit absent patterns at smaller n. Then P4=P4a+P4b and

**κ4(F)=[−2(n−1)−16P2+24P4−12P2²]/16.**

Proof: the signed path sum on a 3-card is −2+8·1[cyclic]. On a 5-card it is 16(1−c3(card)+2c5(card)) by the n5 OCF identity. There are n−4 possible contiguous four-runs; summing their five-card signed sums with exact without-replacement denominator (n)_5 gives P4a. There are C(n−4,2) pairs of separated two-runs. Expand the product of the two signed 3-card sums over ordered disjoint pairs of triples, which gives the stated constant, linear c3 and d2 contributions. These are the only even-run patterns of degree four. Finally log cosh t has fourth coefficient −1/12; tanh² t=t²−(2/3)t⁴+..., so expanding log of the second factor yields the displayed cumulant. At n=2 Y is a fair sign and κ4(F)=−1/8; n=1 trivial.

The archived support heuristic “moment r only needs r+1 sites” overlooks disconnected even runs: a degree-d term with r components can involve d+r sites, up to 3d/2. The safe general support bound for moments of order j is 3 floor(j/2), counting non-singleton sites, since surviving edge runs have even lengths. In particular the fourth coefficient has a genuine named six-site d2 term in its exact expansion. This observation alone does not exclude a separate algebraic reduction on realized tournament decks.

Compare [uniform forward CLT](https://github.com/eliottcassidy2000/each-problem/commit/50756701b53765e3d88ff981b0603d25169ef9cc), where the fourth cumulant is lower-order, and [Cauchy's regular sixth-cumulant gap](https://github.com/eliottcassidy2000/each-problem/commit/99c08b1077ee6b029560bee384417267256eaa89) where score conditioning removes the fourth distinction. This is exact generalized cumulant, not a local Edgeworth bound.

Replay: 25 direct permutation cumulants on deterministic boards of orders 3..7, matching the exact formula within 10^−7 (integer moment numerators).
