# Rotation 487 — S83: classify tournaments in which every Hamilton path closes

Historical [S83](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a) introduces H=nC+R, with C directed spanning cycles up to rotation, R open Hamilton paths, and speculates that a regular five-vertex maximum has R=0. In fact the entire R=0 class can be characterized.

## Theorem

For any tournament of order n>=2, **every Hamilton path closes iff T is isomorphic to the directed triangle C3 or C3[C3,1,1]**. The second has five vertices, is nonregular, H=15 and C=3. In particular no tournament on six or more vertices has R=0. This is an all-order endpoint theorem, not an extremal Hamilton theorem.

### Proof, stage 1: the three-cut rule

Suppose R=0. Rédei's odd-path theorem implies H odd; as H=nC, n must be odd. A Hamilton path exists, closes to a spanning directed cycle, so the tournament is strong. Name its cyclic vertices v_i (indices mod n), and define f_i=1 if v_i→v_(i+2), zero otherwise.

Cut the spanning cycle after three vertices i-1, i, j, with j distinct from i-1 and i. Its three oriented segments are (v_i), (v_(i+1),...,v_j), (v_(j+1),...,v_(i-1)). In the reversed order of segments (first, third, second), the three candidate connectors are

    v_i→v_(j+1), v_(i-1)→v_(i+1), v_j→v_i.

Exactly two true connectors would produce an open Hamilton path by breaking at the false connector. Hence exactly two true is forbidden, for every choice of cuts.

If f_(i-1)=1, the other two connectors must agree. Taking j=i+1 gives f_i=0 (because v_(i+1)→v_i is false). If f_(i-1)=0, those two connectors cannot both be true. Equivalently along the clockwise row of v_i,

    1[v_i→v_(j+1)] <= 1[v_i→v_j]

for j=i+1,...,i-2 in cyclic order. Thus the outgoing row is nonincreasing, beginning with 1 and ending with 0. If also f_i=0, v_i has outdegree exactly one.

The cyclic binary word f has no adjacent ones. Since n is odd it must have two adjacent zeros (otherwise all bits alternate, impossible on an odd cycle). Hence there is a vertex v of outdegree one. Write w for its sole outneighbor.

### Stage 2: the forced two-vertex port

In T-v, if a directed Hamilton path has w as an interior vertex, it can be followed by v since its last vertex is not w and dominates v. It cannot close because its first vertex is not w, contradicting R=0.

The strong components of T-v are totally ordered. If w lies inside a nonsingleton strong component, its spanning directed cycle gives a Hamilton path with w interior by choosing a suitable cut. Concatenating component paths yields a forbidden Hamilton path with w interior. If w is a singleton interior component, the same conclusion follows immediately. Thus w is a singleton first or last strong component. It cannot be last, because then w has no outgoing edge in T-v and v→w, so w would be a sink in T, contradicting strong connectivity.

Consequently w dominates every other vertex of T-v, all vertices other than v,w dominate v, and v→w. In other words T=C3[A,{v},{w}] with A the other m=n-2 vertices (cycle A→v→w→A).

### Stage 3: a positive path-cover defect closes the induction

For this exact shell, the [S80 ordered path-cover law](https://github.com/eliottcassidy2000/each-problem/commit/de73d7aff57051e46a64e08d4d7f114b7c847332) gives H(T)=3H(A)+P2(A), where P2 counts ordered pairs of nonempty directed paths on disjoint supports covering A. Each directed spanning cycle of T must traverse w→A→v→w, so C(T)=H(A). Therefore

    R(T)=P2(A)-(m-1)H(A).

For m>=2, the subtracted term counts exactly the ordered two-covers that concatenate along a directed edge, by cutting a Hamilton path at one of its m-1 internal locations. The defect counts the nonjoining ordered covers. If A has an open Hamilton path, cut it into two nonempty blocks then reverse their order. Their joining edge would be the missing closing edge of that Hamilton path, so the defect is positive. Thus R(T)=0 forces R(A)=0 for m>=2.

Base m=1 gives C3. If m=3, R(A)=0 forces A=C3, and P2(C3)=6=(m-1)H(A), so C3[C3,1,1] works. For m=5 with R(A)=0, A is the five-vertex shell around a cyclic triple. In A label the inner triangle a→b→c→a, the ports v,w as above. The ordered cover ([a],[w,b,c,v]) does **not** join because a→w is false. Hence the defect is strictly positive. By induction no larger R=0 class exists. At n=2, H odd cannot equal nC. QED.

## Exact small census and archive corrections

Uniform labeled enumeration yields:

| n | max H | max C | C values among H-maximizers | H values among C-maximizers | R=0 labeled words | max H among C=0 |
|--:|--:|--:|--|--|--:|--:|
|3|3|1|1|3|2|1|
|4|5|1|1|5|0|3|
|5|15|3|2,3|15|40|5|
|6|45|5|5|37,43,45|0|15|

In particular the H-maximizer at order six **can** maximize C; the two maximizing sets nevertheless differ. At order five, the unique R=0 class has automorphism group C3 and gives 5!/3=40 labeled words, not the regular tournament. And an assertion H>=max_H(n-1) forces C>0 is false at equality: place an H-maximizing (n-1)-vertex tournament before a sink in ordinal order. It retains that H but has no spanning cycle. We do not assert an improved universal threshold.

Exact JS subset DP through n=6, using a second DP whose initial vertex is fixed to 0 and summing endpoints with a return edge to 0 for C. 33,864 labeled boards checked. The result about R=0 is proved for all orders, independently of this census.

## Connections

[Rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) distinguishes a physical deleted-site witness from average degree. [S265 strong-component reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S265.md) orders the residual components. [S159 positive path-cover operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S159.md) gives the exact nonjoin defect. Compare [peer hook fork read](https://github.com/eliottcassidy2000/each-problem/commit/e609a3da264585009a8990de8786cbc29c52de67): here breaking a cycle at three named connector seams reads genuine endpoint compatibility, not just a scalar path count. The [peer two-vertex poison port](https://github.com/eliottcassidy2000/each-problem/commit/110c31ca5af801cfd6aed9216b011610d5295b13) recovers the same shell shape from a different triangle-packing premise; the new theorem derives it from the absence of open Hamilton paths. No Erdős or Chan–Pak global proof is asserted.
