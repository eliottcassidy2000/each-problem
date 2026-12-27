# The full sixth Hamilton Walsh projection is cubic-time, with a sharp all-order floor

Let Y be the mean-normalized directed Hamilton-path count of a uniform labeled tournament. The best degree≤6 Walsh projection (or regression on its three homogeneous components) has squared explained variance at least
```
9743400 / 9743981 = 0.99994037344695…
```
for every n≥3, with equality only at n=12. The sixth component can be computed exactly in O(n³) arithmetic operations, not by enumerating six-edge forests on named vertices. This completes the whole sixth sector, including the disconnected pieces; the [purified simple-path interaction](https://github.com/eliottcassidy2000/each-problem/commit/eb77822f4764d549c18bc5fa3721d5eab2264806) isolates just its connected support. The [fourth-degree floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798346446526479) is the preceding rung.

## One extra scalar, and why cubic time is enough

For an even path use the product of skew entries S along an orientation of the path; reversal does not change the sign. Let P₆ be the sum on six-edge paths, D₄₂ on disjoint unions of a four-edge and a two-edge path, and D₂₂₂ on unordered triples of disjoint two-edge paths. Sum each forest once. The [Walsh forest coefficient](https://github.com/eliottcassidy2000/each-problem/commit/fa70ed33c5b2176dac27f0cb181c447c6a1b0b16) gives the sixth component exactly as
```
2(P₆+2D₄₂+4D₂₂₂)/(n)₆.
```
When n<7 take this component as zero. The three motif sums are injective contractions divided by the constant number of orderings inducing the same labeled forest.

Use partition-lattice Möbius inversion to turn each injective contraction into a constant-size combination of unrestricted sums over the quotient vertices of that motif. Any quotient with a loop vanishes. Parallel arcs combine into one pair factor (a signed power of S; an even power still vanishes at coincident labels). There are at most six distinct edges. A graph with at most six edges and minimum degree at least three after removing isolated vertices must be K₄. In that case all six factors are single skew entries, since the original motif had only six edges. The product on K₄ is alternating under a transposition of two labels, so its unrestricted sum is zero; isolated vertices multiply it by a constant and do not change cancellation.

In every other quotient choose a vertex of degree zero, one or two. Summing over its label introduces at most a two-variable factor on the remaining labels, at cost O(n³). If its degree was two, the optional fill edge consumes only one of the two removed edges. Thus a positive-degree elimination strictly lowers the edge count. After fewer than six edges remain, a K₄ core cannot appear, so elimination continues to the empty graph. This proves the cubic bound, including signed parallel factors. The same proof handles degrees two and four with no possible K₄ exception.

## Exact floor and uniform tail

Write V_m for the contribution of degree 2m given by the cited forest variance formula and let W_m=n! V_m. The ratio is (W₁+W₂+W₃)/Σ W_m. Computing those nonnegative integer rows and comparing by cross multiplication for n=3,…,99 gives 9743981(W₁+W₂+W₃)≥9743400 Σ W_m, strict except n=12. For reproducibility use
```
W_m = sum_(1≤k≤min(m,n−2m))
      2^k binom(m−1,k−1) ((n−2m)!/k!) ((n−2m)!/(n−2m−k)!).
```
For n≥100 use V₁⁻¹≤.51n and (n)_(2m)≥(.83n)^(2m) for 4≤m≤9. Bounding each numerator (n−2m)_k≤n^k, the relative error bound (relative even to V₁ alone) for those degrees is
```
.51 Σ_(m=4..9,k=1..m)
  [2^k/k! · binom(m−1,k−1) · 100^(k+1−2m) / .83^(2m)] < .000001612.
```
For m≥10, the older elementary bound (n)_(2m)≥(n/e)^(2m) and e²<8 gives V_m≤4(16/n)^m. Division by V₁ and summation cost at most 204·(.16)^10/.84 < .000002671. The two rational upper bounds sum to less than 581/9743400. This proves global sharpness. For the asymptotic, m=4,k=4 contributes (2/3)n^−4 to variance and V₁∼2/n, so the remaining relative error after the sixth projection is 1/(3n³)+O(n⁻⁴). No pointwise prediction or extremal count follows.

Three archive lenses: [two-port census audit](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/two_port_beyond_nine_20261103/audit/CENSUS_AUDIT.md) distinguishes actual joint registers from a marginal score; [cubic Čech/Möbius law](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-801-mobius-cech-descent-and-pure-cubic-colour-law.md) motivates preserving coefficient signs under a quotient; [Walsh pseudoforest product](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/nemenyi-high-walsh-pseudoforest-logarithmic-components.md) highlights why the disconnected sector cannot be dropped.
