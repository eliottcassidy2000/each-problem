# S336 extension: full symmetry and converse inventory of the strong intercyclic strip

Source [S336 all-order classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/INTERCYCLIC_CLASSIFICATION.md) gives 2^(n−3)+n−3 isomorphism classes for n≥6 of strong tournaments with no two disjoint directed triangles. We compute the exact ordinary automorphism and global converse inventories.

## Rigidity and exceptional C3

Every class is rigid except the two B classes, word 1^(n−4)20 and its converse. Each B has automorphism group precisely C3. Proof by cases from the archived classification:

- One-hub classes with unique hub: every automorphism fixes the hub and then fixes every vertex of the remaining transitive tournament. The unique double-hub one-backward-arc class is also rigid: tournament automorphisms have odd order (an involution swaps a pair and reverses its oriented edge), so they fix both elements of the invariant two-hub set, then all vertices by the same transitive deletion.
- Hub-free A_{a,b}, word 1^a 2 1^b: the archived triangle-count invariants identify z and the unordered pair x,y; their mutual oriented arc identifies x and y separately. The deletion of x,y is transitive, hence the automorphism is identity.
- B word 1^(n−4)20, hubs x→y, z letter2 and w final letter0. The three vertices x,z,w have outdegree2 and induce x→z→w→x. Each of them beats y and loses to every vertex in the initial 1-block, so the triple is genuinely homogeneous. Cyclic rotation extends to automorphisms. Every 1-block vertex has outdegree n−2,n−3,...,3, so the first is uniquely maximum when n≥6. Vertex y beats that first vertex and has outdegree n−4. No member of the 1-block beats the first; the triple loses to it. Thus y is the unique vertex of its degree beating the first, even at n=6 where its degree coincides with the triple. Once y is fixed the degree-two triple is an invariant set and the other sites are fixed by their distinct degrees. The only possible action is its cyclic rotation. Converse has the same automorphism group.

Consequently the number of **labelled** strong intercyclic tournaments at order n≥6 is exactly
```
n! (2^(n−3)+n−5+2/3)
= n! (2^(n−3)+n−13/3).
```
The two exceptional classes each contribute n!/3 rather than n!. Their probability in a uniform ordinary class is 2/(2^(n−3)+n−3); in a uniform labelled board it is (2/3)/(2^(n−3)+n−13/3). This gives explicit rare symmetry at every order, rather than asymptotic typical rigidity alone.

## Converse folding

The number B_n of self-converse **ordinary isomorphism classes** in this strip is
```
B_n=1                             (n even),
B_n=2^((n−3)/2)+2                 (n odd).
```
Proof: in a one-hub class, after fixing the unique hub, taking converse reverses the transitive spine and complements its binary cut word. Such a word equals its reverse complement iff its length n−1 is even. Then its first bit is 1, the last is forced 0, and the remaining first-half bits are arbitrary; exactly 2^((n−3)/2) words. For n≥6 none is one of the two duplicate extreme words (those are exchanged by reverse-complement, never fixed individually). The single double-hub class is self-converse by reversing its entire underlying almost-transitive order, adding one for each parity.

For A_{a,b}, taking converse and swapping the two named hubs transforms each digit d by (xbit,ybit)→(1−ybit,1−xbit) while reversing the spine. Digits1 and2 are individually fixed, so converse exchanges a,b. The source proves these two parameters are unique isomorphism invariants. Therefore A_{a,b} is self-converse exactly when a=b, requiring n−3 even. The two B classes are converse partners and distinct by the source degree invariant. This gives the stated total.

In particular the number of converse-merged classes is
```
[2^(n−3)+n−3+B_n]/2.
```
At n=10: 135 ordinary, only one self-converse, 68 merged, two C3 symmetric classes. At n=11: 264 ordinary, 18 self-converse, 141 merged. (These are strip counts, not A000568.) The parity splitting is driven by actual reverse-complement symmetry of the one-hub word, together with the balanced A split, not by a universal mod-eight pattern. Among the hub-free count 1+3·2^(n−3) classes all are rigid, one self-converse exactly at odd n. The two remaining classes at 9·2^(n−4)−3 carry C3 and disappear into one converse pair.

Three archive roots: S336 triangle-transversal language, S273 planted rare nonrigidity, S333 functional marked orbit correction. Fermat's Paley rare stabilizer strata and Kaczynski's prime-core SCC inventory supply complementary examples of arithmetic symmetry correction. This exact subfamily neither enumerates all tournaments nor proves Chan–Pak.
