# Five detuned tails: p>=19 always survives; the p=17 exceptions are exactly a mod-18 partition

Extends the [four-tail exception classification](https://github.com/eliottcassidy2000/each-problem/commit/fa1362d6270531fcfbfd69d61d1b3f9daa836ffc). Use g{1,...,p−1} with five positive detuned tails w, meaning g does not divide w. For each reduce w/g=u/q, and call the tail active if p divides u. The maximum is 1/p exactly when a point in the core bank x/(pg), p not dividing x, survives.

**Claim.** At every prime p>=19 at least 1/30 of the bank survives. At p=17 there is no survivor exactly when all five tails are active, their denominators are 2,3,18,18,18, and the last three values u/p represent all three classes {±1},{±5},{±7} modulo 18. This result makes no assertion for five tails at p=13 or p=11.

## Conditional counts and proof

Inactive events on the full bank cost at most 2/(p−1), and the same is true on the odd half if g is even. For odd q, parity is independent of the residue criteria. For even q, u permutes the odd residues modulo pq not divisible by p, and the two end ranges together contain at most q of those residues, against (p−1)q/2 eligible residues. Active events on the full bank cost (2k+1)/q for k=floor((q−1)/p). For active q in {2,3,4,5,6}, the event is simply x=0 mod q.

**No active q=2.** Collapse duplicate events for q=3,4,5. The probabilities of unions of these named divisibility events, for subfamilies {3,4}, {3,5}, {4,5}, and {3,4,5}, are 1/2, 7/15, 2/5, and 3/5 respectively. Remaining events cost at most 1/6: for q<=p use 1/q and for q>p bound (2k+1)/(pk+1) by 3/(p+1). Whenever active q=3 is present, q=6 is redundant. For p=17, an active q=18 contributes at most 2/18 outside the multiples of 3, because its bad set has only three residues and one is zero. All other remaining events then cost at most 3/19, by q>=7 or, for q>17, by separating k=1 (q>=19) and k>=2 (cost <=5/35). Thus the only marginally dangerous subfamilies {3} and {3,4} have union at most 1/3+4(3/19) and 1/2+3(3/19), both strictly below 1. For p>=19 the same improvement when q=3 is present is obtained with the bound 3/20. All cases for p>=19 have union at most 19/20 (check the eight subsets of {3,4,5} with at most five total events).

**Active q=2 present.** Keep odd x, exactly half the bank. Other active odd q aside from q=3 cost at most 1/5. Duplicate q=3 events are identical and each costs 1/3. For an active even q>=4 let k count positive odd residues strictly below q/p. If k>0, the conditional bad fraction is 4k/q <= 4k/[p(2k−1)+1] <= 4/(p+1); if k=0 it is zero. Inactive events cost at most 2/(p−1). For p>=19 the four remaining events cost at most 1/3+3/5=14/15 on the odd half, which leaves 1/30 overall. For p=17 a full union must have exactly one active q=3 and three other disjoint events each of mass 2/9. Equality in the even-denominator bound requires k=1 and q=18, the only other fraction reaching 2/9. At q=18 the bad pair on odd x is ±(u/p)⁻¹. The q=3 event covers the odd multiples of 3, and the three sign classes of units partition the remainder. This proves necessity and sufficiency.

## Explicit failure and replay

At p=17 take g=18 and tails 153,102,17,85,119. All 288 bank points are covered. The actual maximum is 8/137, attained at 30/137. Evaluate all k/(a+b) in [0,1/2] for all ordered pairs of speeds a,b including repeats; the slopes of the active tents at an interior maximum have opposite signs, so the bank includes every possible maximum. The endpoints give zero here. 61,777 exact rational comparisons by cross multiplication yield the stated maximum.

## Three archive lenses

* [The {3,infinity} tessellation proposal](https://github.com/eliottcassidy2000/math/commit/6a3ef8b57ffbfeeb83187ad6cb46ec866d5957f0) proposes a local-to-global analogy. Here a small tiling is literal and independently checkable: three two-element sign classes partition the six odd units modulo 18.
* [Harmonic pair-correlation controls](https://github.com/eliottcassidy2000/math/commit/45ed1ca5fd8324ebcdd4b3a31d69c9192aad8252) record excesses attached to named harmonic differences. The relevant difference here is exact coincidence versus disjointness of the three unit masks, not a pair-correlation heuristic.
* [The modular backbone versus Farey correction](https://github.com/eliottcassidy2000/math/commit/65ac6bb80826b934e69862f58022a62e00af1d33) distinguishes a modular obstruction from a real-valued optimum. The mod-18 partition settles strict failure of 1/17; the 8/137 value still needs the literal rational breakpoint register.

No unrestricted Lonely Runner conclusion.
