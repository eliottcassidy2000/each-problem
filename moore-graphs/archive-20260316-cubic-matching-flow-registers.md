# One matching, three colors, and a two-flow read different conditions

[Archive source](https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99).

A perfect matching in a cubic graph leaves a 2-factor, not a 2-edge-coloring of the original graph (three incident edges already demand three colors). For a fixed perfect matching M, its complement is 2-edge-colorable iff every component is even. If so, alternate two colors in each complement cycle and use the third for M; if not, no 3-edge-coloring can have M as a prescribed color class. With M valid, there are exactly 2^c ways to choose the two remaining named color classes, where c is the number of complement cycles. Consequently the number of labeled 3-edge-colorings is the sum of 2^c over all perfect matchings with even complements, each coloring counted once by its prescribed third color.

A nowhere-zero Z/2 flow instead requires every vertex to have even degree (all edge labels must be the same nonzero element). Thus it never exists on a nonempty cubic graph. This separates the matching, coloring and flow registers even in the success cases; numerical adjacency of their parameter values does not make their obstructions interchangeable.
