# Exact physical alpha tuples at Hamilton count 23

Source: [oracle S3](https://github.com/eliottcassidy2000/math/commit/6ba6f2d834de87316592675b8f201a1044029293), which lists four arithmetic candidates. The exact all-order physical list is (alpha_1,alpha_2)=(11,0) or (9,1), with higher alpha zero.

## All-length return-path strengthening
Let disjoint directed triangles A,B in a tournament be joined uniformly A->B and belong to the same strong component. A shortest path from B to A of length l>=2 has internal vertices in neither shore. Write its initial b and terminal a. Independently choose a directed path of i=1,2,3 vertices within A beginning at a, and a directed path of j=1,2,3 vertices within B ending at b. Join these via the uniform A->B arc and the fixed B-to-A path. The resulting simple directed cycle has length l-1+i+j, and different (i,j) give different vertex counts on the two named shores. Thus at least four mixed odd cycles appear (five for even l), besides A and B.

If l>=3, the first two and last two internal vertices yield the two additional directed triangles confined to one shore plus the indicated path vertices, as in [S2](https://github.com/eliottcassidy2000/each-problem/commit/6c077198661d2919a2c645a66b9099d0bba388db). These are distinct from the mixed cycles and from each other. Consequently C=alpha_1>=8 and Q=alpha_2>=3.

If l=2, the intermediate x has x->a and b->x. If orientations to both shores are mixed, x creates at least one directed triangle on each shore and Q>=3; therefore C>=2+5+2=9. Otherwise x uniformly dominates A or is uniformly dominated by B. Each of the five mixed path lengths then allows three distinct choices at the uniform shore, so C>=17. This gives the following general bounds:
```
uniform disjoint triangles in one SCC => C>=8;
if additionally Q<=2 => C>=17.
```

## Eliminate the two extra H23 candidates
H=23 is prime, so its odd cycles lie in one nontrivial SCC. Higher alpha are zero since H<27. The S3 arithmetic list is (11,0),(9,1),(7,2),(5,3).

For Q>0 there are disjoint directed triangles (take one triangle from each disjoint odd cycle). The 512 cross-orientation bank computed in S2 shows that a nonuniform pair has C>=6, with C=6 only when Q=1; the next possible C is 9. Therefore (5,3) can only have a uniform pair, impossible by the new C>=8 bound. A (7,2) tuple either has a uniform pair (impossible by C>=17 when Q<=2) or a nonuniform six-board with (6,1). The exact local seven-board extension bank of S2 shows any mixed additional vertex makes C>=9. If every outside vertex is uniform towards this six-board, and all are in the same SCC, any return from outside to the board requires a directed edge from a dominated vertex to a dominating one, yielding six additional triangles. Thus C=7 is impossible here as well.

## Actual realizations
For order 6, orient lexicographically ordered pairs i<j forward unless the corresponding bit in integer mask is 1, then reverse. Mask 24 gives (11,0), mask 81 gives (9,1), by literal directed-cycle DFS with minimum-label start and disjoint support test. In each case H=23. Singletons can be inserted in the SCC order to obtain every larger order. This is a complete alpha-tuple classification, not a claim of exhaustive isomorphism-class census.

## Crosswalk
- [Oracle S2 named return obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6c077198661d2919a2c645a66b9099d0bba388db): previously only Q<=2 required the long return split; now all return lengths contribute a literal 4/5 mixed cycle bank.
- [S470 marked three-runner phase switch](https://github.com/eliottcassidy2000/each-problem/commit/56f76e3084b909d03824b017102f9b934ce48221): the endpoint identity matters in both constructions, rather than a scalar union count.
- [Archive winding-sheet window rule](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c): the set of marks may support different winding paths; here different side lengths explicitly produce distinct cycles.
- [Peer pair-degree collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) highlights why actual support intersections are needed rather than only degree-pair averages.

Scope: all-order H23 tuple classification in ordinary tournament cycle packs. No Lean replay and no full H-spectrum result.
