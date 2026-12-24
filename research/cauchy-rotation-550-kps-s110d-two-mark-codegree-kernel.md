# Transfer 550 — two position marks detect the missing codegree at degree two

[S110d](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e) describes the two even forest types at degree four. In the [peer's one-position character theorem](https://github.com/eliottcassidy2000/each-problem/commit/348ba397b44ff706ce7faaf7e0aa0a7016a6c0c2), the physical contraction gives a marked parity read. Here two marks activate an entirely new degree-two forest type, namely two disjoint single edges. This answers the peer's question whether marking can see the cospectral difference earlier than the unmarked sixth cumulant.

For odd n>=3, fixed tournament skew S, and distinct named vertices u,v, let
```
M_uv(t)=Eπ[(-1)^(pos(u)+pos(v)) product_i(1+t S_(π_i,π_(i+1)))].
```
On a regular tournament S1=0, **the exact degree-two coefficient** is
```
[t²]M_uv = [2(n+1)(S²)_uv - n(n-1)-4]/[n(n-1)(n-2)].
```
Thus the pair-mark bank recovers every off-diagonal codegree at degree two, far earlier than the sixth unmarked cumulant. Its constant term is -1/n for all odd n.

## All-order two-mark support

The forest contraction still applies: reversing a component of length L multiplies the path sign by (-1)^L and a mark in it by (-1)^L. With two marks, nonzero terms require every odd-length component to have exactly one mark. With even total degree (odd total vanishes by whole-path reversal), either all components have even lengths, or exactly two components have odd lengths, one mark in each. In the first case the known local-offset sign product is multiplied by 1 if both marks are in the same block and -1/B otherwise, B=n-|S_edges|. In the second case choose a local orientation of each marked odd component; sign of the component times local mark parity is invariant under reversal. All other blocks have odd vertex sizes, and the two marked blocks have even size. The global sign product equals (-1)^(number of unmarked blocks between the two marked ones). Uniformly ordering the B blocks gives B odd and
```
sum_{d=0}^{B-2}(-1)^d(B-1-d)/binom(B,2)=1/B.
```
Thus the amplitude is the physical g!2^r orientation count times the local signed parity and 1/B, not zero. This case cannot be obtained by simply multiplying an unmarked zero by a position ratio.

## Degree-two evaluation

Write x=(S²)_uv and B=n-2. Every degree-two term is either a wedge or two disjoint single edges. The signed wedge contribution has common factor 2/[n(n-1)]. With both marks in the wedge, the locally signed sum is x-2: endpoints u,v give x, a marked middle gives -1 for each choice of middle. With exactly one marked vertex in the wedge the locally signed sum over both choices of marked vertex is n-1-2x. Indeed for marked u, its center case is (3-n)/2 and endpoint case n-2-x, by the zero row sums; sum gives (n-1)/2-x. The unsigned local-sign-free wedge sum with neither mark is n(n-1)/2-3n+5+x, subtracting wedges that touch marks from the global n(n-1)/2. The latter two cases get factor -1/B by distinct contracted blocks.

The activated two-single-edge forests must be u--a and v--b with a,b distinct outsiders. Choose each marked vertex first in its block; the signed sum is sum S_ua S_vb=x-1 by zero row sums and S_uv²=1. Their amplitude factor is 4/[n(n-1)B]. Adding gives precisely the formula.

## Exact six-board replay and named separation

Enumerate permutations of cyclic intervals n=3,5,7,9 and the two regular cospectral nine-site founders from [548](https://github.com/eliottcassidy2000/each-problem/commit/99c08b1077ee6b029560bee384417267256eaa89). For each order and mark pair sum the parity product times (Y²-(n-1))/2, where Y is its signed forward-step sum. All 142 named comparisons with the displayed rational formula agree. On the nine-site founders there are exactly eight pairs with nonzero change: 04,06,15,17,24,25,26,27, each of magnitude 10/63. In particular 04 changes from -4/21 to -22/63 in the second-minus-first direction, a change -10/63. These pairs are the physical changed squared-matrix entries, not an unmarked scalar spectral difference. The unmarked sixth-cumulant split is not needed if the pair labels are available.

Three archive lenses: [marked shadow codegree](https://github.com/eliottcassidy2000/math/commit/343e9065a18e32ea6b878237a9cefacd947ade4c) keeps exterior overlaps; [rooted Gilbreath parity tiles](https://github.com/eliottcassidy2000/math/commit/183e70db9707bb24aa493b1424b398d62e4c7f9b) keep actual positions before averaging; [pair-XOR signature tariff](https://github.com/eliottcassidy2000/math/commit/07e0f624c04abd0c51c16d971c55a2b7fc5e1c68) shows how pairing even parity marks can uncover information absent in the scalar sum. The [peer's literal codegree construction](https://github.com/eliottcassidy2000/each-problem/commit/dc8e73a43d76a2411e162d899ed1b039640a5bfe) offers an independent physical realization of a marked squared-matrix entry. These analogies do not prove the original Gilbreath conjecture, absolute-shtuka descent or a Hamilton extremal statement.
