# A cooling letter in the heptagonal collar: tilted Kraft fence

December 30 2026. AI-assisted proof, exact rational pressure certificate. Extends the [peer's two-letter rising bank](https://github.com/eliottcassidy2000/each-problem/commit/377c2ea9fa75d5efc7724613d408c97677443d6b).

Consider the actual accelerated odd Collatz words C=(2), F=(1,2), G=(1,1,1,2,1,1,4). Their maps are respectively (3x+1)/4, (9x+5)/8, (2187x+2363)/2048. They are a prefix code, with halving costs 2,3,11. The first letter C supplies genuine cooling and does not change the one-native-cylinder property for every finite concatenation.

**Theorem.** Among positive odd starts x<=X, the number whose trajectory can be parsed indefinitely into C,F,G and never falls below x at a block endpoint is O(X^(4/11)). The same count applies to the finite stopped-prefix test at total halving budget ceil(log2 X). We may discard starts x<1000 by a constant. This is a restriction on starts that avoid descent in this three-letter code, not on general Collatz trajectories. The raw three-letter Kraft exponent is about 0.428732; the tilt charges the actual height condition.

For x>=1000 and a no-drop sequence, every checkpoint y>=x. Writing letter i as (p_i y+B_i)/q_i, its actual multiplier is at most A_i=(p_i+B_i/1000)/q_i. Hence a word whose last checkpoint is >=x has product of its A_i at least one. Assign letter weight w_i=2^(-4s_i/11) A_i^(8/3), where s_i=log2 q_i. Their sum is strictly below one, by the exact upper bounds
```
w_C <2808/10000
w_F <6437/10000
w_G < 747/10000
sum <9992/10000.
```
To verify without floating-point, each row (s,p,q,B,h) in [(2,3,4,1,2808),(3,9,8,5,6437),(11,2187,2048,2363,747)] satisfies
```
(1000p+B)^88 * 10000^33 < (1000q)^88 * 2^(12s) * h^33.
```
These are the three exact BigInt inequalities checked.

Stop the tree of all codewords when total cost S reaches L=ceil(log2 X), so L<=S<=L+10. The sum of product weights of stopped words is at most one by induction on the finite tree. For a word that is realized by a no-drop start >=1000, its weight is at least 2^(-4S/11) >=2^(-4(L+10)/11). Hence there are at most 2^(4(L+10)/11) such words. Each word has one exact legal input class modulo 2^(S+1)>X (by the affine endpoint parity identity), so at most one odd start in [1,X]. Add the initial 999 possible small starts; this proves the claim. Stronger requirement of no intermediate shortcut drop only reduces the bank.

Generalization: for any fixed finite prefix bank of positive affine Collatz words, if sum_i 2^(-theta s_i) [(p_i+B_i/Y)/q_i]^lambda<=1 with lambda>=0, the no-drop count on [Y,X] is O(X^theta). All variables have their actual physical units; the tilt is not an independent digit choice. For this code, numerical minimization as Y tends to infinity gives theta approximately 0.3626100078, lambda approximately 2.6671013. This is an optional numerical target; the theorem uses the exact rational 4/11 certificate above.

Three archived mechanisms: [nested protocol Kraft tariff](https://github.com/eliottcassidy2000/math/commit/3439be7e2d5347a04c76ef508ddca9e9e75d2917) charges actual branches; [Rule30 sibling-support recursion](https://github.com/eliottcassidy2000/math/commit/7e4907c9e790c612f1c768de0664bc847841b977) retains support of the next branch rather than merely its count; [valuation charge obstruction](https://github.com/eliottcassidy2000/math/commit/13a203714934ddd2ceb04f9d6267bba51f6bc99d) distinguishes a rank at each point from averaged decay, which this count does not prove. No exclusion of all survivors follows.
