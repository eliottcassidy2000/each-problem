# Transfer 399 — S51e: exact Hamilton-path gain for surgical bad-triple flips

Source [S51e Rédei telescope](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e); its attempted telescoping proof of ≤3 was invalid, but the exact bad-triple flip proved in [transfer397](https://github.com/eliottcassidy2000/each-problem/commit/50a6599dd415d9abb2ca01f4286ed400d54117eb) yields a useful all-order Hamilton-count law instead.

Assume H1(T)=0, three bad vertices a→b→c,a→c; put X=V−{a,b,c}, T' the outer flip c→a. The glued cochain identity implies that every outside x has exactly one of four orientation types:
 I: x→a,c and b→x.
 J: a,c→x and x→b.
 K1: c→x→a and b→x.
 K2: c→x→a and x→b.
There is no outside x with a→x→c; when the outer orientations agree, the middle orientation must be opposite to them (otherwise the three child triangle reads all vanish). The nonstrong-overlap case has only I,J, with both nonempty. Surgical flip means K=K1∪K2 empty.

## Exact gain when surgical
For K empty, let H(X) be the Hamilton path count of the induced tournament on X. Then
 H(T')−H(T) = sum_{P∈HP(X)} (2 + #{consecutive positions in P of the same type I or J}).
In particular
  2H(X) ≤ H(T')−H(T) ≤ (|X|+1)H(X),
so the flip strictly increases H. The equality is exact, not an expectation.

Proof: all paths avoiding the modified arc persist. Paths containing a→c in T have b elsewhere (b cannot precede a or follow c). Swap the adjacent block a,c to c,a; since a,c have identical outside incidences, this is a bijection to T' paths containing c→a with b not immediately adjacent. The unmatched new paths therefore contain exactly one of the blocks b,c,a and c,a,b. Delete the whole triple from each, leaving a Hamilton path on X: both ends of block b,c,a may attach to type J (and only J), and both ends of c,a,b may attach to type I (and only I). Every endpoint slot has exactly one legal block, and each interior slot has exactly one iff its adjacent vertices have the same type. This gives the formula and its bounds. No term comes from an artificial path on the contracted graph.

## Complete non-surgical local balance
For K nonempty the same swap maps new c,a paths with b nonadjacent injectively into the old a,c paths. Its image contains exactly those whose predecessor if present is I and successor if present J. The old pair's allowable predecessor is I∪K and successor J∪K (neither can be b), so the lost term L is exactly the set of old a,c-block paths with at least one K endpoint contact. The new exceptional block b,c,a has allowable predecessors J∪K2 and successors J; c,a,b has predecessors I and successors I∪K1. The exceptional term E counts these two block insertions along HP(X), with the endpoint conditions omitted when no adjacent vertex exists. Thus ΔH=E−L exactly, and no general positivity follows. L can itself be counted by inserting a,c into HP(T[B excluded except b]) with the indicated contact condition. Named boundary positions matter, as in the old Rédei telescope objection.

Finite replay through all n5/n6 boards with three bad vertices yields:
 n5: t=0, H13→15 (120 boards).
 n6: t=0, H33→41 (1440), H37→41 (1440);
      t=1, H43→41 (1440).
This follows from direct subset-endpoint DP, independent of the new formula. In particular the mask344 non-surgical witness really decreases H despite gaining H1.

## Endpoint bias, invariant version
If a tournament with H1=0 has at least two bad vertices, it must be strong: otherwise deleting a vertex can leave a strong tournament only by deleting the unique site outside its sole large SCC, giving at most one bad vertex. For any bad v in such a parent, T−v has a primitive live cycle and hence a Hamilton cycle (by live-cycle extension, transfer388). Break any primitive Hamilton cycle in T−v at any neighbor of v: v can be the first vertex when it beats the chosen start, or last when it receives from the chosen end. Thus a bad vertex can occur at either endpoint of a Hamilton path, and the respective endpoint counts are ≥ d^+(v) and d^−(v) times the number of primitive Hamilton cycles of T−v. This explains what can be said invariantly, rather than treating the algorithmic greedy insertion bias as a uniform path distribution.

Roots: [S51e Rédei telescope failure](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e), [S51 flip criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), [class-preserving live insertion](https://github.com/eliottcassidy2000/each-problem/commit/bb00d6f28a4bd304f6343dd98e134a4fed5c6518). Compare historical endpoint/port Hamilton profiles: this formula is a joint physical contact count, not an all-target Chan–Pak theorem. 
