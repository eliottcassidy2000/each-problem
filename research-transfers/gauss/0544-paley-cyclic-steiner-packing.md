# Transfer 544 — the Fano split extends twice, but the 31-point cyclic resolution stops at five

Source [KPS S100](https://github.com/eliottcassidy2000/math/commit/43a4a6c876e0687d570125c7302d87beda08dcdb) proposes a Fano/Pollock/Golay analogy. The literal cyclic triangle system of Paley7 has **14** triples, not seven: it is a disjoint union of two Steiner triple systems (each Fano). We identify the exact difference-orbit criterion for a translation-invariant Steiner triple system inside any prime Paley tournament, and give a sharp five-system packing at 31. No Hamilton forbidden value or Fermat-prime cutoff is inferred.

Let p>3 prime, p≡3 mod4, S=quadratic residues, m=|S|=(p−1)/2, t=(p+1)/4. The directed-triangle supports form a 2-(p,3,t) design: each pair's oriented edge lies in t directed triangles by double regularity. Translation acts freely on triples. Its orbits are specified by oriented zero-sum step necklaces (a,b,c), a,b,c∈S, a+b+c=0. For three distinct steps, each unordered step triple has exactly two necklace orderings up to cyclic rotation, hence two translation orbits of supports. For a repeated step there is only one.

A translation-invariant Steiner triple system is a union of complete translation orbits. Each orbit contributes to a difference class as many times as that step occurs in its necklace, because S is a skew representative of the unordered difference classes. Therefore such a Steiner system is equivalent to a partition of S into unordered zero-sum triples with **three distinct steps**, together with an independent choice of one of the two necklace orderings per triple. This is an exact set-partition criterion. In particular t disjoint translation-invariant Steiner systems would require using every triangle orbit, and cannot exist whenever any repeated-step orbit exists.

When p≡7 mod12, 3 divides m, so choose u∈S of order3. The cosets {a,au,au²} partition S and are zero-sum. Taking all orderings in the first or second orientation gives two disjoint cyclic Steiner systems, for every such p. In p=7 these are the two Fano systems, and they exhaust the triangle design (t=2). At p≡19 mod24, −2∈S, so the repeated-step orbit {a,a,−2a} exists, ruling out a full **translation-invariant** resolution. At p=19 the distinct-step triples are exactly the three cube-root cosets (literal finite check), hence the maximum number of pairwise disjoint translation-invariant Steiner systems is two, not t=5. A non-translation-invariant resolution is not excluded.

## The 31-point obstruction is different: all steps distinct, yet only five systems

At p=31 there are 20 unordered distinct-step zero-sum triples and no repeated-step ones (since −2 is not square). Each has two necklace orderings, giving 40 support orbits and triangle multiplicity t=8.

Label the triples 0,…,19 in this order:
```
[[1,2,28],[1,5,25],[1,10,20],[1,14,16],[2,4,25],[2,9,20],[2,10,19],[4,7,20],[4,8,19],[4,9,18],[5,7,19],[5,8,18],[5,10,16],[7,8,16],[7,10,14],[8,9,14],[9,25,28],[14,20,28],[16,18,28],[18,19,25]]
```
A direct exact-cover recursion (choose the smallest still-uncovered step, append a triple containing it disjoint from the used steps, repeat) gives exactly the following six partitions:
```
[[0,7,12,15,19],[1,5,8,14,18],[1,6,7,15,18],[1,6,9,13,17],[2,4,10,15,18],[3,6,7,11,16]]
```
This finite certificate is easily reproducible using the explicit triple list and no graph-isomorphism choice.

One partition M*={1,6,7,15,18} is the cube-root partition. Each other partition uses exactly two of these five distinguished triples, with pair bank {7,15}, {1,18}, {1,6}, {15,18}, {6,7}. Those five pair edges form a literal C5 on the distinguished triples; each outer partition's remaining three triples occurs only in it. In a packing of these Steiner systems let g be the multiplicity of M*, and x_e the multiplicities of the five outer partitions. The two available oriented support orbits for each step triple mean that at every vertex of this C5,
\[
g+x_{e^-}+x_{e^+}\le2.
\]
If g=0, summing gives Σ x_e≤5, attained by taking each outer partition once. If g=1, the chosen edges form a matching on C5, hence at most two; if g=2 none can be used. Thus the exact maximum number of pairwise disjoint translation-invariant Steiner systems is **five**, not the eight suggested by the uniform pair multiplicity. The construction is real: for each step triple used twice, choose its two opposite necklace orders separately. The obstruction is a pentagon capacity law, not the absence of a Steiner system or a failure of all steps to be distinct.

This gives a concrete 3→5 contrast: the Fano Paley design splits completely into two systems, whereas a larger prime Paley design develops an exact C5 overlap of the step partitions. The gap concerns cyclic resolutions only. No claim is made about arbitrary resolutions or tournament Hamilton counts.

Three archive lenses: [sector-vector realizability](https://github.com/eliottcassidy2000/math/commit/75d9e2967eaf1f310ddc2473719195357bb6c3fb) suggests a capacity vector rather than a scalar count; [oriented A1 weight triple](https://github.com/eliottcassidy2000/math/commit/02ac867f6a319dae0d08b78d6b11842d614a9daf) retains the actual cyclic ordering; [pentagon cap census](https://github.com/eliottcassidy2000/math/commit/5e7b84a7982e739a740982d7db07515920f1dbd7) is another five-cycle constraint where local capacities cannot all be independent. Littlewood's [Paley7 zero-sum ideal](https://github.com/eliottcassidy2000/each-problem/commit/b6769db43510e099c6d97f12f9ad00330e1a4871) uses the same doubling steps but different chain constraints; here the marked zero-sum triples count designs. The natural next test is the cyclic Steiner packing at p=79 or another p≡7 mod24 with no repeated steps: is its obstruction again a small odd-cycle capacity graph?
