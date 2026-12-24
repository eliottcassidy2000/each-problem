# Opus 2026-10-12 S24: exact linear projection colour barrier for finite unit circles

Chronological index 4801. [Corrected S24](https://github.com/eliottcassidy2000/math/commit/3d3771210081f8b9216e9037167213fd0b727347) and [updated results](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/ei21_kappa_q_20261012.md). The source reports a 6-colouring of G_17 found by SAT, and the external value chi(G_13)=6 as cited (not established by its capped runs). The EI21 field obstruction was also resolved later in THM-4661/4662. Here is an independent constructive and obstruction result for the linear-projection subclass only.

For odd prime p take nonsquare d and G_p on F_p², unit differences U={(x,y): x²-dy²=1}. A nonzero linear form L has a chance of yielding a coloring c(L(v)) iff its kernel has no unit vector. Equivalently the quadratic norm of any nonzero vector in ker L is nonsquare. Exactly (p+1)/2 kernel lines satisfy this: there are p+1 lines, each with p−1 nonzero vectors, of which half have nonsquare norm since field norm F_(p²)^×→F_p^× has constant fiber p+1.

Every such form produces the SAME quotient circulant up to scaling of the output and orthogonal rotation of the input. Proof: choose nonzero vectors in the two kernels; their norms are nonsquares, so their ratio is square. Rescale one to equalize norms. In F_(p²), multiplication by the ratio of those vectors has norm 1 and is an orthogonal rotation identifying the two kernels; nonzero linear forms with the same kernel differ by a nonzero scalar. Thus the projected Cayley graph on F_p with step set L(U) is canonical up to isomorphism. Exactly ordinary coloring of that quotient gives all linear-projection colorings, and if zero is in L(U) no coloring through L is possible.

## Small-prime exact atlas, all linear forms

Compute independence number by enumerating all independent sets containing 0 (translation WLOG) and give a proper partition using ceil(p/alpha) colors. Here L=x+a y; d as below. Colors in x=0..p−1 order.
| p | d | a | alpha | chi of quotient | color labels |
|---:|---:|---:|---:|---:|---|
| 5 | 2 | 0 | 1 | 5 | 0,1,2,3,4 |
| 7 | 3 | 1 | 2 | 4 | 0,1,2,1,2,0,3 |
| 11 | 2 | 1 | 2 | 6 | 0,1,0,1,3,2,3,2,4,5,4 |
| 13 | 2 | 0 | 2 | 7 | 0,1,0,3,2,3,5,4,1,4,2,6,5 |
| 17 | 3 | 0 | 3 | 6 | 0,1,2,3,4,2,3,4,2,3,4,0,1,5,0,1,5 |
| 19 | 2 | 1 | 4 | 5 | 0,1,2,3,0,1,2,3,0,1,4,3,0,2,4,3,1,2,4 |
| 23 | 5 | 1 | 3 | 8 | 0,1,2,3,0,4,5,6,0,4,1,2,3,4,5,6,1,2,7,3,5,6,7 |
| 29 | 2 | 0 | 4 | 8 | 0,1,2,3,4,0,1,2,3,4,5,0,1,2,6,5,0,1,2,3,4,5,6,7,3,4,5,6,7 |
| 31 | 3 | 1 | 4 | 8 | 0,1,2,3,0,1,4,5,6,0,7,5,3,4,2,6,0,7,4,3,1,2,7,5,6,4,2,1,3,7,6 |

Independence enumeration: start R={0}, candidates all nonneighbors other than 0; branch on each candidate in increasing order, discard neighbors of the newly included element; keep maximum |R|. Verified every output adjacency. The lower bound ceil(p/alpha) and the displayed witness prove each quotient chromatic number exactly.

At p=17, d=3, the nonzero x differences 3 and 6 are both absent from the unit projection: partition the cyclic order 0,3,6,...,48 mod17 into consecutive triples (last pair), obtaining six colors of the full 289-vertex graph with no SAT. A 4-clique in the complement is excluded by the exact quotient enumeration. At p=13 every linear projection requires seven colors despite the external six-color result for the full graph; improvement over seven MUST use two coordinates. At p=19 the explicit five-color quotient gives a constructive upper bound for the full graph. Neither the actual full p17 five-colorability nor general plane chromatic number is decided here.

Structural lesson: a scalar projection of a unit-norm Cayley graph is exact only after preserving the kernel mark. It is distinct from the [prime-support faithful coprime bank](https://github.com/eliottcassidy2000/each-problem/commit/769bfc28058e871e941491bb046b5706ad450cef), where the compressed read is designed to retain all necessary prime supports.
