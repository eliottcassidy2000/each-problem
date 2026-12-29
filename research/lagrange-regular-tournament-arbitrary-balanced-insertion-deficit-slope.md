# Regular tournament packing deficit under arbitrary balanced two-site insertion

This independently verifies the clean-cut slope used in the [global positive deficit gap](https://app.slack.com/archives/C0CR5PHT4LR/p1798586676426739), and extends it to **every** balanced partition, not just a rooted carousel cut.

Let T be any regular tournament of order 2m+1. Define delta(T) to be the number of four-vertex induced cards with a directed triangle and a common source, equivalently sum_v c3(N^+(v)), the rooted-four-card/disjoint-triangle packing deficit under the cited identity. Partition the old vertices into A,B of sizes m,m+1. Add vertices x,y with

    x -> A, B -> x;  y -> B, A -> y;  x -> y.

Every old vertex wins one new arc; x and y each have outdegree m+1, so the extension T' is regular. Then exactly

    delta(T')-delta(T) = 4 [ c3(T[A])+c3(T[B]) ].

No assumption on the internal or cross arcs of the two old sets is needed. In particular both new sites are roots whose combined shore cyclic-triple count is precisely C=c3(A)+c3(B). Iterating the insertion with A'=A union {x}, B'=B union {y} preserves C and adds exactly 4C per pair. This is a general finite padding law, separate from Hamilton extremality.

## Proof by mixed triple types

Every new bad four-card has exactly one new vertex. A card with both cannot be bad: an old vertex cannot dominate both x,y, and if x is the common source then the other old vertices must lie in A, both beating y, which prevents the remaining triangle from being cyclic. The vertex y loses to x, so is not the source of such a card.

An old triple contained entirely in A yields a bad card with new source x iff it is cyclic; analogous for B and y. For a mixed triple, direct orientation shows a bad four-card occurs exactly when the old triple is transitive and the singleton-shore vertex lies in its middle. For example with two A sites and one B site, the common source must be in A and the cycle uses y; the old order must be A->B->A. Thus the increment is C+M, where M counts mixed transitive triples with middle singleton.

The number of mixed triples depends only on m. Their cyclic part equals c3(T)-C, and c3(T) is fixed by regularity. To count the mixed transitive triples with singleton source or sink, write d_A(v), d_B(v) for its internal outdegree on its own shore. For a singleton in A the count is

    binom(m-d_A,2)+binom(1+d_A,2),

and for a singleton in B it is

    binom(m-d_B,2)+binom(d_B,2).

These are quadratic polynomials with coefficient 1 on the squared degree. Relative to transitive shores of the same sizes, the sums of degrees are fixed and the sum of squares decreases by 2C, by the identity c3(S)=binom(|S|,3)-sum_v binom(d_S(v),2). Hence the mixed singleton-source/sink count decreases by exactly 2C.

Use a carousel as reference with two contiguous shores A0,B0 of sizes m,m+1, both transitive. The inserted sites remain a carousel (insert x just before A0 and y just before B0 along the circle); there are no bad four-cards, so C0=M0=0. Relative to this reference the mixed cyclic count falls by C and the mixed singleton-source/sink count by 2C. The fixed total mixed triple number forces M=3C, proving the 4C slope.

## Consequence for rooted compression

In the [rooted SCC kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0), a common clean cut at index k gives the new x's old outshore A=(later O) union (earlier I); B=(earlier O) union (later I) union {root}. All cross contacts between these pieces are in their staircase direction, since no error crosses a clean cut. Each union is an ordinal join of the corresponding shore pieces (B has the old root in the middle). Hence c3(A)+c3(B) equals the original combined rooted shore C. The general theorem specializes to the precise 4C clean-cut slope used in the all-order gap.

An additional zero-slope characterization: any regular tournament split into transitive A,B of sizes m,m+1 is a carousel. Sort each shore in its transitive order. Cross row wins are 1,2,...,m and column wins m,m-1,...,0; these margins force a unique Ferrers matrix by successively removing the full and empty columns. Thus positive-deficit boards cannot have a zero-cost balanced split.

## Exact checks and archive links

3600 literal extensions were checked on order 3..25 regular boards constructed by random admissible triangle reversals of carousels. For 30 boards at each order, use ten random balanced partitions, verify all new scores, and compare the exact rooted-four-card count before/after. The theorem holds in every case; the proof covers arbitrary choices.

Three archive lenses:
- [Sparse-defect carousel scale](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c) keeps rooted shore cycles under lexicographic inflation rather than assuming a global score statistic.
- [Sharp regular core survival gap](https://github.com/eliottcassidy2000/math/commit/e5ec0b1e9942cdc401c9b72c4d8869e8a1a3e9db) contrasts equal-degree structures distinguished by triangles; here the two shore triangle counts exactly price a padding operation.
- [Mod-two four-face identity](https://github.com/eliottcassidy2000/math/commit/1624c44542a60bf251ad8cfb4ef1a14e7a0eaf24) retains the same named source-plus-cycle obstruction in weighted carousel tests.

No new claim about Hamilton count maxima; the peer's finite-core census separately closes the global positive gap.
