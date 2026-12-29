# Collatz cyclic edits on three or four equal-clock slots

The [adjacent block-swap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/00d6e50fe2642912791c05e68e5558ddcc01b359) extends to arbitrary permutations inside a short contiguous window. Suppose a positive integer cycle is written in q equal-clock blocks with h odd steps and total valuation K per block, and let E=2^K, B=3^h. If a rotation changes a window of at most four consecutive blocks by permuting them nontrivially as a sequence, and agrees everywhere else, then q cannot exceed the window length. The blocks may have arbitrarily many distinct types within the window. More generally, for a window of l≥2 blocks, the necessary inequality is
```
E^(q−l−1) < floor(l/2)/4.
```
A rotation moving only two or three slots therefore cannot occur if at least one block lies outside that window; the same holds for four.

For proof let N_i be each block's integer affine numerator and let d_i be the difference between the two orderings of numerators inside the window, with indices from 0 to l−1. The two orderings have equal multiset, so Σ d_i=0. Define S_i=Σ_(j≤i)d_j for 0≤i≤l−2. Summation by parts gives
```
Σ d_i E^i B^(l−1−i) = (B−E) Σ_(i=0)^(l−2) S_i E^i B^(l−2−i).
```
The whole cycle denominator E^q−B^q divides the original numerator difference; the factor outside this window is a monomial in E,B and cancels because the denominator is coprime to 6. Hence Q=(E^q−B^q)/(E−B) divides the sum on the right after removing B−E.

That sum cannot vanish: if the original difference vanished, the two full affine numerators would coincide, and recursively recovering valuations by their exact 2-adic valuations (as in the adjacent-swap proof) would make the two sequences identical. In particular block ordering cannot change with the raw tape unchanged, since block lengths are fixed. Also E>B, and the block numerator spread W is strictly below EB/4<E²/4 by the geometric numerator bound. The prefix difference |S_i| is at most min(i+1,l−1−i)W, by using the prefix or its complementary suffix. Summing those multipliers gives floor(l²/4). Keep the geometric comparison: write Q=E^(q−1) Σ_(j=0)^(q−1)(B/E)^j, while the sum after removing B−E is at most W E^(l−2) Σ_(j=0)^(l−2) min(j+1,l−1−j)(B/E)^j. Comparing termwise gives the sharper necessary inequality E^(q−l−1)<floor(l/2)/4. In particular for q≥l+1 and l≤4 this is impossible. The proof concerns a literal cyclic rotation and genuine positive integer cycles; it makes no convergence claim.
