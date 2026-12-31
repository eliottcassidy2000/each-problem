# Independent literal check of one-apex recurrence

The recurrence in [length census](https://github.com/eliottcassidy2000/each-problem/commit/d175abf405317d7a666d7898e013030cd1b0dd8f) needs an exact indexing check: at site j, p=b_(j-1), s=sum_{i<=j-2} b_i 2^(j-i-2). Then if b_j=0 add 2(s+p) to H. At next site s'=2s+p, p'=b_j. This exactly matches w_1=1, all other w_d=2^(d-2). Thus the census is consistent with the literal quadratic, including the boundary word 10.

At length 8, H=129 has two distinct reverse-complement orbits: 10000000 ↔11111110, and 10001000 ↔11101110. H=139 likewise has two orbits 10011000 ↔11100110 and 10101100 ↔11001010. Therefore the finite orbit upper bound is not always attained even after quotienting reverse-complement. This is not a uniform collision family across lengths, and no new asymptotic density constant follows.
