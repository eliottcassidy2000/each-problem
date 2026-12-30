# Narrow–Pack–Sort: field-tagged state transport saves one more exponent

This follows the [reduced Narrow exponent](https://github.com/eliottcassidy2000/each-problem/commit/937e7370773e27e373cc52005547bbf80fc4b178) and the [quadratic one-tag specialization](https://github.com/eliottcassidy2000/each-problem/commit/a40dbd90f2806d411f1743c43a7dc366bcd4cfe9), pinned to constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. It is a source-level simulator, not a compiled patch. The value correspondence uses the same Surface and Pieces hypotheses as the source.

## Two separate widths

In Division/Defs, s=17(k+2), d=a+69(k+2)+1 and hb=d(s+1), with a=2h. At the new schedule k=4tC+3, h=16^t, this gives hb=O_C(h log h), not merely O(h²). The proof of RibbonCutting/System.Large.port_lt uses two fixed-depth pairings of fields of width hb or O(h) (and one side bit). Reusing the same bound before replacing hb by h² gives literal port width O_C(h log h). The physical rank/key field is within this actual width; the padded item identifier is not routed. Spread adds only O(log V) bits.

Packing/State has six fields, of which fields 2 and 3 are the packed up/down registers. By the previous specialization each decomposes into h literal counter digits of width 4h+2 with no carry. The other fields individually have width O_C(h log h): the packed prefix length has O(h) bits, the rank field the port bound above, and truncated residuals one counter digit. Thus the same state has 2h+4 named coordinates, each O_C(h log h) bits. Do not bundle them into one routed number.

## One tag per named coordinate

Keep the original arithmetic update, canonical states, final counter comparisons, the ordered placement, and all even physical words. For each state coordinate j and target node i use the distinct odd tag
    2*(v + 2^T*(j + L*i)) + 1
where L=2h+4 and T bounds the width of one coordinate. At node i send each next-state coordinate using the cyclic successor as target and receive each current coordinate with target i. Equality of the odd multisets is then equivalent to literal fieldwise recurrence: odd/even separates the physical words, and the mixed radix recovers the node and coordinate, so no comparison of unnamed coordinate marginals occurs. Conversely the recurrence implies equality of the odd tags. Decode the old packed states before computing updates; validity checks retain canonical digit bounds. Malformed guesses may be capped as in the earlier one-tag refinement but must still fail the canonical range check. No new choices of state witnesses are introduced.

There are at most 3V original slots per node in the previous specialization; replacing one tag by L tags takes at most 3V+L slots. Since V=h^B with B>=4, both bags still fit the same 4V padding eventually. The common word width is now O_C(h log h) including the node and coordinate labels. With H=h+log₂(4V) and the existing Batcher row bound H(H+1)+2, this gives
    w = O_C(V h³ log h).
The integer eventual neighbor-width exponent is **B+4**, not B+5. With B=max(4,69C+1), this is **69C+5 for C>=1**, and 8 for C=0. The power savings do not alter B itself or imply a claim at finite h. State arithmetic may still manipulate the old wide registers locally; only the cross-node traffic is split.

Pinned inputs: Division/Defs.lean, RibbonCutting/System.lean and Main.lean, Packing/State.lean and Words.lean, SortingNetworks/Main.lean under GaussianModel/Foundations/PlanarCrossing.
