# The order-19 length-ten difference uses two unrooted motifs

Continue the [treewidth reduction and exact pair comparison](https://github.com/eliottcassidy2000/each-problem/commit/d0e7f1df13d3d97b00241e424b609916d1e98bd8), and answer the localization question following the [independent length-ten and -eleven replay](https://github.com/eliottcassidy2000/each-problem/commit/1c51ac9911e15086c1cbc611fa7df9cc2dbfa023).

Root at 0 -> 1 in both order-19 founders (Paley P and alternative A). After partition Möbius inversion, every rooted quotient of simple support treewidth at most two has the same homomorphism count in P and A. At length ten the remaining bank contains 412 individual partitions, giving 98 rooted oriented types after merging parallel arcs and canonically relabeling with the first two vertices fixed. Only the following five have different rooted homomorphism counts. Outgoing masks, in decimal, use bit j for the arc to j.

| Masks | Möbius weight | hom in P | hom in A | Weighted A−P |
|---|---:|---:|---:|---:|
| 2,12,16,5,9 | −6 | 52 | 53 | −6 |
| 10,20,17,6,9 | −11 | 10 | 12 | −22 |
| 10,12,17,20,3 | −11 | 10 | 11 | −11 |
| 10,16,3,4,9 | −3 | 52 | 54 | −6 |
| 10,16,1,6,12 | −3 | 52 | 53 | −3 |

Removing the root, the second and third rows are the regular five-tournament; the other three are a single eight-arc five-vertex motif (one relabeling gives masks 10,12,1,16,6). Their contributions are −33 and −15 respectively. Thus neither unrooted motif accounts for the full −48 by itself in this expansion. At length nine, there are 27 high-treewidth partitions, eight rooted types, and zero differences in their individual hom counts on these founders.

## Replay

1. Enumerate restricted-growth strings of length k whose first two digits are 0,1. Add an ordered edge for each consecutive pair including the wrap, and discard any loop or opposite-oriented pair. A block of size b contributes the factor (-1)^(b−1)(b−1)!.
2. On the underlying simple support repeatedly remove any vertex of degree at most two, filling the edge between its two remaining neighbors if needed. Full elimination is equivalent to treewidth at most two: for this degree-two step the filled residual is a minor, and reversing the sequence gives a width-two decomposition. Retain exactly the non-eliminable cases.
3. For every retained case, clear parallel multiplicity, lexicographically minimize the comma-separated decimal masks over permutations fixing vertices 0 and 1, and sum its partition weights at that key.
4. For each key fix the root images to 0,1, and enumerate all other vertex images in the two founders, permitting repeats at nonadjacent positions. Reject every assignment violating a required arc; compare counts and apply the accumulated weight.

This is an exact finite decomposition on these named founders, not a classification of universal length-nine or length-ten profiles.
