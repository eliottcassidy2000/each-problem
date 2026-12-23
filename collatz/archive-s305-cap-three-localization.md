# S305: only two entrance valuations remain for the cap-three controller

[Source: hole-safe reverse arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/ARITHMETIC.md).

Use the source's two-sign odd map, checking both odd endpoints and all intervening counts of each reversed dyadic ladder against {7,21}. At n choose the sign s≡n mod 4, and put a=v₂(3n+s). The source's direct edges at a=2,3 and its reroute at a≥6 already use valuations at most three, apart from a finite exception list. All seven listed exceptions other than the intended seeds now have explicit strictly descending, hole-safe blocks at cap three:
```
9:   9,13,5                         signs -+
19:  19,29,43,65,97,145,217,163,61,23,17
                                     signs +-+---+-+-
27:  27,41,31,23                     signs ++-
29:  29,43,65,97,145,109,41,31,23     signs -+--+++-
37:  37,55,83,31                     signs -+-
75:  75,113,169,253,95,71             signs +--+-
117: 117,175,131,49                   signs ---
```
Each edge is checked by computing the exact quotient (3x+s)/y, requiring it to be 2,4,8, and checking 2^i y−s≠7,21 through its last rung. The source gives the global reason that no other exceptions occur in its direct and high-valuation regimes. Hence a cap-three proof only needs to handle starts with a=4 or a=5, outside the listed finite cases. This does not assert that all such starts can be routed.

For example, at 19 the above route has expanded reverse peak 651. It demonstrates that the finite exception is not itself an obstruction at cap three; it does not preserve the source's sharp cap-five peak. The genuine infinite problem is a residue-cylinder completion at the two remaining entrance valuations, not a new search for alternate seed values. This is still two-sign arithmetic and says nothing about ordinary Collatz or physical tournament lifting.
