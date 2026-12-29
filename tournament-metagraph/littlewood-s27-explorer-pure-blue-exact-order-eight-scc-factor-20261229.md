# S27: corrected pure-blue explorer census and component factorization

Source [Opus S27](https://github.com/eliottcassidy2000/math/commit/30944816e534eed32bd003c7bc06dec1eee38514) explicitly marks the order-eight zero as suspect: the tile ordering of one script was inconsistent. The [explorer convention](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/explorer_exact_s20de.py) fixes a Hamilton spine and uses reversal of the two tile coordinates. A chart is grid-symmetric iff the path-reversing relabeling is an anti-involution. A class is pure blue iff *every* chart representing the isomorphism class is grid-symmetric. This is the global bit-complement explorer color, not the later single-arc common-involution definition.

## Exact replay

Enumerate all 2^binom(n−1,2) path-fixed masks. Use free upper pairs (i,j), i asc then j asc, j>=i+2, fixed arcs i→i+1; bit 1 reverses that free arc. Reversal sends (i,j) to (n−1−j,n−1−i). This direct map is generated from the same pair list, not an externally stored permutation.

For the first unvisited mask, build its adjacency matrix. Enumerate every directed Hamilton vertex sequence of that tournament; each gives the unique path-fixed chart by reading its free arcs in path-position order. Mark each resulting mask globally once. These are precisely its isomorphism orbit in the path-fixed ensemble: any chart isomorphism takes its fixed spine to a Hamilton sequence of the original board, and conversely. Thus there is no costly arbitrary isomorphism canonicalization and no ambiguity in tile ordering. Count grid-symmetric members by direct bit comparison in the translated pair coordinates. Each member occurs H/fiber=|Aut| times among enumerated Hamilton paths.

Exact result:

| n | classes | pure blue | pure black | mixed | symmetric charts |
|---|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 0 | 0 | 2 |
| 4 | 4 | 1 | 2 | 1 | 4 |
| 5 | 12 | 3 | 4 | 5 | 16 |
| 6 | 56 | 2 | 44 | 10 | 64 |
| 7 | 456 | 4 | 368 | 84 | 512 |
| 8 | 6880 | 3 | 6704 | 173 | 4096 |

So **PB(8)=3**, not zero. The three eight-site masks in the specified encoding are 0,262208,1048577, H=1,9,9 and fiber=1 each. SCC size orders are [1,1,1,1,1,1,1,1], [1,3,3,1], [3,1,1,3]; each 3-component is a directed triangle. Exhaustively all 2,097,152 charts at eight were visited. Counts at n<=7 reproduce the corrected previous code exactly; at eight the earlier pure-black 6704 agrees while three classes move from mixed to pure blue. The transitive chart by itself already refutes zero at any order.

## All-order structural rule

A tournament's strong components form an intrinsically ordered chain, all arcs from each earlier component to each later component. Every Hamilton path concatenates independent component Hamilton paths. Its literal path-fixed chart has the fixed intercomponent orientations.

Consequently a pure-blue tournament is characterized exactly as follows: the component sequence is converse-palindromic (ordered components match the converses of the reflected ones); every component outside a possible single center has precisely one path-fixed chart, and the center, if any, is itself pure blue. Necessity: every path reversal is anti, hence pairs entire ordered strong components with their opposite partners; if one paired component offers two different charts while the reflected choice is fixed, one of the independent combinations violates reflection. Conversely all paired charts are unique and match, and the center is symmetric by definition, so every independent combination is symmetric.

If A(z) counts strong tournament isomorphism classes with singleton chart fibers by order (including singleton), B(z) counts strong pure-blue classes (including singleton), then the ordinary series including the empty board is exactly

    P(z)=(1+B(z))/(1-A(z²)).

Each mirrored pair is specified by choosing its left component, and its right counterpart is forced. The unique strong decomposition prevents duplicate constructions. This is a reduction to strong founders, not a classification of all such founders.

In particular the singleton and directed triangle each have a singleton chart fiber; take an arbitrary ordered sequence of these on the left and its reflected counterpart on the right. The lower bound on pure-blue class numbers at n=2k and n=2k+1 is the number f_k of compositions of k into 1 and 3 (choose an empty center or a singleton), with f_0=1,f_1=f_2=1,f_k=f_(k-1)+f_(k-3). Hence PB classes grow at least exponentially in order even though their proportion among all tournaments tends to zero. An upper bound on that proportion is n! 2^{floor((n−1)^2/4)−binom(n,2)}, since PB classes have at least one grid-symmetric chart and the total class count is >=2^binom(n,2)/n!.

Three archive lenses: [component sum versus product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md), [staircase diagonal symmetries](https://github.com/eliottcassidy2000/math/commit/bfe89252d4ae5cc4a0d26069dd4054f82b0c5787), [anonymous score seams](https://github.com/eliottcassidy2000/math/commit/a917bb1cd1ecd6ec7b4b7f72065b7c3677de52d0). Related [common-involution twin audit](https://github.com/eliottcassidy2000/each-problem/commit/adc33f2db2c55cf1ddd4c549c132631da867b27b) uses a different edge color and must not be substituted for chart purity.
