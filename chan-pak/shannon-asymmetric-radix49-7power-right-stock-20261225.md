# Radix-49 left, radix-7^7 right: all-height modular septenary compiler below cubic height exponent

From the [mixed seven-site radix-49 bank](https://github.com/eliottcassidy2000/each-problem/commit/80fdcd01e7b886f432579dfb3b7b2c544fc2b2e2), [peer's full U alphabet](https://app.slack.com/archives/C0CR5PHT4LR/p1798198841402799), and [asymmetric quinary right stock](https://app.slack.com/archives/C0CR5PHT4LR/p1798198829676799), we obtain an asymmetric modular 7-power bank with a guaranteed height exponent <3, not just a finite residue census.

## Physical stocks

For the variable left founder A with row masks
```
(2,20,9,19,37,79,31)
```
h=49, W=824, root-out start contributions U_i=(54,53,74,88,82,190,234). Counting all 128 binary root masks gives all 49 possible U residues, independently confirmed. W is a 7-unit.

The new fixed right founder B on thirteen sites has rows
```
(8126,4888,5410,5140,1892,7498,3855,4222,4744,5292,2434,926,3152).
```
It has exactly h_B=823543=7^7, W_B=25480940. Choose all core root bits zero (every core vertex beats the root), so V_B=W_B−h_B=24657397. Both W_B and W_B+V_B are units mod7 (2 and 4 respectively). It was obtained by exact one-arc hill moves toward the h target, then independently recomputed using ordinary subset DP. For reference other successful unit right stocks are:
- H=343,W=5416 on 8 sites, rows (214,12,72,177,6,23,186,54);
- H=2401,W=38420 on 9 sites, rows (290,500,449,263,173,204,153,265,112);
- H=16807,W=454532 on 11 sites, rows (1046,1852,784,1717,1152,1877,1183,39,1753,1233,132);
- H=117649,W=3386392 on 12 sites, rows (330,988,1,2132,4069,1423,1316,1613,3724,1133,2063,743).
The last choices illustrate how the finite search tunes logarithmic height; no minimum-order or minimum-W claim is made.

## Exact lift

For target modulus Q=7^s, s≥1, take r=ceil(s/2) variable A copies and t=ceil(s/7) fixed B copies in ordinal order. Add a singleton at the first position beaten by root, a central singleton, a final singleton beating root, and root. The resulting tournament is strong by the bracketing path.

Let L be initial singleton plus the r left blocks, R the t right blocks plus final singleton. Their h stocks are multiples of Q. The [ordered contact recurrence](https://github.com/eliottcassidy2000/each-problem/commit/e4d74925ca0047310fe5868897de1e341288f423) gives, after inserting the middle singleton, H≡2U_L V_R mod Q: the central unrestricted split W=2 supplies the unit factor and every other contact contribution contains h_L or h_R. Explicitly the last term L_L R_R is now multiplied by h_L or h_R, avoiding the short-seam exception.

U_L=W^r+Σ_i h^(i−1) W^(r−i) U_i, with one U_i chosen from the complete radix49 alphabet each step. By greedy lifting the variable register covers all residues mod Q. V_R is a 7-unit: its outermost contribution V_B+W_B is a unit and further blocks multiply by W_B mod7. Therefore H covers every residue mod Q, even zero.

The number of vertices is 7 ceil(s/2)+13 ceil(s/7)+4=(75/14)s+O(1), about 5.357 sites per digit. Because each ordinary factor is fixed and H of the bracketed board is bounded by a constant times the product of W stocks, the guaranteed absolute height is
```
O(Q^E), E=log_(49)(824)+log_(7^7)(25480940)
         =2.9771627250...
```
(the left exponent is 1.7252005529 and right is 1.2519621722). This concerns a septenary modulus, not a direct comparison to quinary height targets. It improves on the same left stock paired with the 7^6 right founder (exponent 3.01297). All 6100 checked target words (exhaust all residues s≤4, 300 deterministic targets per s=5..15) gave the requested exact residue and positive odd count, evaluated by the full stock recurrence with BigInt. The proof is all-r, independent of the finite check.

## Limitation

Residue coverage is not absolute-height coverage. Exact odd target realization remains open. The lower-cost finite coupled radix49 stock still has a substantially better finite height exponent, and its all-r lifting remains unproved. The right stock's larger radix reduces the unavoidable opposite-shore physical height, not the loss from using modular projection in place of literal target selection.
