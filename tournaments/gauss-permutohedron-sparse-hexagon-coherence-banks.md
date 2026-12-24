# Sparse hexagonal coherence banks on the permutohedron

Transfer Opus S84, [source section 7 and its open intermediate-relaxation problem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_collision_balance_20261106/README.md). Assume all square faces coherent. We determine the exact residual symbolic degrees of freedom under any chosen hexagon bank, and the minimum bank sizes at orders four and five. This does not settle linear one-apex collision energy or the genuinely non-tournament sink-spectrum question.

## 1. Literal cube certificate

Write an adjacent swap of a,b as a bit labeled (unordered pair ab, prefix SET S disjoint from ab), using the relative orientation a before b as the read. All square coherence identifies precisely the bits with the same labels: permutations of the prefix and of the suffix are connected by adjacent transpositions within those portions. Conversely such an assignment automatically satisfies every square.

A hexagon with varying consecutive triple T={a,b,c}, and prefix set S disjoint from T, identifies exactly three pairs of bits:
- ab at S and S+c;
- ac at S and S+b;
- bc at S and S+a.

Its exterior prefix and suffix order do not matter after square coherence. Thus form one Boolean (n-2)-cube for every pair ab, and insert its edge S--S+c whenever that hexagon is selected. Write k_ab for the number of connected components. All orientations satisfying the selected constraints are exactly 2^(sum k_ab) assignments, since choices on different pair graphs never interact. The constraints force full tournament coherence iff every cube is connected; if not, assigning distinct signs to two components of a disconnected cube gives a genuine non-tournament orientation. We do not claim that assignment is acyclic or gives a particular sink count.
 
The bank is therefore a simultaneous spanning problem for the pair cubes, not a scalar face count. Each selected hexagon supplies three distinct edges, so B(n) >= ceil(binomial(n,2)(2^(n-2)-1)/3). Duplicate physical hexagons with the same (T,S) cannot improve the bound.

## 2. Small exact minima

At n=3 one hexagon suffices and is necessary. At n=4 each pair cube is a square. There are eight distinct hexagon labels; removing any two shares at least one pair, since every two triples on four names intersect in at least two names (the same triple is allowed). For this shared pair two different cube edges are removed, so its four vertices cannot remain connected. Removing just one face preserves connectivity throughout; B(4)=7, strictly above the rank bound 6.

At n=5 the rank bound is ceil(10*7/3)=24, and the following explicit bank achieves it. Number names 0,...,4. After each triple give S as a decimal bit mask with bit i for name i.

```
123 : 1, 16, 17
124 : 0, 8, 9
134 : 4, 5
234 : 1, 2
012 : 0, 16, 24
013 : 0, 20
014 : 0, 12
023 : 0, 2
024 : 2, 10
034 : 0, 2, 4
```

For pairs 01,02,03,04,12,13,14,23,24,34 the selected edge counts are 7,7,7,7,9,7,7,7,7,7. Breadth-first search from 0 reaches all eight vertices of each cube. For reproduction: for all pairs a<b initialize R={0}; iterate all selected (T,S) containing a,b, c the third name; if one endpoint of S--(S|2^c) is in R add the other; repeat until stable. Every resulting R has size 8. Thus nine of the cubes are trees and one has two independent cycles. This certificate, obtained by greedy deletion then checked directly, proves optimality without a SAT assertion.

## 3. Recursive family

Choose new largest name p and select all (T,S) with p in T, then add a bank on the n-1 old names with p absent from S. A pair involving p gets its whole cube; an old pair has a matching connecting each S to S+p and a connected lower layer. Hence B(n)<=binomial(n-1,2)2^(n-3)+B(n-1). Starting at B(3)=1 gives B(n)<=2^(n-3)(n^2-5n+8)-1; starting with the exact B(5)=24 saves seven for n>=5. This asymptotically uses a factor 3 of the elementary lower bound (rather than all binomial(n,3)2^(n-3) face labels).

The result forces the genuine tournament class using a strict subset of hexagon labels, with all squares, but does not prove that a strictly larger orientation class excludes 7 or 21. The component count is an exact test of genuine enlargement; the next step is the sink spectrum for banks missing just one component edge.

## Archive bridges
- [Relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): retain the inclusion map, not only ranks.
- [Named obligation hypergraph](https://github.com/eliottcassidy2000/math/commit/70e7729f4082c794a282d2169e4a73c8bcee1c48): one action can hit multiple named requirements.
- [Coherent gate and face relaxations](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c): distinguish parallel-zone direction consistency from face-local declarations.
- [Shannon's priced retention cut](https://github.com/eliottcassidy2000/each-problem/commit/ba0514ca8a11dc7340279b115bf2cb465480b8db): a private survivor chart allows a cut; here each face supplies edges to three charts at once, a simultaneous spanning condition.
