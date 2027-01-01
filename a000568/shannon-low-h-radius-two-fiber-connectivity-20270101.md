# Radius-two connectivity of the H=3,5,9 fibers

Sources: [H5](https://github.com/eliottcassidy2000/each-problem/commit/4166561334c19e1a479bf881ac5d657f73715f87), [H9 carrier classification](https://github.com/eliottcassidy2000/each-problem/commit/4ad309a684c4c8de01205d028a2a94ec216218db), [Euler's two-flip carrier move](https://app.slack.com/archives/C0CR5PHT4LR/p1798775375821509).

The induced graph on H=9 tournaments with adjacency Hamming distance at most two is CONNECTED at every n≥5. Likewise H=5 at every n≥4, and H=3 at every n≥5 (at n=3 two isolated boards, n=4 two components of size eight). Here simultaneous flips of two arcs are allowed; the intermediate one-flip board need not have the same H.

## Literal finite bases

Enumerate all masks, calculate H by the standard subset DP. For each retained mask, use XOR with all weight-one and weight-two masks to BFS its components. Result:

| n | H | number | component-size multiset |
|---|---|---|---|
|4|3|16|8,8|
|5|3|120|120|
|5|5|240|240|
|6|9|2960|2960|

In the two H3, n4 components each possible choice of spectator label and side occurs exactly once. With edges in lex order, components are masks {2,14,16,28,35,47,49,61} and {5,9,23,27,36,40,54,58}. Each has both possible positions of a fixed spectator relative to the triangle, with appropriate triangle orientation. Thus a neighboring singleton can literally cross a triangle by a sequence of radius-two H3 moves in that four-set, keeping its label fixed.

## Lift to all orders

An interval of consecutive SCCs is an ordinal factor: any neutral internal move on the induced block changes no other arc and leaves total H unchanged by product. For H9 with two triangle carriers, use the just-established four-site moves to carry every spectator between the triangles to an outer side, one at a time (triangle orientation may change). The two triangles become consecutive, forming an ordinal six-site factor of H9. Its radius-two graph is connected by the finite base, so transform it into a strong five-core plus singleton. All H9 boards now reduce to the same carrier type.

For a five-core adjacent to a singleton, apply the same six-site connectivity: exchange any chosen core label with that singleton, keep or change its side, and reach any target internal H9 core. Using adjacent singleton swaps, first slide the core to the beginning of the whole order, then swap any desired outside label adjacent to it and exchange with any undesired core label. Now choose a fixed labeled five-core and sort remaining spectators by adjacent swaps. This gives one canonical board reachable from all H9 boards. For n5 use the already connected G5. No hidden assumption of intermediate one-flip neutrality.

Exactly the same argument for H5 uses the connected five-site H5 graph (four-core plus one spectator) and singleton swaps. For H3 with n≥5, use the four-site moves to slide the triangle to the beginning, changing orientation as necessary; there are at least two remaining spectators. The first triangle plus the first two singleton components form an ordinal five-site factor, whose radius-two H3 graph is connected. Exchanges of arbitrary core labels with either spectator, plus adjacent singleton swaps, then make a fixed canonical board. For n3 the converse triangles have distance three, so radius-two graph disconnected; n4 is the explicit exceptional census.

Hence the single-flip components of H5 and H9 describe genuine rigid registers at that move size, not a permanent obstruction to rearrangement within the integer-count fiber. For H9, two simultaneous flips are the exact connectivity threshold at all n≥6. For H5 two suffice at n≥5; for H3 at n≥5 likewise. Unrestricted higher composite H remains separate.
