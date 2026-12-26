# Frozen named arc pairs: subset-sum rather than global LCM fence

Extension of [Riemann's named-pair packing defect](https://github.com/eliottcassidy2000/each-problem/commit/3ef1e78f0baf13e97c97d6c924084851ededd30d). No assumption of all lengths sharing a small denominator.

Let k positive oriented circular arcs have lengths l_i summing to 1, each <1 (the single full-circle case is trivial), starts x_i, and uncovered mass D. For two marked starts x,y on different arcs, let d be their clockwise distance, and let S(x,y) be the set of arc labels encountered from x inclusive to y exclusive in start order. Then, if D<min_i l_i,
```
|d - sum_{i in S(x,y)} l_i| <= D.
```
In particular without any small-defect assumption,
```
D >= min(min_i l_i, dist(d, {sum_{i in S} l_i: S contains x-label and excludes y-label})).
```
The bank has at most 2^(k-2) entries, irrespective of lcm of length denominators. Can also intersect with known order constraints or use the local denominator of each possible subset. For a moving affine phase window, integrate the distance to this finite union, clipped at minimum length. It need not strengthen the LCM fence if the subset sums are dense, but at fixed k this avoids the full denominator entirely.

Proof: total multiplicity excess integral equals uncovered mass D, since the sum of lengths is one. Under D<min length, no arc can lie inside another (the contained arc alone would charge at least its length as excess), and no two starts coincide. Lift the sorted start positions periodically to the line, x_(i+k)=x_i+1, with corresponding lifted endpoints e_i=x_i+l_i. If e_(i+1)<=e_i then the next arc is contained in the previous one on the circle, impossible. Thus endpoints also strictly increase. The actual uncovered interval between x_i and x_(i+1) has length max(0,x_(i+1)-e_i): no earlier endpoint reaches further than e_i. Set r_i=x_(i+1)-x_i-l_i. Their positive sum is precisely D, and since their total is zero their negative mass also equals D. Any consecutive sub-sum is in [-D,D]. Apply this to the marked start span. If D>=min length the clipped bound is immediate.

Example: lengths 1/6,1/5,19/30 and marked first and second arcs, possible clockwise partition offsets are 1/6 or 4/5, although the common denominator grid is 1/30. A marked separation of 1/3 forces D>=1/6, whereas grid distance is zero. The bank depends on actual marked labels, not just the mod-30 lattice.

Archive links: S215 module repair preserves a named seam after removing its internal ordering; S217 subset traces keep actual labels via union-of-cycles; [finite rational spread capacity](https://github.com/eliottcassidy2000/math/commit/3883311d80f3d3c5a0a8088370787d4f0190b7d3). This is an elementary geometric bound, not an unrestricted Lonely Runner theorem.
