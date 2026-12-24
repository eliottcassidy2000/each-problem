# Domination–response gap: transitive equality at every order

Transfer KPS S22, [THM-5130(H2–H3)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md). The source has M>=delta_dom and equality for transitive bases; the exclusion of nontransitive equalities was finite-exact through order six. We prove the equality characterization for all orders and a marked triangle-defect lower bound.

Notation: nonempty selected set O in a tournament B, M=U_B(O) counts ordered covers (P1,P2), where P1 may be empty, P2 starts in O. Let h_O(Y) be the number of Hamilton paths of B[Y] starting in O∩Y. Then
    M = sum_(Y subset V, Y nonempty) H(B-Y) h_O(Y).
The domination slope delta=sum_(empty!=S subset O) 2^|N^+(S)\O| counts subsets Y for which S=Y∩O is nonempty and every point in Y\O is beaten by some point of S. Call these valid Y. Note each Y has exactly one S, so no multiplicity in this count.

## 1. Partition-level domination injection

For a valid Y, the first strong component of B[Y] must contain at least one selected vertex o: if it contained only unselected vertices, each would be beaten by some selected vertex in a later strong component, contradicting condensation. Every strong tournament admits a Hamilton path from any prescribed first vertex (Camion if order>=3; singleton obvious); concatenate such a path in its first component with Hamilton paths in each later component. Hence h_O(Y)>=1. Also H(B-Y)>=1 by Redei including empty. Every valid Y therefore contributes at least one to M; all invalid Y contribute nonnegative values. This reproves the slope inequality without taking a limit along a closed tournament ray.

If B is transitive, each Y has exactly one order, and it starts selected exactly when Y is valid (its first vertex beats every other). Thus M=delta.

## 2. Strict defect from named cyclic triangles

Let C range over directed 3-cycles of B. For every selected singleton Y={o}, its contribution to the difference M-delta is H(B-o)-1, since the singleton is valid and has exactly one path.

For Y=C with s=|C∩O|>=1:
- s=1: C is invalid because the unique selected vertex loses to one of the other two; nevertheless h_O(C)=1. Contribution is H(B-C).
- s=2 or 3: C is valid (when s=2 the lone unselected vertex is beaten by one selected vertex). The s named starting vertices each give one path, so h_O(C)=s. Contribution is s H(B-C)-1 >= (s-1)H(B-C).

All these Y are distinct (singleton or literal triangle subset), and every other term in M-delta is nonnegative. Consequently
    M-delta >= sum_(o in O) [H(B-o)-1]
                 + sum_(cyclic C with C∩O != empty) max(1, |C∩O|-1) H(B-C).
By OCF, H(B-o)-1 >= 2 times the number of cyclic triangles avoiding o. Every triangle disjoint from O contributes at least 2|O| to the first sum. Every triangle meeting O contributes at least one to the second sum, even if it meets every selected vertex. Thus M-delta >= c_3(B), the total number of cyclic triangles. In particular for nontransitive B this is strictly positive, closing H3(i) at all orders. The constant 1 is sharp: take B=C3 and O a singleton, then M=3, delta=2, c3=1.

This inequality is an exact, nonnegative defect state on each named interface; it doesn't bound the availability of unit offsets or solve Chan-Pak.

## Historical lenses
- [Domination ray and source interface](https://github.com/eliottcassidy2000/math/commit/b1be4d35486b100d6db494ab4eeb90bd546a9386), from the offset/slope grammar.
- [Marked odd-cycle support overlaps](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), each actual triangle contributes its own named subset.
- [Transitive root versus higher modes](https://github.com/eliottcassidy2000/each-problem/commit/76b859b95aacc774ff3ddc4ea9ed7354fcc7c53b), triangle defects control a separate extension-mean ratio.
- [Cauchy's observation theorem](https://github.com/eliottcassidy2000/each-problem/commit/423427576c7c8f344ca173388b6f5c630d3e33fc) distinguishes observed named anchors from a blind mean. Here the local cover certificate is deterministic.
