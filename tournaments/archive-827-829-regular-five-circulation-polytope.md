# Transfers 827–829: the actual five-vertex regular-orientation polytope

Sources: [827, proposed 24-cell identification](https://github.com/eliottcassidy2000/math/commit/192db869498b63a879318d6badc877fda89991ba), [828, simplex-dimension correction](https://github.com/eliottcassidy2000/math/commit/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf), [829, Cayley–Dickson analogy](https://github.com/eliottcassidy2000/math/commit/fa4d65b2fe7ca575bca4f60a3c5aaa09922e7803).

The **orientation polytope** has dimension six, not four, and has proper face vector **(24,144,310,290,120,20)**. Its triangular-reversal graph is a connected bipartite 5-regular Cayley graph on S4, not the 24-cell graph. Its actual polytope graph has degree 12. The 24 regular tournaments are real, and each is self-converse; the proposed identification with the 24-cell fails for both natural notions of adjacency.

## Which space and which edges?
Use ten coordinates x_e in [0,1], one for each freely chosen orientation relative to a fixed orientation. The prescribed outdegrees 2 impose the signed vertex-edge incidence equations. The all-halves point is strictly interior in that affine subspace, of dimension 10−4=6. Every fractional point with a fractional cycle can be perturbed both ways around that cycle. A nonempty fractional forest would have a leaf, contradicting integrality of the net flow there. This proves integrality of the polytope without a total-unimodularity assumption and shows it is the convex hull of the actual regular orientations.

Given any two vertices, their smallest common face fixes precisely the arcs on which they agree: their midpoint is strict on all other coordinates. On the remaining support G its affine dimension is |E(G)|−5+c(G), counting isolated sites in c(G). The oriented disagreement is balanced, so it is a disjoint-edge union of directed cycles. Dimension one holds precisely for a single simple directed cycle. Thus every face can be enumerated by fixing coordinates to 0 or 1 and merging identical vertex masks; the same relative-interior argument, now with the average of a face's vertices, computes its dimension. The replay walks those intersections and recovers the entire f-vector.

At the base orientation i→j iff j−i is 1 or 2 mod 5, the 24 relabelings fixing 0 are distinct. In fact an automorphism fixing 0 would have to fix its out- and in-neighbor pairs pointwise, since it preserves the directed edge inside each pair. The 24 relabelings therefore exhaust the census, and reflection i↦−i gives converse. For triangle adjacency the five generating permutations on {1,2,3,4} are (12),(23),(34),(1234),(1432): substitute these five in the base formula; their disagreements have size three, and there are exactly five cyclic triples (10−5 binom(2,2)). All generators are odd and the three adjacent transpositions generate. The ordinary labeled action of S5 is faithful, whereas the 24-cell has symmetry group of order 1152, not divisible by five. In particular an equivariant identification with the latter full incidence structure is impossible as well.

## Archive corrections
A tournament orients edges of an (n−1)-simplex; this dimension is the dimension of the supporting simplex, not of the space of choices. At five the raw cube has dimension ten, and a fixed regular score fiber dimension six. Reporting all three dimensions resolves the apparent correspondence. For the ordinary order-five isomorphism flip graph see the [separate genus-two correction](https://github.com/eliottcassidy2000/each-problem/commit/1bf5c6807217ae09bcd4232fc18c8803c9f84ead). Neither exact construction gives a Cayley–Dickson doubling map. At the first score obstruction, nonregular five-site fibers already have distinct Hamilton counts, while the [score-fiber means](https://github.com/eliottcassidy2000/each-problem/commit/ef4cfbe477510ff47e53ccdfd6367362bf210d2c) have no majorization reversal through order eight. No claim is made here about first nonreal roots, Paley optimality, or a property loss at 33.

## Exact replay
```js
const v=[], E=[];
for(let j=0;j<5;j++)for(let i=0;i<j;i++)E.push([i,j]);
for(let m=0;m<1024;m++){
 const d=Array(5).fill(0);
 E.forEach(([i,j],k)=>d[m>>k&1?i:j]++);
 if(d.every(x=>x===2)) v.push(m);
}
const sets=new Set([2**24-1]);
for(let e=0;e<10;e++){
 let cur=0;
 v.forEach((m,j)=>{if(m>>e&1)cur|=1<<j;});
 for(const s of [...sets]){sets.add(s&cur);sets.add(s&~cur);}
}
const f=Array(7).fill(0);
for(const s of sets){
 if(!s)continue;
 let a=1023,b=0;
 v.forEach((m,j)=>{if(s>>j&1){a&=m;b|=m;}});
 const free=a^b,p=[0,1,2,3,4],rt=i=>p[i]===i?i:rt(p[i]);
 let g=0;
 E.forEach(([i,j],e)=>{if(free>>e&1){g++;p[rt(i)]=rt(j);}});
 f[g-5+p.filter((x,i)=>x===i).length]++;
}
if(String(f)!=="24,144,310,290,120,20,1")throw Error(f);
```
