# Fixed-start forward chains escape every fixed finite residue bank

30 December 2026. Extends [the sharp-order forward interval chain](https://github.com/eliottcassidy2000/each-problem/commit/3a3f5060e791039b01b2639cadb7859c026e829c). Let the speeds be n,n+d, with d≥1 and n a multiple of 2d satisfying n≥6d. Set the clearance h=1/3 and fix the start **t₀=1/(2d)**, independent of n. The shortest strict-overlap certificate to the first common safe time uses exactly
```
2 ceil((2n+d)/(3d)) − n/d
```
jumps. The safe endpoint itself is (ceil((2n+d)/(3d))+1/3)/(n+d). Thus the literal chain is long although its run length and endpoint have a compressed formula.

## Proof

Write I_k=((k−h)/n,(k+h)/n), J_k=((k−h)/(n+d),(k+h)/(n+d)). Set k₀=n/(2d), l=ceil((2n+d)/(3d)). At t₀ the n-phase is exactly an integer and the other phase is a half-integer, so the only forbidden interval containing the start is I_(k₀). For k₀≤k<l, the two overlap conditions
```
J_k ∩ I_k ≠∅     iff dk < (2n+d)/3,
I_k ∩ J_(k+1) ≠∅ iff n−dk < (2n+d)/3
```
follow by comparing centers and summing half-widths; the center differences here have the indicated signs. In this range the right endpoints are ordered J_k < I_k < J_(k+1), since d(k+h)<n. No I_k meets J_(k+2) and no J_(k+1) meets I_(k+2): the next center differences have absolute numerators at least 2n−dk and n+d(k+2), both greater than the threshold. Also J_l fails to meet I_l because dl≥(2n+d)/3. All other intervals of the current color are disjoint. Greedy therefore traverses precisely I_(k₀),J_(k₀+1),I_(k₀+1),…,I_(l−1),J_l. Strict containment at each reached endpoint follows from the strict overlaps and increasing right endpoints, and the final endpoint is common safe. The minimum-chain proof in the source makes these 2(l−k₀) intervals necessary. Independent exact replay checked all 1,368 choices d=1,…,36, n/(2d)=3,…,40.

## Consequence for loss of the physical height

Fix any finite list of moduli and take M to be their lcm. Already at gap d=1 choose n positive multiples of 6M. The speeds are coprime, all their named residue data in that bank are identical, h and t₀ are identical, and the chain length is n/3+2. No bound determined only by those residues (or ranks computed from them), runner count, gap, gcd and start can bound the literal forward interval budget. More generally fix d and take n multiples of 6dM, so the same assertion holds with gcd d and fixed t₀. This does not rule out residue observations whose moduli grow with the input, compressed certificates that retain slope or height, or a faster algorithm. In this family there is explicitly a constant-size run-length description even when the underlying covering chain is arbitrarily long.

Three archive lenses: [conflict-graph incidence](https://github.com/eliottcassidy2000/math/commit/f3a02a719c899c5d52ea60c684c5944133a95fee) keeps actual adjacent conflicts; [double-twist strata](https://github.com/eliottcassidy2000/math/commit/0dec96bda7fc8cfbb36b21d076253440f1ef8e96) separate the two alternating phases; [multiplicative coupling](https://github.com/eliottcassidy2000/math/commit/537c0d5bb52718aa1396da5d53024cd05140b767) suggests distinguishing what a family of finite lenses sees from the underlying size.
