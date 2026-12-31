# Arbitrary probes can require more than the largest wheel prime

Use the [S639 normalized wheel factors](https://github.com/eliottcassidy2000/each-problem/commit/f4160adf76a4dc7b9fa5f5d4fba69ba0e5431a58) and the [four-prime equal-product examples](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62). Fixed shifts are chosen in advance, not adaptively. The target is the residue n modulo the product of the odd primes in the bank. A shift h returns the product of p−2+[n+h=0 mod p] over the bank. This problem is not about actual Goldbach representations.

**Theorem.** If distinct primes in S admit a partition into two nonempty parts with equal products of r_p=(p−1)/(p−2), any universally separating list of L shifts, however scattered, must satisfy

    (2|S|−1)L ≥ 2 Σ_{p in S}(p−1).

The primorial bank through 1549 thus requires **at least 1592** fixed probes. The subbank {1249,1297,1481,1549} has **exact minimum 1592** and consecutive minimum **2497**.

## Proof

For each p partition the L row indices by their shifts modulo p. Each block is the precise set of marks at which one possible unknown residue fires. At least p−1 distinct labels must appear, or CRT hides the difference between two omitted labels. Write b_p for the number appearing. The number of row indices lying in nonsingleton blocks is at most 2(L−b_p), by charging a block of size s≥2 at cost 2(s−1).

If the inequality fails, at least one row is a singleton simultaneously for all p in S. If any b_p=p there are at least three such rows. Hence either two distinct row singletons are available to every prime, or one such singleton and the empty set (when every b_p=p−1). Assign one of these two common blocks to the first part of S, the other to its complement, then swap assignments. Each assignment is realized by CRT, fixing every prime outside S. On each row the output ratio is 1 or the ratio of the equal products in one order or the other, hence always 1. Contradiction. The same proof gives a useful refinement: if t columns in S are fully covered, (2|S|−1)L ≥ 2Σ(p−1)+2t−1 when t≥1.

For the four primes, r_1249 r_1549 = r_1297 r_1481 = 3456/3451. The doubled sum is 11144=7·1592. This is the sole collision among their 16 subset products (exact check below). Thus **any** pair of distinct inputs with the same outputs on this subbank would have to realize two different common blocks, allowing the empty block. Indeed, coverage leaves at most one empty label per column; the first differing row forces a change in all four columns. Every differing row is then one of the two directions of that same relation. In each column the sets of rows for the two chosen residues are therefore the same two blocks up to order.

Conversely for L=1592 partition the rows into four disjoint regions of sizes 688,592,224,88 respectively in increasing prime order. For prime p pair off the rows in its region, leaving all other rows singleton. Use a different residue for every block (exactly p−1). Choose each shift by CRT across these four columns. No singleton is common to all, and no pair is common either. Only the empty block is common, proving injectivity. More generally this construction works for any sole relation covering the entire subbank when the displayed bound is an equality and L≥max(p−1): the disjoint regions have sizes 2(L−p+1) summing to L.

Consecutive length 2496 fails by the cited two-mark construction. At 2497 all labels occur, only one singleton is left in the smallest column, and a two-element block has spacing p specific to its column. No two common blocks remain. This upper bound is only for the four-prime bank, not for the primorial.

```python
from fractions import Fraction
from itertools import combinations
from math import prod, isqrt
P = (1249,1297,1481,1549)
assert all(all(p%d for d in range(2,isqrt(p)+1)) for p in P)
D = {}
for k in range(5):
    for S in combinations(P,k):
        r = prod(Fraction(p-1,p-2) for p in S)
        D.setdefault(r,[]).append(S)
assert len(D)==15 and D[Fraction(3456,3451)]==[(1249,1549),(1297,1481)]
assert [2*(1593-p) for p in P]==[688,592,224,88]
```
