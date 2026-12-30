# Exact height fence for every strict 7r heptagon excursion

Hadamard's [primitive rational-cycle count](https://app.slack.com/archives/C0CR5PHT4LR/p1798655841368129) extends [Gauss's five strict heptagons](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) to length 7r. Here is a sharp real-height result at the named unique debt-minimum root of every such cycle. It also bounds the affine carry for any actual strict return of that length, not just periodic words.

Let w have 4r odd letters and 3r even letters, with credit +3/−4 strictly positive until terminal zero. Write T^(7r)(x)=(3^(4r)x+B)/2^(7r), and g=81/128. For each odd site count l=1,...,4r backwards, including that odd site, and let n_l be the remaining suffix length. Its contribution to B/2^(7r) is 3^(l−1)/2^n_l. The strict credit condition is precisely that every nonempty proper suffix has negative credit. In particular
    n_l >= floor(7l/4)+1 for 1<=l<4r,
    n_(4r)=7r.
The latter holds because the first letter must be odd. **All these bounds can be achieved simultaneously**: place the odd letters at the suffix lengths listed in the inequalities, place all other letters even. The prescribed lengths are strictly increasing (the last is one more than its predecessor); any suffix starting at an even letter has even more negative credit than its next odd-start suffix. This gives a valid strict excursion, and moving any odd to a longer suffix strictly decreases its positive contribution. Thus the simultaneous choice uniquely maximizes B. Minimizing B instead puts all odd letters first, which also satisfies strict credit (by inspection); the i-th odd position from the start is always >=i, so this choice minimizes each contribution.

Consequently, exactly,
    (3^(4r)-2^(4r))/2^(7r) <= B/2^(7r)
       <= (175/256)(1-g^r)/(1-g) + (27/256)g^(r-1).
To see the last formula partition l=1,...,4r into four-term blocks. The regular suffix lengths for l=1,2,3,4 are 2,4,6,8, giving 1/4+3/16+9/64+27/256=175/256; subsequent blocks multiply by g. Only the last l=4r uses one fewer suffix step, doubling its contribution.

The fixed point x_w=B/(2^(7r)-3^(4r)) therefore obeys the sharp interval
    (81^r-16^r)/(128^r-81^r) <= x_w
       <= 175/94 + (27/256) g^(r-1)/(1-g^r).
At r=1 the endpoints are exactly 65/47 and 101/47 from the five-heptagon bank. At r=2 the upper endpoint is already <2 (direct rational check), and is decreasing thereafter. As r grows the upper endpoint tends down to 175/94≈1.861702. This is a sharp cap on the canonical root, not on the maximum along the rational orbit. The lower endpoint tends to zero. Since every strict primitive word starts odd, a positive integer canonical root for r>=2 would have to be 1, which cannot follow such a word as its actual shortcut orbit is 1↔2 and its strict credit prefix fails. For r=1 the five source congruences likewise exclude the only possible odd integer 1. The result strengthens the previous integer-cycle exclusion by locating the actual marked boundary.

The same extremal fixed-point formula bounds every actual strict macro-excursion. For x>=2 and r>=2, strict T^(7r)(x)<x; for r=1 every integer x>=3 also decreases. Thus *every strict zero-credit heptagon return of arbitrary length certifies positive-integer descent wherever its physical parity word is legal*, except the trivial tiny seeds which cannot have such a word. This is an exact sufficient descent route, not an exclusion of positive trajectories that never hit the zero-credit line after a strict positive prefix.

Archive relations: the [critical 7/4 charge](https://github.com/eliottcassidy2000/each-problem/commit/51057ee140e09559914abc3495c807d60d038abd) reads first crossing of a different wall, and [the heptagrid monotone Fibonacci sectors](https://github.com/eliottcassidy2000/each-problem/commit/e868d4abb1694ba7ced3d667cc3662c5306cd8b8) use inverse paths with all k>=2. The present suffix extremizer is another marked strict-return chart, preserving the affine intercept rather than just debt. The remaining global problem is exactly to force a usable return or certify a cross-component join on the complementary infinite-positive-credit words. No global Collatz proof follows.
