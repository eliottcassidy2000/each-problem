# S317: the sharp monotone padding threshold and the exact menu collisions

[Source: coalescent menus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/COALESCENT_MENUS.md).

The archived strong graphs are defined for any integer padding L≥0, but imposed L≥r to make their Q(2) readouts strictly monotone in i. Their variable bracket is F(i)=2^L 11^i9^(r−i)+3^L11^(r−i)9^i. All other Q(2) terms are constant in i. The exact minimum padding giving a strictly decreasing bracket is
```
L_min = floor((r−1) log(11/9)/log(3/2))+1.
```
Indeed the sign of F(i+1)−F(i) is the sign of (2/3)^L(11/9)^(2i−r+1)−1, whose largest argument occurs at i=r−1. The threshold is asymptotic to about 0.495r instead of r. For exact selection one can compare the integers 2^L11^(r−1) and 3^L9^(r−1) rather than evaluating logarithms.

Monotonicity is unnecessary for mere distinctness. For any i<j, subtract F(i) from F(j) and divide by (11/9)^j−(11/9)^i. The equality condition becomes
```
(2/3)^L = (11/9)^(r−i−j).
```
The prime 11 forces r−i−j=0, and then L=0. Thus **one singleton in the second module already separates every continuation response**, for every r≥1. At L=0 the only readout collisions are the reflected indices i and r−i; they also agree by the intrinsic interchange of the two ports under converse. For L=1 the order of the actual family is 5r+2: the two children have orders 2r+i and 3r−i+1, plus the wrapper singleton, and it still shares one exact Hamilton count, now with r+1 distinct Q(2) responses; all graphs are strong by the same cyclic wrapper. No absolute target coverage or fixed-ready continuation is asserted.
