# Butterfly composition is not a path move; exact ternary transfer on disjoint blocks

Transfer 709, [S116n10](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7). The archived argument identifies overlapping three-cycle permutation composition with a newly available Hamilton chamber and with Sylvester multiplication. The permutation product really is a 5-cycle; the Hamilton-chamber implication fails. Here is the exact local law and the alternative multiplicative transfer.

## The shared-site five-window

Let p=01234 be a path with triangles 012 and 234, so the six fixed arcs are 01,12,23,34,20,42. Write a,b,c,d for the indicators of arcs 03,04,13,14; all four bits are independent. Let g=(012),h=(234) act on names; the two rotations are their first or second powers. Individual legal rotations on the left require a for g, c for g²; on the right require c for h, d for h². For a chosen left/right pair that meets these conditions, write compositions right-to-left. Literal consecutive-arc tests give

| chosen powers | joint legality g^l h^r | joint legality h^r g^l |
|---|---|---|
|1,1|not b|never|
|1,2|never|never|
|2,1|a and not d|not a and d|
|2,2|never|not b|

For example g h(p)=12340 requires 4→0 (not b), whereas h g(p)=13042 requires 3→0, contradictory to a. The second row's words 12403 and 14023 respectively require 4→0 and 0→2; the former also requires 2→4 contrary to 4→2, the latter requires 0→2 contrary to 2→0. Third row gives 20341 and 30142, respectively requiring 0→3 and 4→1, or 3→0 and 1→4. Last row yields 20413 and 40123, the former clashes with required d (4→1), the latter is legal exactly if 4→0. This tests all four bits (16 boards) and four choices (64 cases). Among the 20 cases where both individual moves are legal, 12 have neither composition legal and 8 exactly one; never both. This is a five-site result without exterior joins, which would impose additional constraints. On the all-forward free-bit board a=b=c=d=1, all four paired choices fail in both orders: the permutation product is not a Hamilton chamber.

## Arbitrary ternary transfer with marked blocks

For r pairwise disjoint directed triangles B_1,...,B_r, restrict to Hamilton words listing B_1 then B_2 etc, each as one contiguous block. Each block has three internal rotations, labeled by its first vertex; the last vertex is the preceding vertex of its directed cycle, a bijection of state labels. For consecutive blocks choose any Boolean matrix M_i of size 3×3. Orient the arc from the last vertex of state s in B_i to the first vertex of state t in B_(i+1) forward exactly when M_i(s,t)=1. This assigns each of the nine physical edges once, with no compatibility constraint on other blocks. Hence **every** sequence of 3×3 Boolean transfers is realizable, and the number of marked words is exactly 1^T M_1...M_(r−1)1. The induction is plain prefix counting. The codimension-two contact graph induced on these marked chambers is the one-coordinate reconfiguration graph of legal state words: only rotation within one block preserves the required contiguous block order. For r≥2, all M_i=I gives three isolated marked words, whereas all M_i=J gives the full Hamming graph and 3^r words. A single 3×3 matrix with seven ones gives exactly seven marked chambers on six sites, not necessarily seven total Hamilton paths. Zero/one entries are physically independently selectable. No Sylvester law is forced. In particular disjoint consecutive butterflies need not be independent: legal combinations can implement arbitrary pair constraints at every seam.

Replay: all 64 overlapping-case tests as described; all 512²=262144 ordered pairs of Boolean matrices checked by direct enumeration of the 27 ternary words against the matrix formula. This is an exact restricted transfer, not a theorem about the unmarked Hamilton spectrum or a Gilbreath proof.

Archive: [three-state Pfaffian deletion clock](https://github.com/eliottcassidy2000/math/commit/acc70293579811779befc733c9771f04c0270dd4) retains the actual surviving path lengths; [joint scale/apex Rule90](https://github.com/eliottcassidy2000/math/commit/617a2f6b37f8ce31759b27766cb77292a68004a1) illustrates a physical state reduction; [overlapping-shore permutation depth](https://github.com/eliottcassidy2000/math/commit/57f0085b1493ce71e655b3f7c8c6e6f087541268) retains the common sites. Compare peer [tangent-number forest sign](https://github.com/eliottcassidy2000/each-problem/commit/ff478bbe495e781a86dcdac1b6f2b47576aafe6a): disjoint components have an exact product law there; ours have a matrix product only when the physical cross contacts are included.
