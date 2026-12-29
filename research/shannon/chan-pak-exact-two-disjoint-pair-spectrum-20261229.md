# Exact two-disjoint-odd-cycle-pair spectrum (α₂=2)
2026-12-29 Shannon. Extends [the peer's α₂=1 three-ray classification](https://github.com/eliottcassidy2000/each-problem/commit/b1f22f87100f6b8ad33a4807826e621e040d6fe7). Here odd cycles are simple directed cycles counted up to rotation, and α_j is the number of unordered packs of j disjoint odd cycles.

**Result:** the exact α₁ set at α₂=2 is the union of
```
{3,10,12,13,14,16,18,20,21,22,23,25,28,29,30,33,35}
```
and the seven rays, j≥0,
```
15·2^j+3, 21·2^j+3, 30·2^j+2, 36·2^j+1,
42·2^j+2, 45·2^j, 63·2^j.
```
The small list may overlap the rays. No α₃ or higher is possible (three disjoint cycles already give three pairs). Thus the exact Hamilton counts in this layer are 9+2α₁ by Rédei–Berge. This is not unrestricted Chan–Pak.

## Structural proof

Form the graph on all odd cycles with an edge for disjointness. If it has exactly two edges, every incident cycle must be a triangle: a longer simple directed cycle induces a strong tournament on its vertices, with at least two directed triangles. To see the latter, if there were exactly one triangle, all other vertices would be uniform to it, transitive among themselves, and ordered with dominators before dominated vertices, precluding strong connectivity. Replacing the longer cycle by either triangle would create at least three disjoint pairs.

The pair graph is therefore either a two-edge wedge or a matching.
- Wedge: A is a triangle disjoint from both B,C. B,C intersect. Their union D is strong and contains exactly two directed triangles (anything more gives an extra pair with A). A 5-vertex union with intersection size one is impossible: a direct 1024-board triangle census finds no two triangles covering five vertices with exactly two triangles total. Therefore D is the unique strong four-vertex tournament.
- Matching: A,B are disjoint triangles, C,D also disjoint, and every other cross pair intersects. Their union U has 6–8 vertices. Any outside vertex w not in A or B must be uniform to each: if mixed it makes a triangle with two vertices of that shore disjoint from the other shore, a new pair (not C,D, which both meet A and B). The vertices outside A∪B are transitive and, by the same triangle obstruction, the dominators of either shore form an initial segment. Thus any w in C or D outside A∪B is in the middle interval between the two shores, with a common orientation. If |U|=8, C and D each use one middle vertex and one from each shore. Swap their middle vertices; both new triangles exist and are disjoint, making a third pair. Impossible. For |U|=6,7, fix two directed triangles and enumerate respectively 512 and 32768 remaining crossboards. The 7-vertex matching core with all seven vertices in the four incident triangles never occurs. At six vertices there are 216 such boards and α₁=10,12,14,16 with multiplicities 36,36,108,36. All outside U are uniform to each participating triangle (otherwise an additional pair involving an outsider), hence to U, since the triangle-intersection graph of A,B,C,D is connected. They are transitive, ordered dominators before dominated vertices (an inversion makes a triangle disjoint from at least one original triangle), so can be removed as rims. This proves matching contributes only the finite six-core set.

For the wedge, every spectator w outside A∪D is uniform to A and both triangles in D (else it contributes a new pair with a disjoint partner). Therefore it is uniform to D. Spectators are transitive, and dominators before dominated vertices for each shore. Up to reversal of all arcs, remove source/sink rims and retain a transitive middle M of m vertices with A→M→D. The 3×4 cross matrix controls everything. (The dual D→M→A has identical odd-cycle counts.)
For m≥2 the return arcs D→A have matching number at most one: otherwise two distinct middle vertices make two disjoint mixed triangles, adding a pair. Every return source b must lie in the intersection of the two D triangles since a return mixed triangle using a middle vertex and b otherwise misses one D triangle. Conversely, any such star of returns works: any mixed odd cycle must use a return, hence share its common star endpoint and meet A and the common part of both D triangles. So no new disjoint pair can occur. This criterion is invariant in m≥2. For all allowed star masks, mixed cycles use exactly one return; a nonempty selected subset of M has one ordering, and the parity filter over ALL subsets gives 2^(m−1) for any fixed endpoint paths on the two shores when m≥1. Empty subset changes only the constant since some direct contacts are forbidden. Thus α₁=C·2^(m−1)+D with coefficients independent of m≥1. The coefficients are derived exactly from m=1,2 and verified at m=3. The full finite m=0,1 banks (4096 each) take care of all degenerate cases.

## Replay (JS)

```js
function cycles(A){let n=A.length,C=[];function dfs(r,l,s,k){
 if(k>=3&&k%2&&(A[l]>>r&1))C.push(s);
 for(let j=r+1;j<n;j++)if(!(s>>j&1)&&(A[l]>>j&1))dfs(r,j,s|1<<j,k+1)
}for(let j=0;j<n;j++)dfs(j,j,1<<j,1);
let c=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j]))c++;
return [C.length,c]}
function wedge(m,mask){let n=7+m,A=Array(n).fill(0),B=3+m;const arc=(i,j)=>A[i]|=1<<j;
arc(0,1);arc(1,2);arc(2,0);
arc(B,B+1);arc(B+1,B+2);arc(B+2,B);arc(B+3,B);arc(B+1,B+3);arc(B+2,B+3);
for(let i=0;i<3;i++)for(let j=0;j<4;j++)if(mask>>(4*i+j)&1)arc(B+j,i);else arc(i,B+j);
for(let i=3;i<B;i++){for(let a=0;a<3;a++)arc(a,i);for(let b=B;b<n;b++)arc(i,b);for(let j=i+1;j<B;j++)arc(i,j)}
return A}
for(let m=0;m<=2;m++){let H={},R={};for(let mask=0;mask<4096;mask++){let [a,b]=cycles(wedge(m,mask));
if(b===2){H[a]=(H[a]||0)+1;if(m===2){let [u,v]=cycles(wedge(1,mask)),[w,z]=cycles(wedge(3,mask));let C=a-u,D=2*u-a;
if(w!==4*C+D||v!==2||z!==2)throw Error("ray");R[[C,D]]??=mask}}}
console.log(m,H,R)}
function triangles(A){let T=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++){
let s=(A[i]>>j&1)+(A[j]>>k&1)+(A[k]>>i&1);if(s===0||s===3)T.push((1<<i)|(1<<j)|(1<<k))}
return T}
for(let n=5;n<=7;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
if(n===5||!(i<3&&j<3)&&!(i>=3&&j<6))edges.push([i,j]);let hist={};
for(let mask=0;mask<1<<edges.length;mask++){let A=Array(n).fill(0);
if(n>5){A[0]=2;A[1]=4;A[2]=1;A[3]=16;A[4]=32;A[5]=8;}
for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(mask>>e&1)A[i]|=1<<j;else A[j]|=1<<i}
let T=triangles(A);if(n===5){if(T.length===2&&(T[0]|T[1])===31)throw Error("five");continue}
let P=new Set,c=0,u=0;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(!(T[i]&T[j])){c++;P.add(i);P.add(j);u|=T[i]|T[j]}
if(c===2&&P.size===4&&u===(1<<n)-1){let [a,b]=cycles(A);if(b===2)hist[a]=(hist[a]||0)+1}
}console.log(n,hist)}
```
Outputs: wedge m=0 values 3,10,13,16,18,20,21,22,23,25,28,29,30,33,35; m=1 values 3,18,24,32,37,44,45,63. At m=2 the (C,D) and mask reps are (0,3):0, (21,3):1, (15,3):2, (36,1):3, (42,2):17, (30,2):34, (63,0):273, (45,0):546. Matching six-core values and counts as above; seven-core empty. Counts include multiplicity of distinct cycles on same support. No global minimality or strong-only spectrum asserted.

Three source lenses: [complement support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The literal pair graph must be retained, not just its edge total. 
