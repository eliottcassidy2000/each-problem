# Six exterior offsets attain the sharp thin-shield odd girth

Fix integer b≥2 and rational L>H>0. Consider the two-shore blocker graph in distance coordinates with increasing edges u→bu+c, u≥L and exterior offsets c in [0,H]. The [linear-shell lower bound](https://github.com/eliottcassidy2000/each-problem/commit/177b90389c2ab4867f75eeb8d5a9cc7ae191144d), [extended to b](https://app.slack.com/archives/C0CR5PHT4LR/p1798378292637559), says that with AP-free shores the odd girth is at least 2 floor(b(b−1)L/H)+3. The same exact bound is attained, after common integer scaling, with at most **six** exterior points, independent of the ratio. This improves the earlier witness, which used a growing bank of offsets.

## Four increment types

Let k=floor(b(b−1)L/H)+1, and take a length-k prefix w of [Keränen's infinite four-letter abelian-square-free word](https://algebra.fi/keranen/research/RepetitionFreeStrings.html). Abelian-square-free means that no two consecutive nonempty blocks have the same letter-count vector. Choose rational increments e_1,...,e_4 in (0,H/b) with sum_i e_(w_i)=(b−1)L. The equal increments give an interior feasible point because of the strict choice of k. Set
```
u_0=L, u_i=L+sum_(j≤i)e_(w_j), u_k=bL;
high_i=b u_i for 1≤i≤k;
A = {−u_i : 0≤i≤k} union {−high_i : 1≤i≤k};
B = {0, b e_1, b e_2, b e_3, b e_4}.
```
The edges u_(i−1)→high_i and u_i→high_i use offsets b e_(w_i) and zero respectively. Offset zero also closes u_0→u_k. These are a spanning cycle of length 2k+1. The high sites lie strictly above bL in distance coordinates, so there is no duplicated site between the two rows.

## Avoiding progression hyperplanes

Use one common auxiliary offset c>0 and replace high_i by b u_i+c and B by {0,c,c+b e_1,...,c+b e_4}, choosing c<H−b max_j e_j. The closing edge u_0→u_k still uses the zero offset. Every mixed midpoint relation on A now has nonzero coefficient of the independent c, since the high row is above the low one. No such relation can hold identically. For B the five last labels have common offset c; any progression among them is excluded generically by the independent increment coordinates, and any involving zero has nonzero coefficient of c. The conditions on the increments and c define a relatively open set; all the finitely many forbidden APs and collisions are proper affine hyperplanes there. Choose a rational point in their complement and clear denominators. This proves the sharp construction with **at most six** exterior points for every b and every rational ratio.

For the fixed-common-offset zigzag with arbitrarily many steps, three literal increment types cannot suffice: any ternary word of length eight has an abelian square (successive surviving prefix counts at lengths 1,...,8 are 3,6,12,18,30,30,18,0 by direct extension). Such a square would force an AP among the low sites. This is only a restriction on that zigzag template, not a universal lower bound on the number of exterior sites. These constructions do not imply actual extremizer structure, cheap covers, or either signed mean.
