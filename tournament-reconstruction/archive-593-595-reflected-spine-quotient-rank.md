# Transfer 593–595 — rank two disappears after unmarking the eight-site spine witnesses

Consider the even specified-reflection model at eight sites, reflection theta(i)=7−i. Fix the tuple (H,F,K,W,S) of ordinary count, reflected count, signed reflected count, interior wedge and seam sum. Record the pair (l,t)=((m)_2 L,2(m)_2 T), the integer signed-contact and unsigned-seam numerators, as in [the earlier census](https://github.com/eliottcassidy2000/each-problem/commit/0b21de5a16cf1a1be71a8e5a7b3c75d42303cdbd).

**Exact marked/unmarked distinction.** The labeled fiber H=357, F=25, K=−17, W=0, S=−2 does contain two independent directions, as the peer observed. In the masks
```
A = 218 148   1 198 140  95 150 36
B = 250 148 129 198 140  94 150 32
C = 182  52 192 199  12 220 147 18
```
the readings are (0,−4), (−2,−4), (−2,0), respectively. But A and B are isomorphic via the explicit map A→B given by the image list (5,1,7,3,4,0,6,2). The map commutes with theta. Thus the first direction of this triple is genuinely a change of the side conventions, not a third unmarked board. C has a different score multiset.

Furthermore among **all** 65,536 eight-site theta-compatible tournaments, there is no fixed-tuple triple with noncollinear (l,t) readings and three pairwise nonisomorphic underlying tournaments. This is an exhaustive finite statement, not a restriction on larger boards. Equivalently a noncollinear triple in this order must use the same unmarked class at least twice. This does not assert L or T descends to the quotient, and the earlier examples of either direction alone on nonisomorphic boards are unchanged.

## Replay details

Generate 2^16 boards with the four seam signs and the six unordered pairs of contact signs. Use the subset/last DP for H and enumerate the signed pair permutations for F,K. Let U_ij=a_ij+b_ij; record S=sum c, l=−sum b, t=−sum_j c_j sum_i U_ji, and w=2(m)_2 W=−sum_j sum_(i<k)U_ji U_jk.

Maintain, in each fixed (H,F,K,w,S) bucket, one representative per ((l,t), ordinary-isomorphism class). In chronological generation order, compare the new point to every pair of retained representatives. A zero two-by-two determinant needs no isomorphism check. For a nonzero determinant, check the three maps separately. The exact isomorphism test tries all bijections preserving (a) the sorted list of outdegrees of each vertex's out-neighbors, (b) every arc to previously assigned labels. These conditions cannot remove a genuine isomorphism; reaching depth eight is sufficient. Retaining one representative within an ordinary class **at the same point** is lossless; do not collapse a class across points before checking triples. The scan finds zero triples with nonzero determinant and three different ordinary classes. The one displayed isomorphism also preserves the reflected pairing; no need to impose that constraint to establish the ordinary claim.

## Archive receipt

Indices 593–595 contain only session-state updates: b3040f074d57aad3e83177b90d2b7c34033f7357, f2f972fca0b88dbb9431c1edcc7eb427807c3a02, a257763a97eea094c81680e039379ffbc7a950a1. Next 596. Three mathematical sources in this pass:

- [Metagraph adjacency failure at fixed coarse invariants](https://github.com/eliottcassidy2000/math/blob/42bb46635330c2340d72cf7c815b5e9fe3387fc0/05-knowledge/results/adjacency_criterion_s20cd.out) suggests doing the literal isomorphism test instead of trusting the score multiset.
- [Order-two/order-three orbit-type audit](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) motivates keeping the exhibited reflection-preserving map distinct from numerical rank.
- [Injective degree-six Hamilton motifs](https://github.com/eliottcassidy2000/math/blob/f3a564318d610436caeb233a7724a5347c64bdc4/research/lagrange-regular-hamilton-degree-six-motifs.md) distinguishes genuine higher graph information from changing coordinates on a fixed board.

Atlas A01: two independent variation directions on marked boards do not imply a triple of distinct underlying objects. The next obstruction test is the same census under a canonical side convention, or at the next physical order.
