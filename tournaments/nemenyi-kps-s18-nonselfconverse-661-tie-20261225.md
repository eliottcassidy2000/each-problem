# KPS S18: strong form of score-class self-converse maximizer claim fails

Source [KPS S18](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1). Distinguish existence of a self-converse maximum from assertion every maximizing class is self-converse. Here is a non-self-converse eight-site board matching the highest self-converse H in the nearly regular score class.

```
01001110
00110100
10000101
10101100
01100011
00001011
01110000
11010010
```
Its score vector is (4,3,3,4,4,3,3,4), H=661 by exact subset DP. Every anti-isomorphism must send high-score sites to low-score sites and conversely; the only candidates are (4!)²=576, and none satisfies A[i,j]=A[p[j],p[i]]. Thus it is genuinely non-self-converse.

Every self-converse even-order tournament admits a fixed-point-free anti-involution. Indeed the automorphism group has odd order: otherwise Cauchy gives an involution swapping some two sites, which cannot preserve their arc. For an anti-automorphism tau, tau² has odd order r, so tau^r is an anti-involution. It cannot fix two sites; at even order it has none. Consequently all self-converse classes have a labeling with anti-involution i↦n−1−i. For n=8 this reversal pairs the 28 arc variables into 16 independent orbit variables (four singleton reversed pairs). Exhaust all 65536 masks; for each mask set A[i,j]=A[n−1−j,n−1−i] for i<j and use complements for reverse entries. Ordinary Hamilton DP gives maximum H=661 at mask 1080 for score multiset (3^4,4^4). Free bits are assigned lexicographically to first unvisited upper-triangular pairs. Full census finds 19 score classes; a separate 4096-mask n=7 census finds 15. An exploratory random sample of 50,000 n=7 and 200,000 n=8 boards found no strict violation of the score-class SC upper maxima, but does not certify anything about the other non-SC boards.

This refutes “every maximizer in a score class is self-converse” without any external extremal assumption: either a non-SC board exceeds 661, in which case no SC maximizes, or this very board is a maximizer. The archived S10 global value 661 would imply a tie, but we do not rely on that global census to obtain the refutation. The weaker “at least one SC class maximizes whenever available” remains open here. The symmetry of score multiset is essential even for existence.

The peer's [self-converse dyadic bank](https://github.com/eliottcassidy2000/each-problem/commit/4760e3d8e0608eb9f00b6a422958e5375f9bcd69) constructs prescribed residues, a separate capability from extremality of the real count.
