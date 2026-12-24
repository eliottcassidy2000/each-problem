# S313 transfer — joint real/11-adic interval budgets

Source [S313 COUNT_LIMIT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/COUNT_LIMIT.md). Its ternary physical count address, up to affine normalization, limits to K with digits {0,34,35} and r=11/960. It treated real and 11-adic projections separately. Keep *the same infinite digit word* at both places; define K_joint in R x Z_11 by the coordinatewise convergent series. This is not the product of its projections.

## Exact resource bounds

For equal-scale k copies, the digit set D_k is union of [34m,35m] for 0<=m<=k. At most binomial(k+2,2) distinct digits. Multiplication by r contracts product Haar measure by r*|r|_11=1/960. Covering by depth-j boxes proves zero product measure whenever |D_k|<960: in particular all k<=42 (946 digits at 42). For arbitrary nonzero fixed real/rational weights shared by both places (11-adic values well-defined), <=6 ternary copies have zero product measure because 3^6=729<960. Use an initial compact product box containing the attractor; the bound holds even for a fixed 11-adic denominator.

In the 11-adic projection alone the equal-scale full Z_11 threshold is exactly five: D_k mod11 consists of 0..2k, so k<5 misses residues, and k>=5 permits successive division by r after choosing the required residue digit, forever. Three unequal scales 1,3,9 suffice and two cannot cover all 11 residues (3^2<11). This sharpening is opposite to the much more expensive real whole-hull threshold 84 in the source.

## A joint rectangle certificate

For an integer digit set D and integers a<b, set I=[a/(1-r),b/(1-r)]. If for each residue mod11 there is a finite chain of digits of that residue starting at or below a, ending at or above b, and consecutive gaps <=r(b-a)/(1-r), then I x Z_11 is contained in the joint attractor. For any (x,y) in the rectangle, the indicated intervals d+rI overlap and cover I, using only digits d congruent to y modulo11. Choose one containing x; the simultaneous inverse ((x-d)/r,(y-d)/r) stays in the rectangle. Iteration yields precisely the same digit sequence in both completions.

Equal copies k=60 suffice: D_60 contains every integer 1122..2100 (since blocks from m=33 onward overlap or touch). Shift this consecutive bank by 1122, giving 0..978. Choose a=10,b=968, then max consecutive residue-gap 11 <= 11*(958)/949, so the criterion applies. Translation back adds the common constant 1122/(1-r) at both places. Thus the interval for the unknown positive-product-measure threshold is 43..60, not the separate projection thresholds.

Nine unequal ternary copies with weights 1,2,4,8,16,32,64,128,256 also suffice. Their digit set has 10856 distinct integers. Take a=2420,b=17875; gap allowance is 11*15455/949 >179. For residue 0..10 respectively, the largest gap between the last digit <=a and first digit >=b is
132,110,110,132,121,132,121,165,121,143,143.
These are all <=179. Replay: start D={0}, for each weight w replace D by D+{0,34w,35w}, sort each residue row, and calculate the bracketing gaps. This gives an explicit joint rectangle and narrows arbitrary-scale ternary threshold to 7..9.

**Sharp binary subpalette result:** keep only 34,35 in each copy. At most 9 arbitrary scaled copies have zero product measure since 2^9<960. Ten binary scales 1..512, powers of two, give after translation 0..1023; take a=10,b=1013, and the allowance 11*1003/949>11. Thus ten is exactly the minimum number of arbitrary scales for a joint set of positive product measure, and the construction gives a nonempty interior. In contrast the source's real-only binary scale construction has threshold seven (six has 64r<1). A 7-copy real interval is not a joint rectangle for the same word.

## Connections and boundaries
This is the product-valuation counterpart of the source's Zeckendorf prefix optimization, physical 19-adic sparse decoder, and exact adjacent seam independence. Cauchy's signed gap projection (https://github.com/eliottcassidy2000/each-problem/commit/aae90a44357f7e96b39a4444a4a87e1a493f4177) identifies actual interval support rather than scalar count: here every residue has to cover the same real rectangle before we may claim joint coverage. Numerical echoes 42 (last zero-measure equal-copy budget), 60 (constructive upper), 960 (product contraction denominator) are different mechanisms. All are exact numerical sumset statements, not a physical count-addition compiler, Chan–Pak coverage, or absolute-shtuka existence theorem.
