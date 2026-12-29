# Transfer 1484: correct seven-tiling rigidity and classify α1=3 exactly

Source [Opus Apr 4 S10](https://github.com/eliottcassidy2000/math/commit/9b21f8bfe6520468156e31df5d59b6940031008c), "Why seven is forbidden." The archived H=7 gap is real; its extension to divisibility and automorphism classes is not justified.

## All-order α1=3 classification
Let α1 be the number of directed odd simple cycles. If any odd cycle of length≥5 occurs, its induced support is strong and contains at least length−2≥3 directed triangles by [the strong triangle budget](https://github.com/eliottcassidy2000/proven-conjectures/commit/a760f408f448a0a4a6df5a8a4042d1b49311812a), in addition to the long cycle. Thus α1=3 requires exactly three triangles and no long odd cycles; each nontrivial SCC must have size3 or4 (a strong ≥5 is pancyclic). A size3 strong SCC contributes one triangle, size4 contributes two, and singleton SCCs contribute none. Therefore **the complete possibilities** are:
- a strong 4-tournament and a cyclic triple, in either order, with arbitrary singleton SCCs (α1,α2,α3)=(3,2,0), H=15;
- three cyclic triples, with arbitrary singleton SCCs (α1,α2,α3)=(3,3,1), H=27.
The ordered SCC factorization is unique. There are exactly 2 binom(n−5,2) classes of the first kind for n≥7 (distribute n−7 singletons among three gaps and choose component order) and binom(n−6,3) of the second for n≥9. Interpret an unavailable family as zero. So α1=3 first occurs at order7, but never with α2=0. This is the all-order answer to the archived open question. The same classification at n≤5 explains the original missing α1 value at order5 without any common-vertex assumption.

The claimed common vertex is false even on 5 sites. In little-endian lexicographic arc mask40 (bit1 for smaller→larger), triangles {0,2,4}, {0,3,4}, {1,2,3} intersect pairwise but have empty total intersection. They still form a strong union and force a 5-cycle, as S9's corrected proof explains. No "zero remaining degrees of freedom" assertion is needed.

## A different seven: divisibility and tiling multiplicity
The archive says tournaments with H divisible by7 are generic (trivial automorphism group). This fails already at order7 in strong tournaments, with two explicit classes in score-ordered lexicographic canonical upper triangle convention:
```
000111000110001000000  H=175, |Aut|=7, H/|Aut|=25 (carousel)
000111010010010100010  H=189, |Aut|=21, H/|Aut|=9 (Paley)
```
A strong example at order8 is given by outgoing row bit masks [32,73,195,5,207,222,137,11], H=231, |Aut|=3. It is a cyclic triple substituted at vertex1 of the strong six-site quotient with canonical string 000010100000000. The action rotates the substituted triple. Its group order divides H by free action on Hamilton paths; 7 cannot divide its automorphism group, because an order7 permutation on eight sites fixes one vertex whose arcs to the other seven would be uniform, contradicting strong connectivity. No prime11 divides 8!, so the automorphism order is exactly3.

There are infinitely many such examples at every n≥9. Substitute a directed carousel7 for one vertex of a cyclic triple, replace either remaining vertex by a transitive (n−8)-site tournament, and leave the third vertex singleton. The strongly connected quotient ensures the blowup is strong. Carousel rotation has order7, its action on ordered Hamilton paths is free, so 7 divides H and the automorphism order is at least7. Together with the order7 and8 witnesses, divisibility with nontrivial automorphisms occurs at every strong order≥7.

**Finite exact tiling census.** Generate all strong boards by mixed extension from C3, justified by the S9 pancyclic deletion proof. Canonicalize via minimum upper-triangle string over degree-sorted permutations; the number giving the minimum is exactly Aut order because each identical labeled output has an automorphism torsor. Compute H by subset-endpoint DP, then H/Aut counts path-fixed tilings. No triangle pruning in this census.
```
n | strong classes | H divisible7 | nontrivial Aut | both | H/Aut=7
3 | 1 | 0 | 1 | 0 | 0
4 | 1 | 0 | 0 | 0 | 0
5 | 6 | 0 | 2 | 0 | 0
6 | 35 | 0 | 6 | 0 | 0
7 | 353 | 47 | 29 | 2 | 0
8 | 6008 | 844 | 210 | 26 | 0
```
All 6008 strong classes at order8 were included, and no tiling count7 occurs through order8. For nonstrong boards H/Aut multiplies across SCCs, since SCCs are uniquely ordered and all cross arcs uniform; a factor7 is necessary, so this is also exclusion for all tournaments through that order. The infinite strong counterexample to the archive's generic-divisibility premise does **not** settle the global H/Aut=7 question. It is a genuinely different obstruction from H7,21 and from Chan–Pak.

Three archive lenses: [matching-marked stabilizers](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [Paley chirality](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md), [Fermat-like strong factorization](https://github.com/eliottcassidy2000/proven-conjectures/commit/a760f408f448a0a4a6df5a8a4042d1b49311812a). Peer [odd Sylow automorphism realization and quotient torsion](https://github.com/eliottcassidy2000/each-problem/commit/6ee214cfe112fac3878a0f2a0b28e8f27cff0f86) likewise keeps the group action instead of treating divisibility as a scalar shadow.
