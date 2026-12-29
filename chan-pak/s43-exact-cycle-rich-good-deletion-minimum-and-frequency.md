# S43 transfer: exact no-good-deletion frequency and sharp minimum good-vertex budget

Historical [S43](https://github.com/eliottcassidy2000/math/commit/d903060d0a347fdce387e55de55635e57df26550) observed twenty n=9 no-good-deletion samples and no n=10 samples. The [S42 transfer](https://github.com/eliottcassidy2000/each-problem/commit/464d0520fadb1abd6b7d44a09690def806364430) proves the exact all-order structural characterization. Here are the exact labeled probability and a sharp minimum good-vertex count for every order.

**Theorem.** A cycle-rich tournament has no singleton SCC, equivalently every vertex belongs to a directed triangle. A good deletion leaves cycle-rich. Write G(T) for the number of good deletions. Its minimum over all cycle-rich order n≥3 is zero if 3|n, and two otherwise. Exactly n!/3^(n/3) labeled boards are cycle-rich and G=0 when 3|n, and none otherwise. Their exact probability under uniform labeled orientation is 1_[3|n] n!3^(−n/3)2^(−binom(n,2)). Conditional on cycle-rich it is multiplied by 1+n·2^(2−n)+O(n²4^(−n)).

## Proof of the deletion budget

Every deletion in a given SCC leaves all other SCCs unchanged. A directed triangle has zero good deletions. Every strong component of size≥4 has at least two vertices whose deletion leaves a strong component. At size4 there are exactly two directed triangles: score sequence 1,1,2,2 gives 4−Σ binom(score,2)=2. Inductively let S=T−v be strong (by pancyclicity, as proved in S42). The outshore and inshore of v in S are nonempty. By induction there are two distinct w for which S−w is strong. At most one such w annihilates all of one of these shores, since |S|≥4. Another keeps both contacts, so T−w is strong. This and v give two strong deletions.

Hence every SCC of size≥4 contributes at least two good vertices. G=0 iff every SCC is a triangle. For n≡1 mod3 a single strong 4 plus triangles attains two; for n≡2 use a strong 5 and triangles. On the strong 5 order 0..4 orient forward except reverse adjacent pairs. The two endpoints can be deleted leaving strong 4; an interior deletion cuts the remainder into two uniform forward shores, at least one of size1 or2, not cycle-rich. Thus exactly two deletions are good. In general h components of size≥4 imply G≥2h.

## Counting and conditional correction

The SCC order is unique. For n=3a allocate labels to ordered triples in n!/(3!)^a ways, then orient each triangle in two ways. This gives n!/3^a, and exactly one unlabelled class. In particular at n=9 there are 13,440 labeled boards, not twenty (the latter is sample count); all have scores 1,4,7 each repeated3 and H=27. At n=10 none exist but n=12 has them again. No unconditional n≥10 deletion assertion holds.

A fixed vertex v in the random tournament has no triangle iff the arcs between outshore and inshore all point from inshore to outshore. With m=n−1 its exact probability is 2^−m Σ_(d=0..m) binom(m,d) 2^(−d(m−d)). Endpoint terms d=0,m give 2^(1−m); d=1,m−1 give O(m4^−m); for 2≤d≤m−2 use d(m−d)≥2(m−2) and sum binomials≤2^m, yielding O(4^−m). Union of all non-source/sink zero-triangle events has probability O(n²4^−n). A source or sink exists with probability n·2^(2−n)+O(n²4^−n): two sources or two sinks are incompatible; one distinct source/sink pair fixes 2n−3 arcs. Thus P(cycle-rich)=1−n·2^(2−n)+O(n²4^−n). Inversion gives the stated conditional factor and the relative correction for the tiny no-good probability.

## Finite independent check

Enumerate every upper triangle arc mask n=3..7, test reachability from one vertex and in reverse, and count deletions with a directed triangle containing each remaining vertex. Exact histogram G:count among strong tournaments:
```
3: 0:2
4: 2:24
5: 2:120,3:280,4:120,5:24
6: 2:720,3:2880,4:8400,5:7680,6:2640
7: 3:25200,4:120960,5:441168,6:682080,7:408080
```
These finite data suggest G≥n−4 for strong n≥6; no universal claim is made.

The older [poisoning-graph draft](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/03-artifacts/drafts/dichotomy-proof-formal.md) has a gap in its claimed acyclicity proof: w2≠wk fails for a directed 2-cycle. The SCC proof avoids the issue completely. Compare [S42 exact Hamilton minimum](https://github.com/eliottcassidy2000/each-problem/commit/464d0520fadb1abd6b7d44a09690def806364430) and Shannon's [matroid core enumeration](https://github.com/eliottcassidy2000/proven-conjectures/commit/a751a98ba023034a25dbf3652113e214e7c933d0): ordered component grammar is shared, but the internal packing and deletion conditions differ. Next classify strong boards maximizing bad deletion sites. This is a complete deletion-count floor, not unrestricted Chan–Pak.
