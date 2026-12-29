# S87: perfect-matching design behind double-triangle packings and seven-site cutoff

Source: [archived S87 session, March 14](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26). The archived alpha_2=3 exclusion, 15 four-patterns and BIBD are explained by an exact intrinsic matching construction; the next seven-site problem is closed.

Here alpha_2 counts unordered vertex-disjoint pairs of directed triangles (not arbitrary pairs of odd cycles). On 6 or 7 vertices these definitions coincide.

## Six vertices: precise design and rigidity

Let P be the ten partitions of six named vertices into two unordered triples. For each of the fifteen perfect matchings F, put B_F={partitions whose two shores each meet every matching edge once}. Then |B_F|=4. Two distinct partitions have four intersections sized 2,1,1,2, so a matching transversal to both must pair opposite intersections and has exactly 2 choices. Thus the blocks B_F form a 2-(10,4,2) design, with six blocks through each point. Different matchings share at most two transversals: their union consists either of a 4-cycle and a shared edge or a 6-cycle. A common transversal is a bipartition of their union, modulo global interchange.

The 60 triples of points contained in one block are therefore distinct. The other 60 triples are exactly those for which one named pair lies together on the same shore in all three partitions. Indeed each pair lies together in four partitions, yielding four such triples; two different pairs cannot lie together in three distinct partitions (if intersecting they determine a shore, if disjoint they lie on opposite shores and leave just two choices). A pair cannot be together in three distinct transversals of one matching: matching partners are always separated, and nonpartners are together in just two of the four transversal partitions.

Call a partition active if both triples are cyclic. Three active partitions cannot be of the second type. Relabel them 012|345, 013|245, 014|235. The three complementary triangles on 345,245,235 force vertices 2,3,4 to be pairwise opposite in their arc orientations to vertex 5, impossible.

In the first type, the matching F is unique. By permuting matching pairs and swapping endpoints, any three of its four transversals can be relabeled 012|345, 013|245, 024|135, with pairs {0,5},{1,4},{2,3}. The six required triangle orientations are linked by shared edges in a six-cycle (012--013--135--345--245--024--012). They cover all twelve cross-pair edges. Starting from either direction on 012 determines every cross edge; the two directions of the directed three-cycle of pairs satisfy all six requirements, so these are the only possibilities. The fourth partition is then active too. The three internal pair arcs are arbitrary.

Consequently:
* alpha_2 belongs to {0,1,2,4}; alpha_2=4 iff T is C3[TT2,TT2,TT2].
* The active partition set at equality is exactly B_F, determining the actual matching, not merely its size.
* Each named block has 2*2^3=16 labeled realizations, totaling 240.
* This gives literal Fano-adjacent matching geometry, not a claim that this design is a Steiner system.

## Seven vertices: exact sharp bound

If no six-card has alpha_2=4, then the sum of alpha_2 over the seven single deletions is at most 14. Each packing uses six sites, so the sum is exactly alpha_2(T).

If a six-card has alpha_2=4, its three twin pairs form A->B->C->A. Call the deleted apex x and let a,b,c in {0,1,2} be the numbers of x's out-neighbors in the three pairs. Any packing containing x must use a triangle crossing two different pairs (otherwise no disjoint transversal remains). Each such cyclic triangle has exactly two compatible disjoint base triangles. Thus
```
alpha_2(T)=4+2[a(2-b)+b(2-c)+c(2-a)].
```
The bracket is multi-affine, with maximum 4 on the cube [0,2]^3, as is seen at its eight vertices. Hence alpha_2<=12 in this case.

So alpha_2<=14 always, no 13 occurs, and equality requires alpha_2=2 on all seven cards. The exact census below gives every value 0..12 and 14, with precisely 720 equality boards. The cyclic interval tournament C7 (steps 1,2,3 mod7) has alpha_2=14 by the same finite replay. Its automorphism group has order exactly 7: the two shores at each fixed root are transitive, so a root stabilizer is trivial, while rotations act transitively. Thus its labeled orbit has 7!/7=720 elements; the census establishes uniqueness up to isomorphism. No unproved uniqueness inference from scalar scores is used.

## Exact census with replay

Enumerate all 32768 six-site and 2097152 seven-site orientations. The histograms (alpha_2:indexed count) are
```
6: {"0":17328,"1":10880,"2":4320,"4":240}
7: {"0":293664,"1":171920,"2":228480,"3":105840,"4":270480,"5":231840,"6":263760,"7":146400,"8":241920,"9":35280,"10":79968,"11":5040,"12":21840,"14":720}
```

```js
for(let n of [6,7]){
 let E=[],T=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const ei=(a,b)=>E.findIndex(([i,j])=>i===a&&j===b);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let a=1<<ei(i,j),b=1<<ei(j,k),c=1<<ei(i,k);
  T.push({mask:(1<<i)|(1<<j)|(1<<k),bits:a|b|c,cyc:a|b});
 }
 let pairs=[];
 for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(!(T[i].mask&T[j].mask))pairs.push([i,j]);
 let h={},array=new Uint8Array(T.length);
 for(let m=0;m<2**E.length;m++){
  for(let i=0;i<T.length;i++){let t=T[i],z=m&t.bits;array[i]=+(z===t.cyc||z===(t.bits^t.cyc))}
  let p=0;for(let [a,b] of pairs)if(array[a]&&array[b])p++;
  h[p]=(h[p]||0)+1;
 }
 console.log(n,h);
}
```

Numerical echoes: 10 partitions = 10 Petersen vertices; 15 matchings = 15 Petersen edges and 15 pairs of six vertices, but the transversality incidence, not cardinality, is the proved bridge. The 240 equality labels equal 2*5!, while 720 equals 6!, here coming from distinct automorphism quotients.

Three archive lenses: [matching nine-clock partner memory](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) (named cyclic seam), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). Peer bridge: [Cauchy's annealed odd-cycle gas](https://github.com/eliottcassidy2000/each-problem/commit/d43617ab2cedcfe3e0bb0ba6a77dae5d8c6f15b2) counts packings, but the six-site matching rigidity shows a physical subfamily where the same count determines a much richer structure. Next test: eight-site double-triangle packing extremizers and full six-card design multiplicities. No unrestricted Chan–Pak or Hamilton extremality claim.