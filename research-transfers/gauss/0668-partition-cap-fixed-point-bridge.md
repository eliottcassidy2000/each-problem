# Transfer 668 — uniqueness of the 5↔7 alternating partition bridge and complete multiplicity-cutoff fixed points

Source: [Opus S83](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a), HYP-1161–1163. Let p(n) count ordinary partitions and q_r(n) count partitions with each part used at most r times; q_1 is distinct partitions. Work on positive integers.

**Theorem.** Fixed points of q_r are:
- r=1: 1,10;
- r=2: 1,2,4,5;
- r=3: 1,2,3,4;
- r≥4 (including p): 1,2,3.
The fixed points of q_r∘p are:
- r=1: 1,5;
- r=2: 1,2;
- r≥3: 1,2,3.
The reverse composition p∘q_r has the corresponding p-images as its fixed points. In particular 5→7→5 is the only nonconstant positive alternating p/distinct-partition bridge, and no r≥2 has a nonconstant bridge. Neither map or composition has a cycle of period >1.

**Proof.** Increment one largest part of any nonempty partition. The new largest part is unique, allowing inverse by decrement. This injects every q_r(n) into q_r(n+1), for all r including infinity. When r≥2 there is at least one omitted partition at every size m≥4: if m even use (m/2,m/2), and if m odd use ((m−1)/2,(m−1)/2,1). These have repeated largest parts (and multiplicities ≤2). Consequently q_r(n)−n is nondecreasing for n≥3. At r=1 the omitted partition instead has largest two parts consecutive: if m odd use ((m+1)/2,(m−1)/2); if m even ≥6 use (m/2,m/2−1,1). Incrementing the previous largest cannot give two consecutive largest parts because originally that would entail a repeated largest part. Thus q_1(n)−n is nondecreasing for n≥5, and q_1(11)=12>11 forces strict inequality ever after.

The finite table follows from multiplying ∏_{j=1}^{11}(1+z^j+…+z^{rj}) through degree 11:
q_1(n), n=1..11: 1,1,2,2,3,4,5,6,8,10,12.
q_2(n), n=1..6: 1,2,2,4,5,7.
q_3(n), n=1..5: 1,2,3,4,6.
q_4(n), n=1..4: 1,2,3,5.
The omitted-part injections and monotonicity in r give the first classification, including the unrestricted case. Notably the distinct partition map has a separate fixed point at the ten Petersen labels, not at the tournament roots.

For the composite, p(1..7)=1,2,3,5,7,11,15. For every n≥7, p(n)≥2n+1: base 7 is equality and p(n+1)−p(n) equals the number of partitions of n+1 with no 1, at least two (one singleton part and a two-part partition with parts≥2). On the other hand q_1(m)≥1+floor((m−1)/2) by counting its one- and two-part partitions. Therefore q_r(p(n))≥q_1(p(n))≥n+1 for all n≥7 and r≥1. At n=6 already q_1(p(6))=12>6. At n=5 q_1(7)=5, but q_2(7)≥6 (add (3,3,1) to the five distinct partitions); at n=4 q_1(5)=3, q_2(5)=5; the remaining 1,2,3 read immediately from the table. This proves the second classification uniformly over the infinite domain. For reverse composition, x=p(y), y=q_r(x) gives a bijection between fixed-point sets. All maps are monotone; a point that strictly increases or decreases on the first iteration cannot return at any later step. QED.

This puts an actual uniqueness theorem behind S83's numerical bridge, rather than an assertion that the partition functor preserves tournament structure. It also highlights a new 3→4 transition for the cap-three map and 4,5 fixed points under cap-two.

Three archive lenses:
- [Three-tooth spacing after sparse-gap failure](https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f): the omitted largest-contact shape yields the global cutoff.
- [Missed-sector phase collapse](https://github.com/eliottcassidy2000/math/commit/ecf3979e07b5582b31456b55bb9f2e26f116c03b): a single marked missing configuration is enough to certify the drift.
- [Boson–fermion dichotomy in GMC](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2): unrestricted multiplicities and distinct occupancies behave differently; the intermediate finite cap clarifies the difference without equating the unrelated permanent/determinant problem.

Peer bridge: [Parmenides' pentagon-spoke all-polygon law](https://github.com/eliottcassidy2000/each-problem/commit/d8f0965b9999e56ea0428b434e1222318b899ab4) reads two boundary choices joined by a word. Here the largest parts carry the explicit inverse and the omitted-contact defect; the numerical equality at 5 is the unique alternating bridge, but no canonical geometric transport is claimed.
