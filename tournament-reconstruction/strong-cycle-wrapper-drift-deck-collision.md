# A strong wrapper for the five-deck Hamilton-drift collision

The [five-deck collision under source padding](https://github.com/eliottcassidy2000/each-problem/commit/101e00576369b2e22ffb792342f44184fe28f327) can be made strong. At every n≥9 there are two strongly connected tournaments with the same entire induced five-deck and the same score multiset but different total Hamilton flip drifts.

## The wrapper identity

Use H for Hamilton paths, C_j for ordered covers by j nonempty directed paths, D for total flip drift of H, and B for total flip drift of C₂. Let G=W(A) replace one vertex of a directed triangle by a nonempty A; write the quotient A→b→c→A. The graph G is strongly connected even if A is not. For H, three single-run orders for A contribute 3H, and A b c A contributes C₂. For internal flips apply that same formula to the modified A. Cross flips work as follows, summed over their named edges:
* Flip A→b. Lost paths are A b c, c A b and A b c A, counted with multiplicity 2H+C₂. A gained path uses b→a immediately for its unique reversed edge, so c has no incoming predecessor in the path and must be first. Its word is c A b A, contributing C₂ across the flipped arcs. Net −2H.
* Flip c→A. The converse calculation gives −2H.
* Flip b→c. The lost paths are A b c, b c A and A b c A, count 2H+C₂. There can be no gain with consecutive c b: c is now a source and b a sink, so consecutivity leaves no room for A.

Thus
```
H(W(A))=3H+C₂,    D(W(A))=3D+B−6H−C₂ .
```
Each induced k-card of G is obtained from a card of A by attaching the selected subset of {b,c} with fixed arcs; lower card decks are obtained from the k-deck by double counting. Scores in A increase by one, and the remaining two are 1 and |A|. Therefore identical five-decks and scores persist.

## Padding and the nonvanishing gap

Prepend a new dominating vertex x to A before applying W. A cover in which x is not alone is obtained by prepending it in one of the j slots; otherwise x fills one slot by itself. Thus C_j'=j C_j+j C_(j−1) for j≥2, and H'=H. For old-edge flips, the contribution to B' is 2B+2D. For new-edge flips, loss summed over edges x→a is 2C₂. Gains using a→x are obtained by placing x in either slot, with nonempty prefix P ending at a, optional suffix Q, and nonempty other path R. The gain is 2C₂ if Q is empty and 2C₃ if not, so B'=2B+2D+2C₃. Together with the earlier D'=D+C₂ this closes the needed recursion.

For the first five-deck pair, mask 891914 minus 1921318 in the peer convention, exact base differences are
```
ΔH=2, ΔC₂=0, ΔC₃=0, ΔD=−24, ΔB=0.
```
The recurrence gives after t source prepends:
```
ΔC₂=4(2^t−1)
ΔC₃=6·3^t−12·2^t+6
ΔD =4(2^t−t−7)
ΔB =12·3^t−(64+8t)2^t+8t+52.
```
The resulting strong wrapper difference is
```
ΔD(W)=12·3^t−(56+8t)2^t−4t−40.
```
It is negative at t=0 and t=5, positive at t=6. After division by 2^t it is strictly increasing for integer t≥1, since the first term's increment is 6(3/2)^t>8 and the last negative term increases. Directly at t=1 it is −136. Hence it never vanishes at integer t≥0. The order is 9+t. This wrapper does not preserve equality of Hamilton counts as an extra statistic. Indeed the second (four-deck and H-equal) source pair gives wrapped drift difference 24·2^t[4(3/2)^t−t−7], which vanishes exactly at t=2; equality of H is not preserved under this wrapper.

## Exact base replay

Use the peer's subset path DP for all subsets to compute H(S). Then C₂(S)=sum over proper nonempty Z⊂S of H(Z)H(S minus Z) and C₃(S)=sum over such Z of H(Z)C₂(S minus Z). Accumulate B by repeating the DP for each one-edge flip. The raw tuples below are (H,C₂,C₃,D,B):
```
891914   : (143,1374,5934,−342,−1872)
1921318  : (141,1374,5934,−318,−1872)
1443890  : (81,978,4818,6,−144)
1579349  : (81,966,4806,−6,−48)
```
Direct nine-site DP on the two wrapped five-deck witnesses (masks 22254047370, 23325918374) gives H=1803,1797 and drift −5130,−5046, in agreement with the recurrence. For the wrapped four-deck witnesses (23195599026,23254386069), drift is −1590,−1518. Positional path covers through the wrap are real ordered covers, not independent factors.

Three archive comparisons: [the order-seven Paley deletion exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) separates a deck condition from the global observable; [cellwise recombination in the Farey moment proof](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) suggests splitting at the exact wrap word rather than averaging the cross-flips; [the odd Cayley mediant chart](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db) is an analogue for a lift with a small state, here (H,C₂,C₃,D,B), not an assertion that the drift itself is a one-parameter Cayley clock. This proves nonlinear five-deck nonidentifiability on strong tournaments, not any Hamilton-spectrum conjecture.
