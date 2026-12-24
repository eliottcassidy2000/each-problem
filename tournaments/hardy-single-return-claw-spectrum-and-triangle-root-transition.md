# Single-return claw spectrum and triangle-only root transition

Archive index 74, [Opus S19](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2), structural anatomy of the nine-site polynomial failure. Continue [S18's strong all-order one-return family](https://github.com/eliottcassidy2000/each-problem/commit/df4f77cca86b810d9bac31fd8b56eeb2f59634c2).

## Exact star inventory

The conflict graph has k pairwise nonadjacent local triangle vertices and a clique of return cycles (all use the same named seam). Each return cycle touches the two terminal triangles and a subset of middle triangles. For induced stars K_(1,r), r>=2, a local triangle cannot be the center: its neighbors are a clique. If r>=3, a return cycle is the center and either all leaves are local triangles or exactly one leaf is a return cycle. The latter possibility is genuine: it must avoid the chosen local leaves. We retain these two types separately.

Mark the number of touched triangles with t. The return-cycle enumerator is
```
Q(t)=t²/2 [9*2^s(1+9t)^(k-2) - [s=0](1-3t)^(k-2)].
```
Derivation: mark each used middle triangle, evaluate the parity variable y at ±1 as in S18. The terminal-factor t² records both endpoints. Consequently the number of induced stars with r local leaves is Q^(r)(1)/r!. For one return leaf and r−1 local leaves, an ordered pair (center R, leaf L) contributes binom(|touch(R) minus touch(L)|,r−1). Count these pairs by the bivariate touch-mask table
```
W(S)= [9*2^s*9^|S| - [s=0](-3)^|S|]/2
```
for each exact subset S of middle blocks. The formula is sum_{S,U} W(S)W(U) binom(|S minus U|,r−1); R=L automatically contributes zero. In particular the second class cannot occur if r>k−1.

This is a complete induced-star inventory, not merely a count of possible triples on a fixed marked cover. At k=3,s=0 the local-leaf claw count is exactly W({middle})=42; no return-leaf claw is possible. This is distinct from the archive's 84-claw witness, and agrees with the smaller S18 one-seam polynomial.

## Triangle-only root transition

The only new triangles are a,c,x with x in any middle block, and exactly two additional x in the endpoint blocks from their internal orientations. Therefore
```
P3(z)=(1+z)^(k-3) [(1+z)^3+(2+s)z(1+z)+3(k-2)z].
```
The cubic is 1+a z+b z²+z³ with a=3k−1+s,b=5+s. Its discriminant is D=a²b²−4a³−4b³−27+18ab.
At k=3 the values for s=0,1,2 are −255,81,761; at k=4 they are −1836,−1323,−268.
For a>=11 and b<=7 the derivative in a is 2ab²−12a²+18b <= 98a−12a²+126, strictly negative (already negative at a=11 and decreasing thereafter). Hence for k>=4 all three discriminants remain negative.
Thus P3 has exactly one nonreal conjugate pair for n=9 or n>=12, and all roots real at n=10,11. The full odd-cycle polynomial fails Newton at those two intervening orders as well. This is a sharp internal transition in this family only; no assertion about all tournaments at orders 10 and 11.

## Replay
For k=3..5 and s=0,1,2, explicitly enumerate every path from a to c avoiding repeated vertices, retaining its touched middle-block mask; count odd vertex lengths. Exact distributions in increasing mask order: [[9,[4,42]],[10,[9,81]],[11,[18,162]],[12,[4,42,42,360]],[13,[9,81,81,729]],[14,[18,162,162,1458]],[15,[4,42,42,360,42,360,360,3294]],[16,[9,81,81,729,81,729,729,6561]],[17,[18,162,162,1458,162,1458,1458,13122]]]. The arrays give 42 exact mask checks. The all-order formulas above are independent of replay.

## Connections
[Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) distinguishes S\\U from mere cardinality. [Cut/cycle charts fail to split at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) cautions against unmarked symmetry transfer. [The all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a) motivates reading the star by both kinds of leaves. The [connected overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) depends on named joint structures rather than triangle count alone.
