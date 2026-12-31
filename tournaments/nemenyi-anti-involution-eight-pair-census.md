# Eight-pair extension: disjoint 5+3 and 7+1 centralizers

Starting from the exact [colored half-board model](https://github.com/eliottcassidy2000/each-problem/commit/0af7909705fbf3021aef6e479726abb82537a432) and [seven-pair extension](https://github.com/eliottcassidy2000/each-problem/commit/9e819b4ffa669bfad82c1a9005b928acb1db64fe), independently also obtained in [Shannon's subgroup-mark table](https://github.com/eliottcassidy2000/each-problem/commit/37b133123ae04dc6a78c2f00c809893bc39584f9), the eighth pair creates precisely one new centralizer order, 15.

An odd group on eight points has orbit sizes among 1,3,5,7. On an actual transitive orbit length 7 its image is C7 or C7:C3 by the preceding theorem. On a five-orbit it must have order5 (no order15 on five sites), and on a triple orbit it is C3. The action embeds in the product of these orbit-restriction groups. Consequently the possible centralizer orders are 1,3,5,7,9,15,21. In particular the order15 group acts on a disjoint quintuple and triple, and is the full direct product of the two rotations.

Let epsilon be the optional fixed vertex bit. At m=8:
- N7=40*4^epsilon, N21=8*4^epsilon. Seven-site transitive charts from the preceding proof have 10 and 2 classes without vertex bits; the extra singleton has two free cross bits (direction and graph), and the optional vertex colors are independent on the two orbits.
- N15=32*4^epsilon. The five-site transitive colored rotation charts have four classes (from m=5), the triple rotation charts two, with two cross bits; optional vertex colors independent on both orbits. No larger centralizer arises with these orbit sizes.
- N9=4096*16^epsilon. Choose the six moved vertices in 28 ways, split into 10 unordered triples; the subgroup C3×C3 has 8 unordered-edge orbits and 4 vertex orbits. No group larger than order9 contains it: its two remaining fixed sites cannot furnish another odd orbit, and any larger group with orbit of size5 or7 has no factor9. Thus multiply 280*4^8*2^(4epsilon) by 9/8!.
- Order-five permutation type (5,1,1,1): 1344 permutations, eight edge orbits, four vertex orbits. Hence (4/5)N5+(4/15)N15=1344*4^8*2^(4epsilon)/40320.
- Order-three permutation types (3,1,1,1,1,1) and (3,3,1,1): 112 and 1120 respectively, with sixteen and ten edge orbits, six and four vertex orbits. Hence (2/3)N3+(8/9)N9+(2/15)N15+(14/21)N21=(112*4^16*2^(6epsilon)+1120*4^10*2^(4epsilon))/40320.

Exact class counts:
| n | N3 | N5 | N7 | N9 | N15 | N21 | long total |
|16|17933912|2720|40|4096|32|8|17940808|
|17|1145936224|43648|160|65536|128|32|1146045728|

The order15 sector really requires the disjoint 5+3 orbit bank; it is not a 15-cycle. This is a finite symmetry product model of 3 and 5, not a Moore-geometric identification. No full tournament enumeration is used.
