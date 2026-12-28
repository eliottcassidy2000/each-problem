# Archive pass 1164 — exact first exponential scale of ordinary metagraph pentagons

Source [Opus S170](https://github.com/eliottcassidy2000/math/commit/78069e5df131424dc67258885ced4192647b27cb), index 900/raw 901, computes the independence and clique polynomials of the ordinary tournament isomorphism-class single-arc graph. The [earlier Gauss triangle theorem](https://github.com/eliottcassidy2000/each-problem/commit/706348a1966b308f4e49412a23d2f27a901ad058) identifies the local relabeling diamond and its leading triangle count. We extend that geometry to *all simple five-cycles*, separating chorded from induced. Nothing here asserts that a cycle in this quotient is a directed cycle of a tournament.

Let V=A000568(n), M=binom(n,2), h=n−2, F=binom(n−2,2), p=2^(-(n−2)). Let C5 be the number of simple unoriented length-five cycles and J5 the number of induced length-five cycles in the ordinary class graph (no loops, no multiple edges). Then for some absolute constant C, as n grows,

 C5 = V M p [3hF+12h(h−1)] + O(V n^C 2^(-2n)),
 J5 = V M p ·6h(h−1) + O(V n^C 2^(-2n)).

In particular the leading pentagons are triangle prisms and overwhelmingly chorded: C5~3F times the simple triangle count, whereas J5/C5~4/(n−2). The induced term comes from two marked exterior contacts, not a triangle with an unrelated cube direction.

## 1. Local isolation and the rare exceptional boards

Use the exact quotient lifting property: any length-five quotient walk lifts from a chosen labeled T to another labeled representative by five physical arc flips. A closed walk ends at σT and the physical endpoint discrepancy is odd and at most5. A simple cycle cannot contain a loop step in the quotient.

Call a board bad if a permutation moving ≥3 vertices maps it to distance at most20. Under the uniform labeled cube this probability is O(n^C 2^-2n). Here is the signed-orbit count: for a given discrepancy mask of weight≤20, each edge orbit has at most two possible choices of anchor bit, so its probability is at most 2^(-deficit), where deficit is M minus the number of unordered-edge orbits. There are O(M^20) masks. For a permutation moving k=3 or4 vertices the deficit on moved-to-fixed edges alone is at least 2(n−k), since at most floor(k/2) nontrivial cycles occur. For k=5..8 that deficit is at least ceil(k/2)(n−k); sum only polynomially many permutations in these finite ranges. For 9<=k<=n/2 the moved slots bound gives deficit ≥ k(3n/8−1/2), hence a negligible geometric tail after n^k choices. For k>n/2 the deficit is Ω(n²). This is the same finite-discrepancy argument as the triangle theorem, with a larger fixed budget.

On a good board with any nontrivial close permutation at distance≤5, it must be a transposition τ=(a b), and it is the unique transposition of discrepancy at most10: another one would give a product moving ≥3 names with discrepancy at most15. In the whole radius-five labeled ball, two representatives at distance zero after relabeling can therefore be related only by identity or τ, because each such relation induces a permutation within distance10 of the original T. Similarly any quotient edge between two representatives in the radius-four ball can only be a physical edge or its τ-image. Thus the small quotients below have no hidden identifications or extra chords.

Write d for the number of exterior vertices w for which a and b disagree in their contacts to w. The discrepancy with τ is 1+2d. A fixed pair has probability binom(h,d)p of that exterior-disagreement count, so d≤2 is necessary for a pentagon through T. For a good board at most one such pair exists.

## 2. Literal quotient blocks

On the mutual arc and one exterior contact, τ acts as
(a,b,c)↦(1−a,c,b)
on Q3. Its simple quotient is K4 minus one edge, with two equal-contact nodes (degree2) and two mixed nodes (degree3). Each equal node belongs to one triangle; each mixed node to two. An edge between two vertices outside the transposition's pair is an unaffected direction, so adjoining it gives the Cartesian product of this quotient with K2. This eight-node prism has 12 simple pentagons, five through each equal node per layer and ten through each mixed node per layer. Every one has a chord: the three horizontal steps project to a triangle, and two opposite vertical steps replace one triangle edge by the length-three route across the other layer. There are six pentagons per triangular prism, and each triangle prism shares no pentagon with the other triangle prism.

On the mutual arc and two exterior contacts, τ acts as
(a,b,c,d,e)↦(1−a,c,b,e,d)
on Q5. Its simple quotient has 16 nodes and exactly 96 simple pentagons, of which 48 are induced. The exact number through a node with j=0,1,2 mixed contacts is respectively

   simple: 16,30,44;
   induced: 4,14,28.

These are exact finite local counts. The following replay verifies them by enumerating the 32 words, folding by τ, then counting simple cycles up to rotation and reversal and checking chordlessness:
```js
function flip(x){let y=x^1;for(let a of [1,3])if(((x>>a)^(x>>(a+1)))&1)y^=(1<<a)|(1<<(a+1));return y}
let rep=[],map=[];for(let x=0;x<32;x++){map[x]=Math.min(x,flip(x));if(map[x]===x)rep.push(x)}
let adj=new Map(rep.map(x=>[x,new Set()]));
for(let x of rep)for(let k=0;k<5;k++){let y=map[x^(1<<k)];if(y!==x)adj.get(x).add(y)}
let all=new Set,ind=new Set;
function visit(P){
 if(P.length===5){if(!adj.get(P.at(-1)).has(P[0]))return;
  let form=[];for(let p of [P,[...P].reverse()])for(let i=0;i<5;i++)form.push([...p.slice(i),...p.slice(0,i)].join(","));
  let key=form.sort()[0];all.add(key);let chord=false;
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(j!==i+1&&!(i===0&&j===4)&&adj.get(P[i]).has(P[j]))chord=true;
  if(!chord)ind.add(key);return
 }
 for(let y of adj.get(P.at(-1)))if(!P.includes(y))visit([...P,y])
}
for(let x of rep)visit([x]);if(all.size!==96||ind.size!==48)throw Error("counts");
let groups={};for(let x of rep){
 let j=+!!((x>>1^x>>2)&1)+ +!!((x>>3^x>>4)&1);
 let a=[...all].filter(q=>q.split(",").map(Number).includes(x)).length;
 let b=[...ind].filter(q=>q.split(",").map(Number).includes(x)).length;
 (groups[j]??=[]).push([a,b])
}
```
Observed groups: {"all":{"total":96,"groups":{"0":[16,16,16,16],"1":[30,30,30,30,30,30,30,30],"2":[44,44,44,44]}},"induced":{"total":96,"induced":48,"groups":{"0":[4,4,4,4],"1":[14,14,14,14,14,14,14,14],"2":[28,28,28,28]}}}.

## 3. Every good-board pentagon is accounted for

The physical endpoint difference set has cardinality 1+2d. A five-edge flip path has these arcs with odd multiplicity and all other flipped arcs with even multiplicity.

If d=2, the difference contains exactly five edges (mutual and the two exterior pairs), so precisely the Q5 local quotient applies.

If d=1, three required edges occur once and one extra repeated direction occurs twice. If this is one of the three existing directions, the local quotient has only four vertices and cannot contain a pentagon. If it is a different exterior contact, it belongs to another transposition pair and the Q5 quotient applies. If it is unaffected, the prism applies. Thus the good-board pentagons are exhausted by one mixed contact plus one extra contact or one unaffected edge.

If d=0, the mutual arc occurs oddly and the remaining occurrences are repeats. If no repeated direction belongs to an exterior contact then the mutual arc projects to a loop, and no simple odd cycle is possible. With only one exterior contact and no unaffected direction the Q3 quotient is too small. With one exterior contact and one unaffected direction we obtain exactly the prism; with two exterior contacts the Q5 quotient applies. There is no room for anything else in five steps (an ineffective repeat can only reduce support). These cases also include the possible multiplicity-three of a required arc, since such paths use fewer physical directions.

No case is counted twice: local quotient identities only exchange the two directions within a fixed exterior contact and the mutual sign, so two different contact-label sets cannot yield the same five-cycle. Every Q5 pentagon uses both contacts (one alone gives at most four nodes); every prism pentagon uses its one unaffected edge as well as its contact. Our good-board radius argument excludes additional quotient chords as well as identifications.

Accordingly through a good board, the counts for the unique close pair are:

| d | all simple C5 | induced C5 |
|---|---|---|
|0|5hF+16 binom(h,2)|4 binom(h,2)|
|1|10F+30(h−1)|14(h−1)|
|2|44|28|

Average over the physical pair and its disagreement count, obtaining expected incidences

 simple: M p [15hF+60h(h−1)],
 induced: M p ·30h(h−1).

Excluding bad boards changes these by at most a polynomial times 2^-2n, since each five-cycle incidence count is bounded by M^5. To convert labeled averages to class-uniform averages, weight by |Aut(T)| and normalize. The same signed-orbit estimate for nonidentity automorphisms (all vertex cycles odd) gives E|Aut(T)|=1+O(poly(n)2^-2n); even with the polynomial incidence bound their contribution is within the stated error. Multiply by V and divide by five vertices per cycle, proving both formulas.

Three fresh archive lenses: [pentagonal prism/dual bipyramid weight benchmark](https://github.com/eliottcassidy2000/math/commit/5035640dc9a031aa068b756f46611615e71d7) treats a different prism, but here it motivates retaining the local carrier rather than only vertex count; [aligned metagraph clique certificates](https://github.com/eliottcassidy2000/math/commit/d8ed2d19b80062920c042b0408908e5e28e5fb06) warn that projected edges must be simultaneously lifted; [signed cycle-type rigidity](https://github.com/eliottcassidy2000/math/commit/d9ef14ef659673df3eca202d046249b4c07cfa99) concerns the signs of the orbit carrier before aggregation. The immediately preceding [hexagon neutral-flip term](https://github.com/eliottcassidy2000/each-problem/commit/8a3bad7aad21944713e35e1640a3c62cf7e9e955) is a different rare event: silent edges themselves, not induced cycles in their surrounding class graph. Next: extend the fixed odd-length cycle inventory using the quotient of Q_(2r+1) and separate the leading free-prism count from the induced count. No arbitrary-length formula or independence polynomial is asserted from this single spectral scale.
