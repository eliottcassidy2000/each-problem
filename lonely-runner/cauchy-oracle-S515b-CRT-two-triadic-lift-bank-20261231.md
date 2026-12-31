# S515b: exact dyadic-triadic lift bank at n=18

Source: [S515b broadcast](https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083) and [actual reflection](https://github.com/eliottcassidy2000/math/blob/0d7d18ae9b407bd45b35927bc504206ad4e28083/07-reflections/lrc-n18-wacky-attempts-s515.md). The source proposed coupling parity and triadic folds. Here is the exact local obstruction chart, assuming a core time already exists; no universal LRC conjecture is claimed.

## Named fibers at c=3,6,9
Fix a core time x, all core speeds cw_i safe at x (i.e. ||w_i x||>=1/18). Its lifts t=(x+j)/c are j in Z/c. A nonmultiple spectator v with d=gcd(v,c), q=c/d, sees q equally spaced phases, each repeated d times. If q<=9, a strict bad interval of length 1/9 can catch at most one of these q values; this is true at equality because the interval is open. The bad labels are empty or a single residue class modulo q.

For c=3 with k spectators the worst possible union has min(3,k) labels.

For c=6 let k_d count spectators of gcd d=1,2,3 with 6. View the six labels as a 2 by 3 grid. A d=3 block is a row (three labels); d=2 is a column (two labels); d=1 is a singleton. The maximum blocked count (over independently variable offsets) is exactly
- k_3>=2: 6;
- k_3=1: min(6,3+min(3,k_2)+k_1);
- k_3=0: min(6,2 min(3,k_2)+k_1).

Proof: take as many distinct rows as possible; each column contributes at most one uncovered site if exactly one row was taken, else two. Singletons fill remaining cells. Every term is attainable with independently chosen offsets. Thus one row and two columns never cover all six labels, even though their individual capacities sum to seven. This is an exact overlap correction, not a union bound. If the formula <6, *every* actual core time has at least one safe physical lift regardless of slopes and offsets.

For c=9 use gcd d=1,3. Three disjoint residue classes mod3 are the only large blocks. Exact maximum is min(9,3 min(3,k_3)+k_1). In particular up to two gcd-3 spectators and at most two unit spectators always leave a lift (also any unit-only bank of <=8).

## A fixed finite CRT compiler for c=18
At c=18, identify j with (j mod2, j mod9); write j mod9 as one trit and one high trit. For gcd d=9,6,3,2 spectators the respective q=2,3,6,9 give one residue class: a whole parity row, a whole mod3 column, a parity/trit cell, or a two-label pair with equal mod9 coordinate. For gcd d=1, q=18, at most two bad phase labels. If two are bad they are consecutive in v's angular phase order, hence their label difference is ±v^{-1} mod18 (necessarily opposite parity and different first trit). Their high trits remain marked. Every such pair or singleton is realized for that slope by some continuous offset. Empty sets may be admitted as well. For a named bank build its finite allowed mask set per spectator; start with reachable mask {0} and for each spectator replace R by {r OR b:r in R,b in its allowed mask set}. If the all-ones mask is absent, every actual core time admits a lift. If present, it witnesses only an independently chosen-offset obstruction, not necessarily a physical x at which all offsets align. The DP has at most 2^18 masks per stage, independent of speed sizes, and tracks the unit slopes rather than treating all bad capacities as arbitrary subsets. This supplies the literal 2×3² ladder the source lacked.

## Audit of the source sieve and cofactor
The source's divisibility screen is stronger than its displayed prime-power shortlist. To defeat every t=1/m, 2<=m<=18, some speed must be divisible by each m. The divisibility-maximal m are precisely 10,...,18. Merely witnessing 16,9,5,7,11,13,17 separately does not enforce the composite conditions (e.g. 15). The primitive bank {1,...,18} minus {15} satisfies all seven listed gates but lacks a multiple of 15 and is safe at 1/15. The prime-power list is a necessary screen, not equivalent to the full sieve. As in [S513](https://github.com/eliottcassidy2000/each-problem/commit/15ad3e3a4c082e1b137011e0a5077a44f92c77b1), no absolute bounded denominator ansatz can hold for arbitrary speed sizes; the archived middle deletion already exceeds the small random-grid cofactor. And the smaller parity half has <=8 speeds, but the larger has >=9, not both <=8.

Archive lenses: [Frobenius versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). Gauss's [CRT intersection correction](https://github.com/eliottcassidy2000/each-problem/commit/8ebb1e09cd5f7c17282158294dd612d46ac6b1b1) supplies the actual two-spectator analogue; the grid above makes the multiway forced intersections explicit. The outstanding step is a physical core witness and its joint phase alignment.
