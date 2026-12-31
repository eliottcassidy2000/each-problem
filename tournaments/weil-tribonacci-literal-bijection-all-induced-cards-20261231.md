# S6: literal Hamilton/colored odd-interval bijection on every induced card

Transfer 794, zero-based manifest index 26, opus:2026-03-05:S6, source [c7d9c22](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551), actual draft 03-artifacts/drafts/tribonacci-web-research.md and backlog diff read. The source asks for a direct bijection, not just matching scalar recurrences. Here is one in both directions, valid at every size and on every named induced subset.

## 1. Literal run code

Let T_n on 0,...,n-1 have i->i+1, and j->i for j>=i+2. Every Hamilton path has maximal ascending runs, each a consecutive ascending interval. Those disjoint intervals partition the line. Between runs there must be a downward arc, so the interval order is exactly right-to-left. Two neighboring runs of lengths a,b meet by a backward jump of a+b-1, legal iff a+b>=3. Conversely any composition of n into positive parts with no neighboring singleton parts gives one Hamilton path by arranging the run blocks right-to-left and reading each block upward. Take composition in path order, from rightmost to leftmost. For n=0,1,2 the unique codes are (), (1), (2).

Every directed simple cycle is also one consecutive interval, with one possible directed cyclic order: start at its least vertex, follow successors (the first downward step must revisit a previously visited vertex, hence must return to the least). Thus odd cycles are precisely odd intervals of length at least three. A weighted packing at fugacity 2 is a word of unit tiles (uncovered vertices) and odd tiles >=3, each with a red/blue bit. Read from right to left if desired; the same tile grammar holds. At n=0,1,2 the sole packing consists of n unit tiles.

## 2. Common reversible clock, no counting oracle

Define a clock as a list of symbols 1,2,3 produced by consuming lengths until the remaining board has length at most two. Stop there (no symbols for the residual unique object). The starting n is kept, so the terminal size is known. For a composition C of size n>=3:

* first part 2: emit 2, remove it;
* first two parts 1,2: emit 3, remove both;
* otherwise emit 1: reduce the first part by 1 if >=3, or reduce the second part by 1 if the first part is 1 (then the second is >=3).

These are disjoint exhaustive cases. Their inverses for symbol 2 prepend 2, for symbol 3 prepend (1,2), and for symbol 1 increment the first part of the residual unless it starts with 1, in which case increment the second. Since n-1>=2 in that branch, the needed second part exists. Every clock can be decoded uniquely.

For a colored interval packing P of size n>=3:

* first unit: emit 1, remove it;
* first red 3-tile: emit 3, remove it;
* otherwise emit 2: change a blue 3-tile to a unit, or shorten an odd tile >=5 by two while keeping its color.

Inverse symbols 1 and 3 prepend a unit or red 3-tile. Inverse symbol 2 examines the first tile of residual length n-2>=1: a unit becomes a blue 3-tile, and an odd tile is lengthened by two with its color unchanged. These are mutually inverse. Encoding the run word and decoding the clock into colored tiles is the promised explicit bijection. It uses no Hamilton path counter, no real-root hypothesis, and no equality of two precomputed counts. A deque implementation consumes or modifies only the leading entries; it is linear in n.

It follows directly that both objects have recurrence f_n=f_(n-1)+f_(n-2)+f_(n-3) for n>=3, initial 1,1,1. The clock must stop with residual <=2; unrestricted compositions of n into 1,2,3 have different initial values.

For any induced set S, partition S into maximal runs of consecutive original indices. Across gaps all arcs are from higher run to lower run. The Hamilton path therefore visits those runs in that order, with arbitrary internal Hamilton paths; no cycle crosses any gap. Apply the bijection independently to each run. This is a simultaneous exact induced-card proof of the OCF identity for this entire hereditary family, not an unrestricted OCF or Chan–Pak coverage result.

## 3. Full fugacity and two necessary historical corrections

The count of k disjoint odd intervals on n sites (uncolored) has generating function in t

  sum_n d_(n,k)t^n = t^(3k)/((1-t)^(k+1)(1-t²)^k).

Indeed the k interval excess lengths are 2j_i and the k+1 spaces have arbitrary nonnegative length. For k>=1 this gives the explicit integer sum
d_(n,k) = sum_{j=0}^{floor((n-3k)/2)} binom(j+k-1,k-1) binom(n-2k-2j,k).
d_(n,0)=1. The complete bivariate rational function is
sum_n P_n(x)t^n = (1-t²)/(1-t-t²+(1-x)t³).
(The first coefficient binom counts excess allocations and the second counts the spaces.) The generic n>=3 recurrence is P_n=P_(n-1)+P_(n-2)+(x-1)P_(n-3). In particular the Tribonacci constant is the root of the recurrence only after x=2 specialization; it need not be an eigenvalue of a finite integer port matrix.

The interval conflict graph is perfect, but is NOT always claw-free: at n=9 use [0,8] as center and [0,2],[3,5],[6,8] as three leaves. This is sharp, as three disjoint odd cycles need at least nine vertices. Hence the source's blanket use of the claw-free real-root theorem is invalid even on T_full. This does not assert that its independence polynomial actually has nonreal roots. Euclid's recent [27-site forbidden-deck proof](https://github.com/eliottcassidy2000/each-problem/commit/d72b2ae6dd39c9715a8d25b4d3a5e314e408ed45) independently audits the triangle criterion and places this same shortest-path-shaped nine-site example in the general localization.

A clique separator K between A and B with no cross edges does not give I(G)=I(A+K)I(B+K)/I(K). Its exact transfer is I(A)I(B)+sum_{v in K} x I(A-N(v))I(B-N(v)) (weighted variant uses each v's weight). For the three-vertex path with its center as separator, the correct 1+3x+x² differs from (1+2x)²/(1+x). This explains why the literal state clock above is useful and the unmarked scalar division cannot generalize it.

## 4. Independent exact replay

Enumerated every legal run composition and every two-colored packing for n=0,...,19. For each side the decoder was checked against its encoder; every clock was unique within its side and the two sets agreed. 203,804 objects total, with final counts 7,473,13,745,25,281,46,499 for n=16...19. Separately computed literal Hamilton endpoint subset DP on all 2,047 nonempty named cards of T_11, matching the product of the run counts. These replays are finite tests of the two explicit inverses, not their proof.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Jacobsthal path vs cycle](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [physical diagonal register](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). Ramanujan's parity-sensitive coupled SCC renewal mixture keeps its largest even step separate; likewise the clock here has a residual terminal state, not the unrestricted composition grammar.
