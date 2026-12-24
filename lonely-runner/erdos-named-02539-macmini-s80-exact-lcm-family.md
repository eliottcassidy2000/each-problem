# S80 transfer: exact value and witness-count law for the unbounded LCM family

[Source S80 / HYP-3250](https://github.com/eliottcassidy2000/math/commit/a819623feabc44a7715a8986148c835e4a14fa70) sampled the family {1,...,11,13,lcm(2,...,X)} and observed M→1/12, rather than the tight value 1/14. We can close this asymptotic precisely for every last speed, not just LCMs, and count the actual maximizers.

Let B={1,...,11,13} and W≥12 with W∉B. Write M(W)=max_t min_{s∈B∪{W}}||st||.

**Theorem**
- If 12∤W, M(W)=1/12, exactly four witnesses at t=k/12 for k=1,5,7,11.
- W=12 or 24: M(W)=1/14, exactly six primitive grid witnesses k/14.
- If 12|W and W≥36: M(W)=W/[12(W+5)], exactly two witnesses t=5/12−1/[12(W+5)] and its reflection.
In particular for the LCM ladder W=lcm(2,...,X), X≥5, the value is exactly 1/12−5/[12(W+5)]. Its smallest value is at X=5, W=60, M=1/13; all these rows are strictly above 1/14 by at least 1/182. The witness denominator grows even though the margin is uniform. At W=420 the exact value is 7/85; the archive's floating result .082350 was a close estimate.

## Proof
The literal center gap calculation in [S78](https://github.com/eliottcassidy2000/each-problem/commit/25bb9b50e7061de01da08acc959bd43d9d48c11d) gives the complete 54-gap peak histogram of B:
height 1/j for j=12,14,15,16,17,18,19,20,21,22,23,24 respectively occurs
4,6,6,6,8,4,6,4,4,2,2,2 times.
There are no other peak heights. Here is short exact reproducible pseudocode, using rational arithmetic:
```
C=sorted(set(k/s for s in B for k in range(s)) | {1})
for x,y in zip(C,C[1:]):
    peak=min((s*ceil(v*y)-v*floor(s*x))/(s+v)
             for s in B for v in B)
    histogram[peak]+=1
```
The four highest peaks are exactly the units at k/12, which also follows from the AP 1..11 extremal and 13≡1 mod12. Every other gap is bounded by 1/14. On the four named highest gaps, the base function is bounded above by a tent at height H=1/12 with left, right slopes respectively (13,11), (5,7), (7,5), (11,13). This follows from the binding speeds at the peak: at k=1 use speeds 13 and 11, at k=5 use 5 and 7, then reflect. The positive signed distance to the last center of the left speed and to the next center of the right speed are upper bounds for ||st||, even when near a different center. Hence in each whole gap, F_B(t)≤H−b|t−k/12| on its corresponding side.

If 12∤W then ||W k/12||≥1/12 at each unit, so all four maxima remain and no new one can appear. If 12|W, the extra constraint satisfies ||Wt||≤W|t−k/12|; maximizing the minimum of the two linear bounds gives HW/(W+b). The largest of the eight side bounds is HW/(W+5), attained only by left side of k=5 and reflected side of k=7. For W≥36 this exceeds 1/14; no smaller base peak can interfere.

At t=5/12−1/[12(W+5)], the new speed and speed 5 achieve HW/(W+5). Speed 7 increases from H (remains on its linear branch). Every other base speed has distance ≥2H at 5/12, and its distance falls by at most 13/[12(W+5)], which is less than H at W≥36. Thus the bound is genuinely attained, with exactly the two listed maximizers. For W=12 and 24 the tent bounds are strictly below 1/14. The six second-highest base peaks at k/14 remain feasible because W mod14 is nonzero and k is a unit. They are the only witnesses. This yields a complete single-coordinate family, including AP/GW equality and the entire unbounded complementary branch. It is not a claim that replacing other coordinates cannot yield new tight sets.

## Replay
For W=12,...,350 excluding 13, compute every consecutive-center gap of B∪{W} and its exact peak via the displayed integer numerator/denominator formula. Compare the maximum and its multiplicity to the three-case theorem. All 338 boards agree. The large-W proof uses only the 54-gap base table, not a grid whose length grows with W.

## Connections
- [Endpoint heights](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111): the decisive binding register is the smaller slope 5, not the denominator of the original AP witness.
- [Binding-pair switches](https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5): the integer threshold W=36 is a change of winning contact, from six second-level peaks to two clipped primary peaks.
- [Kernel-gated finite window](https://github.com/eliottcassidy2000/math/commit/98b851faba943a4fde3970986c7a14fa4ceaf3d2): a 54-gap prior table certifies an unbounded family with no growing-grid enumeration.
- [Peer Berggren height certificate](https://github.com/eliottcassidy2000/each-problem/commit/c010d5d8d8b6b222d99fa57d06e6105b856e7680) similarly separates an unbounded arithmetic parameter from the budget of its exact certificate.
The general uniform margin and exhaustive primitive tight locus are not established. Finite random samples cannot establish either.
