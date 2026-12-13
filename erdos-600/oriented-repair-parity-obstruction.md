# An undirected book repair need not lift to a cyclic tournament repair

In [Erdős #600](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean), the first gap compares graphs whose edges all have exactly one triangle with graphs whose edges have one or two. An orientation that makes those triangles directed cycles is extra data. Here a 12-vertex connected graph admits five simultaneous undirected insertions at book cap two, but at most four of those same five can become directed triangles while keeping the old triangles cyclic. The obstruction persists at arbitrary size.

## Exact orientation test

In a graph in which every edge lies in exactly one triangle, the old triangles are edge-disjoint. Choose a reference cyclic orientation of each triangle; all old cyclic orientations are obtained by choosing independent reversal bits x_i. For an added edge ab with unique old witness c, the old legs ac and bc belong to different triangles i and j (otherwise ab was already an edge). Let h_i and h_j record whether each reference leg points out of c. The new triangle can be cyclic precisely when these two legs point oppositely after reversal, which is the equation x_i xor x_j = 1 xor h_i xor h_j. If these equations hold, the direction of ab is then forced. When added edges form a matching, every triangle contains at most one added edge, so this is the complete test: all requested triangles can be cyclic iff the signed constraint graph has zero XOR around every cycle. The direction of any other missing pair can be chosen freely to complete an ambient tournament; its unmarked triangles are not part of this test.

If additionally the repairs use distinct old legs, all undirected insertions respect cap two: each old edge gains at most one page, and each new edge gains exactly one. Thus the book bound and cyclic lift are distinct constraints.

## A literal five-cycle obstruction

On labels 0,…,11 use exactly the edges of the following ordered old triangles, taking the listed cyclic order as reference:
```
0: (11,9,8)      1: (1,3,9)      2: (10,11,6)
3: (2,9,5)       4: (4,0,6)      5: (1,4,7)
```
The old graph has exactly those six triangles. Request the following edges with their old witnesses:
```
edge     witness    old triangle bits   required XOR
1--8       9              1,0                1
3--4       1              1,5                1
6--7       4              4,5                0
0--11      6              4,2                1
9--10     11              0,2                0
```
The five added edges form a matching; all ten old legs are distinct. The signs sum to one around the cycle 0–1–5–4–2–0. So all five undirected insertions are legal, but cyclic lifting of all five is impossible. Any four lift: their constraint graph is a forest. Copying the example m times and identifying the same degree-two vertex (label 2) in all copies gives a connected graph on 11m+1 vertices; each copy meets the others only at that vertex, no repair touches it, and all page counts and constraints are unchanged. The marked repair gap is exactly m. This is not an extremal construction for #600 and does not settle either of its two limits; it rules out an orientation-preserving lift of an arbitrary selected undirected repair, even for connected graphs with bounded book size.

```js
const T=[[11,9,8],[1,3,9],[10,11,6],[2,9,5],[4,0,6],[1,4,7]];
const L=[[1,8,9],[3,4,1],[6,7,4],[0,11,6],[9,10,11]];
const E=Array.from({length:12},()=>Array(12).fill(-1));
const pair=(a,b)=>a<b?a+','+b:b+','+a;
for(let i=0;i<T.length;i++)for(let j=0;j<3;j++){
 const a=T[i][j],b=T[i][(j+1)%3];
 if(E[a][b]>=0)throw Error('old edge repeated');E[a][b]=E[b][a]=i;
}
let n=0;
for(let a=0;a<12;a++)for(let b=a+1;b<12;b++)for(let c=b+1;c<12;c++)
 if(E[a][b]>=0&&E[b][c]>=0&&E[a][c]>=0)n++;
if(n!==6||new Set(L.flatMap(([a,b])=>[a,b])).size!==10||
 new Set(L.flatMap(([a,b,c])=>[pair(a,c),pair(b,c)])).size!==10)
 throw Error('geometry');
const X=L.map(([a,b,c])=>{
 const common=E[a].flatMap((i,k)=>i>=0&&E[b][k]>=0?[k]:[]);
 if(E[a][b]>=0||String(common)!==String(c))throw Error('witness');
 const i=E[a][c],j=E[b][c];
 const out=(i,v)=>+(T[i][(T[i].indexOf(c)+1)%3]===v);
 return [i,j,1^out(i,a)^out(j,b)];
});
const best=Math.max(...Array.from({length:64},(_,m)=>
 X.filter(([i,j,h])=>(((m>>i)^(m>>j))&1)===h).length));
if(best!==4)throw Error('orientation gap');
```

## Every such repair lifts after at most a connected double cover

The parity obstruction above is exact on the original graph, but it can always be removed by doubling the vertices, while keeping every undirected page and every marked repair. Assume the same hypotheses: one old page per edge, a matching of proposed edges with unique witnesses, and distinct old repair legs.

For each old triangle i and each of its vertices v choose a bit b(i,v). For a repair at witness c, request
`b(i,c) xor b(j,c) = 1 xor h_i xor h_j`
on the two old triangles supporting its legs. These equations are now independent between distinct witnesses. At a fixed witness c the signed constraint graph has degree at most two, since each old triangle has only two edges at c and the repair legs are distinct. On any constraint cycle at c, including a two-edge parallel cycle, each triangle uses both of its legs at c. In a cyclic orientation exactly one points out of c, so the XOR of all signs is the parity of the cycle length plus the same parity from the leg directions, hence zero. Therefore all the new equations are solvable.

Lift each original vertex v to (v,0),(v,1). For old edge uv in triangle i use voltage b(i,u) xor b(i,v): a lift joins the two labels differing by that bit. Triangle voltages sum to zero, so every old triangle lifts as two triangles, with sheet label s given by vertex label xor b(i,v). Orient the s=0 copy as the reference and reverse the s=1 copy. At a lifted repair witness (c,z), the two sheet labels differ by b(i,c) xor b(j,c), precisely the bit needed for the two repair legs to point opposite ways. Insert the new lifted comparison with voltage equal to the XOR of its legs and give it the forced cyclic direction.

This is a double cover of the fully repaired graph. Every old triangle lifts, every new triangle lifts, and there are no other triangles upstairs: a triangle projects to three distinct vertices of the base, which has exactly its old triangles and the specified unique-witness triangles (the added edges are a matching). Thus page counts are preserved exactly and all marked triangles are cyclic. One may complete the remaining comparisons arbitrarily to an ambient tournament. If the connected base had an obstruction, this cover must itself be connected. Otherwise its two components each project isomorphically to the base and either component would give the forbidden cyclic orientation. In particular, on connected hosts the minimum covering degree is exactly one for a consistent repair and two for an inconsistent one.

This resolves the orientation obstruction under a change of order, not the same-order extremizer repair required by Erdős #600.
