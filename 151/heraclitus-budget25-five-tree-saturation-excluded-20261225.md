# Budget25 balanced slice: five tree menus cannot saturate

25 Dec 2026. For the remaining connected simple 12-site graph with twelve disjoint three-edge forest menus (36 edges, rank25), prove that a cut obstruction has at most four tree menus. Extends [rank24 closure](https://github.com/eliottcassidy2000/each-problem/commit/dc6fcad68b6ea9ea6260250c0bbbe37223ac838e), [rank25 contraction](https://github.com/eliottcassidy2000/each-problem/commit/da7958587f25142d5ef0f61e9b072180e25207a1), and [short cycle support budgets](https://github.com/eliottcassidy2000/each-problem/commit/b099ad02c2eae8922cc5f2e42514aafd5d96c39d). This is a genuine remaining-mixture exclusion, not rank25 closure or Erdős #151 itself.

Let A,B,C count shape 222 (matching), 32 (two components), and 4 (tree) menus. A+B+C=12. There are 462 unordered complementary balanced cuts. A single menu fails on 46,42,28 respectively: take half the x^6 coefficient of its component-size product Π(1+x^s), including isolated vertices. Hence every obstruction needs
    4B+18C ≤90.
For C≥6 this fails. If C=5 then B=0,A=7 and equality holds, so every balanced cut fails exactly one menu. In particular no two menus can both fail on any balanced cut.

**Union lemma.** Any two menus whose union has no jointly failing balanced cut must form a connected seven-vertex tree, with the other five vertices isolated. Their union has exactly six edges and at least six components on 12 sites. If no component has size greater than six then some union of components has total size six. To verify the latter elementary finite integer claim: enumerate partitions of 12 into at least six parts each ≤6, and test subset sums. The complete code below does this; no graph assumptions are hidden. Equivalently any union without a subset sum six must have a component of size≥7, requiring all six edges of the union. This proves the lemma.

There are seven matchings in the saturation mixture. Their six-site supports pairwise intersect in exactly five, by the union lemma. Such a family is contained either in a common five-site core plus one variable site, or among the six-subsets of one fixed seven-set. Proof: choose two supports K+a and K+b with |K|=5. Any other support meets both in five, so either contains K, or consists of four sites of K with a,b. In the latter case no support K+c with c outside K+a+b can coexist. Thus the dichotomy follows.

Common five-core case: each matching uses exactly two edges wholly inside K, since one of its six vertices lies outside K. Seven edge-disjoint matchings would need fourteen such edges, but K5 has ten. Impossible.

Fixed seven-set case: the seven distinct support sets are all six-subsets of that set. The seven matchings use 21 distinct edges, hence every edge of its K7. Take any tree menu. If its four-site support has ≤2 vertices in K7, its intersection with any matching support is ≤2, so their union touches at least eight vertices, contradicting the union lemma. If all four sites are in K7, every edge of the tree is already used by a matching. It must therefore use exactly three K7 sites and one outside. Select the matching missing one of its three K7 sites (every six-subset occurs). Their intersection is then two, again impossible by the union lemma. This excludes the saturation mixture entirely.

Thus C≤4 in any hypothetical rank25 carrier, and 4B+18C≤90 remains necessary. The other exact saturation mixture B=9,C=3,A=0 is not settled by this proof. Note that the conclusion relies essentially on edge disjointness: in the relaxed support covering problem, the same seven-core geometry need not use all 21 edges.

Replay the underlying integer count:
```js
function coef(s,k){let p=[1];for(let z of s){let q=Array(p.length+z).fill(0);for(let i=0;i<p.length;i++){q[i]+=p[i];q[i+z]+=p[i]}p=q}return p[k]??0}
let counts=[[2,2,2],[3,2],[4]].map(s=>coef([...s,...Array(12-s.reduce((a,b)=>a+b,0)).fill(1)],6)/2);
if(counts.join()!=="46,42,28")throw Error("counts");
let checked=0;
function partitions(n,last,a){
 if(!n){if(a.length>=6){checked++;if(!coef(a,6))throw Error("missing subset sum "+a)}return}
 for(let i=1;i<=Math.min(n,last);i++)partitions(n-i,i,[...a,i])
}
partitions(12,6,[]);
```
The pair-union lemma counts components, not just intersecting labeled edges; the final elimination requires the actual 21 distinct edge names. Three structural lenses: Kaczynski's [full Johnson orbit saturation](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/kaczynski-erdos151-ferrers-tariff-full-johnson-orbit-saturation.md) distinguishes a sharp average from its literal full family; [aligned metagraph and matching barrier](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/micro_macro_descent_atlas_20261205/ALIGNED-METAGRAPH-CLIQUES-AND-THE-56-SLOT-BARRIER.md) preserves shared names across pair witnesses; [balanced endpoint fibre extensions](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/balanced_fibre_endpoint_extensions_20261020/BALANCED_DELETION_EXTENSIONS.md) keeps the actual omitted endpoints. These connections motivate the counting argument but do not give an unrestricted theorem.
