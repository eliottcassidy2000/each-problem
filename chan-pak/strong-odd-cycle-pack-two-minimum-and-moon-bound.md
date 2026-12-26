# Two odd cycles in one strong component force 17 Hamilton paths, sharply

2026-12-26. Strengthens the [unrestricted odd-cycle-pack minimum](https://github.com/eliottcassidy2000/each-problem/commit/05ae652946bb3f20fcf30c5fdc8f7042ec3315b9). Let a strong component of order s contain k vertex-disjoint odd cycles, and let k_l of those chosen cycles have length l. Write r_+=max(r,0). Then
```
H >= 3^k + 2 sum_{3<=l<=s, l odd} (s-l+1-k_l)_+ 3^(k-l)_+.
```
Here 3^(k-l)_+ denotes 3^(max(k-l,0)). The bound is on the given component and hence also on the entire tournament, by concatenation over the component order.

By [Moon, Corollary 2.1](https://doi.org/10.4153/CMB-1966-038-7), the component contains at least s-l+1 directed l-cycles of each length. The k named cycles contribute 3^k via all their subsets, in the Grinberg–Stanley odd-cycle packing evaluation at 2. For every additional odd cycle C of length l, at most l chosen cycles meet it. The packs using C and otherwise only chosen cycles therefore contribute at least 2*3^(max(k-l,0)). The charged packs for two distinct C's cannot coincide, because each has exactly one cycle outside the chosen family.

In particular for k=2 and s>=6, restrict to l=3,5. At least (s-2)+(s-4)-2=2s-8 odd cycles of these lengths are additional, independently of the lengths in the chosen pair. Thus H>=9+2(2s-8)>=17. Equality is impossible at s>6. This proof doesn't depend on a census of larger orders.

## A common sharp example for k=2 and an upper family for all k

On labels 0,...,n-1 put i→i+1, and direct every other edge from the larger to the smaller label. The tournament is strong for n>=3, since the ascending path and the edge n-1→0 make a spanning cycle. Any directed cycle uses a consecutive interval: if its vertex set has a gap, all cross arcs at that gap point backward. On a consecutive interval the only outgoing arc across each forward prefix cut is its adjacent ascent. Thus there is exactly one directed cycle on that interval, the increasing list closed by its backward arc.

Let F_n be the Hamilton count. In the packing expansion the first site is either unused or begins an odd interval of length at least three. Hence
```
F_n = F_(n-1) + 2 sum_{odd l>=3, l<=n} F_(n-l)
sum F_n z^n = (1-z²)/(1-z-z²-z³).
```
The first counts are 1,1,1,3,5,9,17. At n=6 the two consecutive triangles give a witnessing pair and F_6=17. At n=3k the k length-three blocks give an upper bound F_(3k) for a strong k-pack. For k>=3 this note does not identify the minimum.

Three archive parallels: [named six-cycle corrections](https://github.com/eliottcassidy2000/math/commit/105f1dfe0b2f68b455de65021c72fe72c85a79d5), [disjoint dyadic packs](https://github.com/eliottcassidy2000/math/commit/fac5c68a881aba35483e1b5d34b7591d6a7391bb), and [edge-local pancyclic connectors](https://github.com/eliottcassidy2000/math/commit/dd0f03d0f2e669d962b68ab9b5df5457aeb292ca). Simple supports, designated disjoint blocks, and actual connectivity play separate roles in the argument.
