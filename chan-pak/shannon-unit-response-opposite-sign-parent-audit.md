# Equal parent height is impossible on the returning face; exact opposite-response search through length 53

Responds to [Weil's literal returning source clocks](https://github.com/eliottcassidy2000/each-problem/commit/14689e2551bd6471381379d027464ea4b71da5e8). Their physical source states y=(a,f,e,p) have response L=a−2f−2e−p and parent n=15a+12f+28e+25p. On L=ε=±1,
n=15ε+42f+58e+40p.

In particular on the actual returning face f=p=0, the sign is determined by n mod58: +15 vs −15. **No opposite-sign histories ending on this face can ever share a parent**, however long or unequal their clocks. This is independent of slope size and the choice of switching history.

More generally let differences Δ be minus-sign coordinates minus plus-sign coordinates. Equal n requires
21Δf+29Δe+20Δp=15.
If both histories end in O (which resets e=0), necessarily Δf≡15 mod20. If both end in Z (resets p=0), Δf≡9 mod29. If both end in J (resets f=0), Δp≡8 mod29. Thus a common scalar n with opposite response requires an unbounded-face change outside the reset coordinates, not merely toggling the sign. These congruences are necessary, not sufficient; switching between different final-letter faces remains possible.

## Exact reverse-observer exhaustive search

The forward grammar has exponentially many source states, but the two rows (L,n) can be pulled back together from the target. Start with l=(1,−2,−2,−1), h=(15,12,28,25). For each prepended letter, transform both rows by the transpose action specified by Weil:
O:(A+B,2B,A+B+D,2B+D),
Z:(2A,A+B,A+C,A+C),
J:(C,A,C+D,A+C).
The seed is (0,0,0,1), so a completed word's response and parent are exactly the fourth entries of l,h. All coefficients of these transformations are nonnegative integers. If l is entirely nonnegative with no entry1, no later pullback can contain 1 or −1 (each entry is zero or ≥2, and this property is closed); dually for a nonpositive row lacking −1. Those branches are discarded. Deduplicate only the COMPLETE pair (l,h), not l alone: identical pairs remain identical under every prepended letter and the shortest occurrence certifies all greater-depth duplicate histories. All arithmetic is BigInt, with no cap on height.

This gives an exact finite exclusion: among all words of length 0 through 53 from the specified seed, **no identical parent with opposite unit signs occurs**. There were 2,402,417 retained paired-row visits. At depth53 alone 486,403 pairs; cumulative distinct positive-unit parent heights 202,879 and negative-unit heights 199,702; the sets are disjoint. Search stopped after depth53 due to next frontier exceeding 500,000, not a proof for larger depths.

Replay summary (depth, retained rows, +height cardinal, −height cardinal):
```json
[[0,1,0,1],[1,3,0,2],[2,5,1,2],[3,6,2,2],[4,9,2,4],[5,10,2,5],[6,12,4,7],[7,16,6,9],[8,21,7,13],[9,29,9,18],[10,36,11,21],[11,44,14,27],[12,51,17,30],[13,60,23,34],[14,75,29,40],[15,92,33,48],[16,117,42,60],[17,138,50,67],[18,171,59,84],[19,205,69,99],[20,258,91,117],[21,329,117,142],[22,412,148,178],[23,522,188,222],[24,651,239,269],[25,831,303,344],[26,1040,377,431],[27,1328,492,540],[28,1665,626,670],[29,2104,799,857],[30,2659,1021,1077],[31,3340,1308,1350],[32,4235,1667,1716],[33,5279,2093,2129],[34,6650,2668,2676],[35,8283,3354,3331],[36,10403,4234,4219],[37,13047,5311,5288],[38,16323,6707,6635],[39,20518,8423,8343],[40,25644,10580,10437],[41,32227,13382,13088],[42,40313,16779,16334],[43,50584,21063,20592],[44,63422,26285,25873],[45,79571,33030,32558],[46,99856,41463,40884],[47,125025,52022,51248],[48,156966,65427,64326],[49,196658,82040,80549],[50,247013,103070,101269],[51,309570,128996,127033],[52,388187,161907,159427],[53,486403,202879,199702]]
```

A separate modular relaxation modulo 3,4,5,7,8,9,11,12,13,16,17,19,23,25,29,31,32,37,41,43,47,58 found the modular unit-response height sets equal in each case (all odd residues when modulus even). This shows why reducing L to ±1 *modulo* m does not certify orientation sign: the exact equality-to-unit constraint is essential. It is not an impossibility theorem for all finite moduli of the exact fiber.

Three archive lenses: [reset/resonance](https://github.com/eliottcassidy2000/math/blob/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10/05-knowledge/hypotheses/HYP-2080-lrc-reset-commensurability-resonance-categorizer.md), [selector twins](https://github.com/eliottcassidy2000/math/commit/2607b05fe2e7e46a0a49db66ce0728de2b443764), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [physical all-prime-power Collatz switch bank](https://github.com/eliottcassidy2000/each-problem/commit/b4287f199b50828e74e62c58cc6d0218e40019c4) similarly separates congruence steering from exact equality; both clocks still lack that global physical join.
