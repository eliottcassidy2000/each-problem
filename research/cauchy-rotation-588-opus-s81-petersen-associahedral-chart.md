# Transfer 588 — the ten mixed-arity four-leaf trees have a literal Petersen graph

[March S81](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef) asked for the structural meaning of the ten free binary/ternary rooted plane trees on four leaves. There is an actual pentagonal operadic construction of Petersen, and its higher-leaf extension has exact vertex and edge counts but is no longer a Moore graph.

## 1. Every arity column and root decomposition

A rooted ordered tree with n leaves, b binary nodes and t ternary nodes has b+2t=n−1. Let L=n+b+t. Its preorder outdegree-minus-one sequence has n entries −1, b entries +1 and t entries +2; sum −1. The cyclic lemma gives one valid preorder per L rotations (the total −1 precludes smaller rotation period). Hence for nonnegative b,t
```
T(n;b,t) = (L−1)!/(n! b! t!),  b+2t=n−1.
```
In particular T(n;n−3,1)=binom(2n−3,n−3), proving the archived formula at all n>=3. If the root is binary, remove it and use the ordered two-tree forest cyclic lemma: 2/(L−1) times the multinomial with b−1 binary vertices. The fraction with binary root is exactly 2b/(L−1), while the ternary root fraction is 3t/(L−1); these sum to one for n>=2.

For n=4, the all-binary and one-ternary families each have five trees. Within the latter two have binary root and three ternary root. So the archived 7+3 split by root type is correct but is not the 5+5 Petersen layer split.

## 2. Geometric Petersen adjacency

Use the standard duality between rooted plane trees and dissections of an (n+1)-gon rooted at one boundary side: binary nodes are triangles, ternary nodes quadrilaterals and leaves the other boundary sides. At n=4 the binary family is the five triangulations of a pentagon, the mixed family the five one-diagonal dissections. D5 acts by polygon symmetries with the root reselected at the marked side.

Index vertices i modulo five. A triangulation is a fan T_i with apex i and diagonals to i+2,i+3. Index each one-diagonal dissection by d_i connecting i−1 to i+1. Define three kinds of adjacency:
- T_i,T_j adjacent by one elementary rotation (diagonal flip);
- d_i,d_j adjacent if their diagonals cross;
- T_i,d_j adjacent if d_j crosses BOTH diagonals of T_i.

The first rule gives i→i±2 in the index cycle, the second i→i±1, and the third iff i=j. In fact the unique opposite diagonal crossing both fan diagonals connects the two neighbors of the apex. Therefore these ten trees with the literal rules give GP(5,2), up to the choice of which layer is outer: exactly the Petersen graph. The mixed spokes are **not refinement incidence** (that incidence graph would join two possible refinements per diagonal, not the opposite one). This is a D5-equivariant construction, not a claim that the entire S5 automorphism group comes from symmetries of a single pentagon.

The [six matching names of Petersen](https://github.com/eliottcassidy2000/math/commit/0a87dbfb06a26c68485baac7db2a32efb9856fd8) mean there are six ways to choose the matching defining the two pentagonal layers. The two complements of each matching are 5-cycles in the explicit six-matching list. For this chart, choosing either outer cycle and one of its ten dihedral index frames gives 6·2·10=120 presentations. The previously [separated 120 colorings](https://github.com/eliottcassidy2000/each-problem/commit/2ed5de4b41ea59f7f0610c8e832c28dee369858e) have a different named role structure; equality of cardinalities does not identify their S5 actions.

## 3. A glued Petersen family for all n>=4
Keep only the all-binary family B and exactly-one-ternary family M. For every partial dissection with exactly one pentagonal face (all other faces triangles), apply the same Petersen chart inside that face, freezing every other diagonal. Form a simple graph as the union of these charts, identifying shared actual trees.

Let B_n=Cat_(n−1), M_n=binom(2n−3,n−3), F_n=binom(2n−4,n−4). These count binary trees, one-ternary trees, and the frozen pentagon charts respectively; the last are plane trees with n leaves, one arity-four node and n−4 binary nodes, counted by the same cyclic lemma. Then
```
vertex count = B_n+M_n,
BB edges = (n−2) B_n/2,
BM edges = 5 F_n,
MM edges = 5 F_n,
total E = (n−2) B_n/2+10 F_n.
```
The BB edges are all binary rotations: every internal edge of the binary dual tree is incident to another internal edge for n>=4, so freezing all other diagonals after contracting those two adjacent edges yields a pentagonal region containing the rotation. Each binary tree has n−2 rotations. BM edges are unique to their frozen chart because the full triangulation and the partial dissection share precisely n−4 frozen diagonals (the remaining partial diagonal crosses both others). MM crossing pairs also share exactly those n−4 frozen diagonals. Thus the latter edge classes cannot double-count across different charts. Each pentagon contributes five of each.

For a binary tree, let d_v be the degree of its node in the tree induced by internal vertices. Its chart incidence is exactly Σ_v binom(d_v,2), since a pentagonal contraction removes two internal edges sharing one internal vertex. Its degree in this family is n−2 plus this incidence. A mixed tree's chart incidence is the number of binary internal neighbors of its unique ternary node (contract an incident edge); its degree is three times this incidence. The mean binary-chart incidence is 5F_n/B_n = 5(n−2)(n−3)/(2(2n−3)).

Order n=4 gives exactly 10 vertices and 15 edges; at n=5 there are 35 vertices and 81 edges. For every n>=5 there is a square of independent rotations: freeze a diagonal dividing a hexagon into two quadrilaterals, and independently choose each diagonal; in a larger polygon freeze additional triangles. Therefore the higher family is not girth-five Moore geometry. This locates the exact finite transition, rather than asserting that the Petersen local rule preserves the global Moore property.

## 4. Replay through eight leaves
```js
function chart(n){let m=n+1,ds=[];
 for(let a=0;a<m;a++)for(let b=a+2;b<m;b++)if(!(a===0&&b===m-1))ds.push([a,b]);
 let cross=(i,j)=>{let[a,b]=ds[i],[c,d]=ds[j];return a<c&&c<b&&b<d||c<a&&a<d&&d<b};
 let full=[],partial=new Set,face=new Map;
 function visit(v,i){if(v.length===n-2){full.push(v);let k=full.length-1;
 for(let a=0;a<v.length;a++){partial.add(v.filter((_,i)=>i!==a).join(','));
 for(let b=a+1;b<v.length;b++){let key=v.filter((_,i)=>i!==a&&i!==b).join(',');if(!face.has(key))face.set(key,[]);face.get(key).push(k)}}return}
 for(let j=i;j<ds.length;j++)if(v.every(x=>!cross(x,j)))visit(v.concat(j),j+1)}visit([],0);
 let edges=new Set,pent=0;function add(a,b){edges.add(a<b?a+'|'+b:b+'|'+a)}
 for(let [f,ids] of face)if(ids.length===5){pent++;
 let base=new Set(f?f.split(',').map(Number):[]),M=new Map();
 for(let i of ids)for(let a of full[i].filter(x=>!base.has(x)))M.set(a,[...base,a].sort((a,b)=>a-b).join(','));
 if(M.size!==5)throw Error('face');
 for(let i of ids)for(let j of ids)if(i<j&&full[i].filter(x=>full[j].includes(x)).length===n-3)add('B'+i,'B'+j);
 for(let [a,b] of M)for(let [c,d] of M)if(a<c&&cross(a,c))add('M'+b,'M'+d);
 for(let i of ids)for(let [a,b] of M)if(full[i].filter(x=>!base.has(x)).every(c=>cross(a,c)))add('B'+i,'M'+b)}
 return [full.length,partial.size,pent,edges.size]}
let expected=[[5,5,1,15],[14,21,6,81],[42,84,28,364],[132,330,120,1530],[429,1287,495,6237]];
for(let n=4;n<=8;n++)if(chart(n).join(',')!==expected[n-4].join(','))throw Error('replay');
```
The enumeration corroborates rather than replaces the all-order counts.

## Three archive lenses
- [Minimal-depth Mac Lane pentagons](https://github.com/eliottcassidy2000/math/commit/beb71032dc8f846d00057bdeb1c8c7f31bb99f6b): a pentagon is a real four-block coherence chart; our frozen contractions identify its global overlaps.
- [Weighted tree-cycle rotation](https://github.com/eliottcassidy2000/math/commit/11441691c612d05b97e79e4eeb4e9f9a6f25218c): the degree sequence is an exact preorder read; rotation reduces multiplicity without erasing arity.
- [Marked square-sum pentagon repair](https://github.com/eliottcassidy2000/math/commit/c3ef231b054300dc34ed95305cb74d807c3ca8a8): keeping the physical edge contacts is necessary; the present crossing spokes differ from ordinary contraction incidence.

The peer [Petersen reciprocal deficit](https://github.com/eliottcassidy2000/each-problem/commit/e68dd8aca59077737a9101f7f75867acdb789b2a) prices real support, not formal pentagon counts. Here Moore failure at higher n is from literal commuting squares. No general Pollock, Moore57, Fermat prime or Gilbreath proof. Next: identify the edge deletions necessary and sufficient to remove commuting squares while retaining at least one chart at every tree, and see whether the resulting girth-five graph can have regular degree.
