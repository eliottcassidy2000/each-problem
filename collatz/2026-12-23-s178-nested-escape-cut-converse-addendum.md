# S178 addendum — escape-cut lower bounds for genuinely nested inverse-tree drawings

2026-12-23. Complement to [S178 finite and nested layouts](https://github.com/eliottcassidy2000/each-problem/commit/e63aad593868a968eeb017a95a2cb8e788316e2d). This addendum came from an independently suggested geometric converse and was rechecked against the original unaccelerated inverse convention. No extra chronological pass is counted. The distinction is fixed infinite subdivision versus separately redrawn finite truncations.

## Escape cut (all infinite trees with a ray below every vertex)

In the square or brick-wall honeycomb lattice, the integer radius-r box about the root has 8r boundary sites for r≥1. Any infinite ray starting in that box eventually leaves and meets its boundary; edges move by one in a coordinate direction. At one fixed depth of an infinite tree, choose a descendant ray from every vertex. Their subtrees are disjoint, hence the rays are vertex-disjoint in a topological subdivision. At most 8r such level vertices can lie in the box.

Write m_d for the level population and D_i for the longest complete wire into level i. For m_d≥2, the root-centered radius of the level is at least m_d/8, and each root-to-vertex wire path has length ≤sum_{i≤d}D_i. Thus

    sum_{i≤d} D_i ≥ m_d/8.

The same estimate works in the actual honeycomb coordinates (not just the contracted dimer chart). No bounded-density assumption about the tree is required. It is a boundary, not volume, lower bound and only applies to a fixed infinite drawing with all rays present.

## Actual unaccelerated inverse Collatz growth

Use the positive nonperiodic root n coprime to3 (in particular 5), and inverse children 2x and (x−1)/3 when x≡4 mod6. The tree has no repeated vertex: its forward orbit is deterministic and a repeated ancestor would imply the root was periodic. Let A_i be the number of level-i labels coprime to3. Each such label x hits residue4 or7 mod9 within one to four positive doublings, using cycle 1,2,4,8,7,5. At that even target, its odd inverse child is coprime to3. By padding with doublings, every active vertex has ≥2 distinct active descendants exactly five steps later, while inactive (divisible by3) vertices have just their doubling ray. Hence A_(i+5)≥2A_i and m_(i+5)≥m_i+A_i.

A newly inactive odd vertex is born from an even x≡1 mod9; at the even 4x, two levels later on its sibling doubling branch, an active odd child is born (4x≡4 mod9). Assign that active odd child to the original inactive birth, and pad its descendants by doubling. Distinct inactive births have distinct assigned odd active children and disjoint doubling rays, since the tree is injective and doubling rays have a unique odd base. They also avoid the root doubling ray. Every inactive level-i label descends from one such birth (the root is active), so

    m_i−A_i ≤ A_(i+2)−1.

In two steps each active vertex supplies at most two active descendants: if it has an odd child, that odd child cannot branch immediately, and its doubled child has residue2 mod3 so cannot branch. If it has no odd child, the sole doubling continuation has at most two children. Thus A_(i+2)≤2A_i; m_i≤3A_i. Combine to obtain

    m_(i+5)≥(4/3)m_i,       sum_{i=0}^d m_i≤20 m_d.

For the latter, group the nondecreasing population into five-level blocks backwards from d, summing a geometric series. Therefore every fixed infinite subdivision has limsup_i D_i/m_i≥1/160: if eventually D_i≤c m_i for c<1/160, the finite initial contribution is o(m_d), hence sum D_i≤20c m_d+o(m_d), contradicting escape. S178's widening strip O(m_i) longest-wire order cannot be globally improved to o(m_i). Its root-to-frontier radius also has Θ(m_d) order, since each strip height and horizontal span is O(m_i) and the sum is bounded as above. No optimal total wire bound is asserted for the irregular actual inverse tree.

Replay actual root 5 with BigInt (171 inequalities through depth36):

```js
let X=[5n],m=[],a=[];
for(let d=0;d<=36;d++){
 m.push(X.length);a.push(X.filter(x=>x%3n!==0n).length);
 let Y=[];for(let x of X){Y.push(2n*x);if(x%6n===4n)Y.push((x-1n)/3n)}X=Y;
}
let checks=0;
for(let i=0;i<m.length;i++){
 if(i+5<m.length){if(a[i+5]<2*a[i]||3*m[i+5]<4*m[i])throw Error("growth");checks+=2}
 if(i+2<m.length){if(m[i]-a[i]>a[i+2]-1||a[i+2]>2*a[i])throw Error("active");checks+=2}
 if(m.slice(0,i+1).reduce((x,y)=>x+y,0)>20*m[i])throw Error("sum");checks++;
}
console.log(checks,[m[21],a[21]],[m[36],a[36]]);
```

Output 171, [147,98], [4898,3268].

## Complete binary tree: exact order of the nested total-wire tariff

Let L_i denote total wire into level i. At depth d the jth-nearest level vertex has radius ≥j/8 for j≥2, by escape cut. The mean radius of the 2^d vertices is ≥2^d/16−O(1). A uniformly selected descendant's path uses each edge into level i with probability 2^−i. Hence sum_{i≤d}L_i/2^i≥2^d/16−O(1), implying limsup_i L_i/4^i≥1/32 by the geometric series. This matches the quadratic-per-level order of S178's nested strip; the finite H-tree's linear-total cost cannot persist in one infinite drawing, even though it is optimal separately at every finite height.

Concrete depth-six obstruction: for the alternating-axis finite H-tree the six levels add displacement on each axis ±4,±2,±1, so all 64 leaves lie in grid box [-7,7]^2. Under the original horizontal-dimer lift this is a 30-column by 15-row honeycomb rectangle. It has exactly 30 horizontal and 30 vertical boundary exit edges (top/bottom alternate parity), 60 exits total. Even if old wires could be rerouted while keeping these leaf sites fixed, 64 pairwise-disjoint infinite descendant rays cannot escape this rectangle. This is for the complete binary toy, not the original 704-node pruned fixture.

Scope: comparison of finite versus nested planar subdivisions; no Collatz convergence inference and no assertion of a unit-edge Collatz embedding.
