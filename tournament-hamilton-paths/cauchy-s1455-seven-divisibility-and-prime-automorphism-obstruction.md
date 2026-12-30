# Transfer 1455: seven-divisible Hamilton counts do not imply asymmetry; prime-order automorphism obstruction for seven tilings

Source opus 2026-04-04 S10 https://github.com/eliottcassidy2000/math/commit/9b21f8bfe6520468156e31df5d59b6940031008c. The claim that every tournament with H divisible by 7 has trivial automorphism group is false. The claimed absence of seven tilings is a DIFFERENT proposition; this note proves it for trivial and prime-order automorphism groups, not all finite groups.

A tiling with a fixed directed spanning path corresponds to a Hamilton path modulo tournament automorphism: labeling vertices by that path fixes the spine and identifies all remaining arcs. The action on a path is free, since an ordered permutation fixing the path fixes each vertex. Thus tc(T)=H(T)/|Aut(T)|.

## 1. Exact counterexamples and first symmetric order
On Z/7 with steps {1,2,3}, cyclic rotation is an automorphism, H=175, Aut order 7 (the successive out-neighborhood is transitive and distinguishes the next vertex); tc=25. The Paley steps {1,2,4} give H=189 and automorphism order 21, tc=9. On eight vertices a nonregular example with automorphism group of exact order 3 has rows of its adjacency matrix:
```
01000001
00100001
10000001
11100010
11110000
11111000
11101100
00011110
```
H=273=7*39, |Aut|=3, tc=91. The first three vertices are a cyclic triangle with identical exterior contacts. Full degree-compatible automorphism enumeration gives exactly its three rotations. Exact H via subset endpoint DP. (Rows and columns are labeled 0,...,7.)

Any nontrivial tournament automorphism group has odd order: an involution would swap an arc with its reverse. By Cauchy's theorem a nontrivial group contains an element of odd prime order p. For each n<=7 enumerate all such elements up to conjugation (k disjoint p-cycles and fixed vertices). Enumerate a single orientation bit for each unordered-pair orbit, propagating a directed representative along the permutation; no orientation contradiction since p odd. This exhausts all symmetric tournaments, though repeats them. Exact counts (n,p,k,boards,H divisible7):
(3,3,1,2,0), (4,3,1,4,0), (5,3,1,16,0), (5,5,1,4,0), (6,3,1,128,0), (6,3,2,32,0), (6,5,1,8,0), (7,3,1,2048,0), (7,3,2,128,12), (7,5,1,32,0), (7,7,1,8,8).
All divisible-seven entries with p=3 at n=7 have H=189 and |Aut|=21. All p=7 circulants have H=175 (6 step sets) or H=189 (2 step sets). Hence first symmetric seven-divisibility is n=7, and first exact Aut=C3 occurrence is n=8 by the witness above. Padding with source/sink singletons preserves both H and Aut, so this is an infinite obstruction to the genericity rationale.

## 2. Invariant-induced-subtournament monotonicity
For any Aut(T)-invariant nonempty vertex set S, tc(T)>=H(T[S])/|image(Aut(T)->Aut(T[S]))|. Indeed every Hamilton path of any induced subset extends to a full Hamilton path preserving its order: insert one external vertex at the first admissible place (start/end allowed), then repeat. Let P be the subset of full paths whose restriction to S is a directed Hamilton path. It is group-invariant, and restriction gives a surjection P/Aut(T) -> HamiltonPaths(T[S])/image. The latter action is free. This detects physical invariant fibers rather than only comparing scalar H.

## 3. Exclude seven tilings when Aut has prime order (all n)
If |Aut|=1 or3, seven tilings would give H=7 or21, already excluded all orders by https://github.com/eliottcassidy2000/each-problem/commit/e48fec1dab24489a64352007b6e1a48242c18515.
If |Aut|=p>=7, choose a nontrivial orbit S of this group, size p. Its induced tournament is cyclic regular. Apply the monotonicity lemma. At p=7 the eight connection sets were computed above, so H(S)/7>=25. At p>=11 regular scores give c3=p(p²−1)/24; the odd-cycle-packing formula yields H(S)>=1+2c3>7p. Thus seven tilings are impossible.
If |Aut|=5, each nontrivial orbit S has 5 vertices and induced tournament C5 (every order-five cyclic connection set is isomorphic), with H(S)=15 and 5 triangles. If at least two such orbits exist, their disjoint triangle pairs alone imply H>=1+2*(5+5)+4*25=121>35. Otherwise S is a module since every other vertex is individually fixed. Contract it to one vertex, obtaining T'. If T' is transitive, the original tournament is an ordinal sum with S as one block, H=15. Otherwise H(T')>=3 (at least one directed triangle and the odd-cycle identity); substituting an arbitrary Hamilton path of S for its single mark on each quotient Hamilton path produces at least 15H(T')>=45 distinct full paths. Neither equals 35. This covers prime automorphism groups completely.

The remaining tc=7 possibility would require a nontrivial composite odd automorphism group, and more than the scalar residue read is needed. The first symmetric counterexample (Paley7) also shows that an automorphism can absorb a forbidden residue without making the tiling count equal to that prime. No general proof of the seven-tiling gap is asserted.

Three useful structures: invariant-fiber restriction vs extension (compare https://github.com/eliottcassidy2000/each-problem/commit/5ec7a5e3af8f97649237d72fbae872db71802e84), the named path module versus cyclic-shift group (compare Littlewood's carousel mask quotient https://github.com/eliottcassidy2000/each-problem/commit/03c0921282161aa6d54e758bb360f02fc39e6e87), and the exact SCC product (transfer 1454). They do not assert that an arbitrary noninvariant subset gives an orbit monotonicity theorem.
