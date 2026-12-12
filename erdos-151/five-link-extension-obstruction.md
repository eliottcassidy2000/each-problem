# The five-vertex link obstruction is two triangles sharing a vertex

In the [order-36 clique reinsertion approach](https://github.com/eliottcassidy2000/math/commit/eea8b2ff168762aed5ab702a9f730eff285485e8) the four outside neighbor sets of each K4 are disjoint and the difficulty is inside a marked five-vertex link. Here is an exact local obstruction classification.

Color the present edges of a K4-free five-vertex graph red or blue so neither color has a triangle. A new vertex adjacent to all five cannot extend this given coloring **if and only if** the colored link contains the following six-edge pattern as a subgraph, up to vertex and color changes:
```
red:   04,14,23
blue:  01,24,34
```
It consists of two triangles sharing center 4. On one triangle the two spokes have one color and the base the other; its companion has the reverse colors. This is not just a dense link: six edges suffice.

To check necessity finitely, enumerate the 3^10 ternary edge states (missing, red, blue), discard any with a K4 or monochromatic triangle, and for each test all 2^5 possible spoke colorings. In each failure look for the displayed pattern using all 120 permutations, and the two global color choices. The exact labeled counts of bad states with six, seven, and eight edges are 30, 360, 240; no other edge count occurs. All 630 contain the displayed forcing motif. The following replay includes both tests. For sufficiency without computation, if the spoke to 4 is red then the spokes to 0,1 are forced blue and violate edge 01; if it is blue then the spokes to 2,3 are forced red and violate edge 23.

```js
const E=Array.from({length:5},(_,i)=>Array.from({length:4-i},(_,j)=>[i,i+j+1])).flat();
function perm(A){return A.length?A.flatMap((x,i)=>perm(A.filter((_,j)=>i!==j)).map(P=>[x,...P])):[[]];}
const P=perm([0,1,2,3,4]),out={};
for(let z=0;z<3**10;z++){
 let b=z,s=0,G=Array.from({length:5},()=>Array(5).fill(0));
 for(const [i,j] of E){G[i][j]=G[j][i]=b%3;s+=+(b%3!==0);b=b/3|0;}
 if([0,1,2,3,4].some(v=>E.every(([i,j])=>i===v||j===v||G[i][j])))continue;
 let bad=false;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)
  if(G[i][j]&&G[i][j]===G[i][k]&&G[i][j]===G[j][k])bad=true;
 if(bad)continue;
 const accepts=Array.from({length:32},(_,m)=>m).some(m=>E.every(([i,j])=>!G[i][j]||G[i][j]!==1+(m>>i&1)||G[i][j]!==1+(m>>j&1)));
 const motif=P.some(p=>[1,2].some(c=>[[0,4],[1,4],[2,3]].every(([i,j])=>G[p[i]][p[j]]===c)&&[[0,1],[2,4],[3,4]].every(([i,j])=>G[p[i]][p[j]]===3-c)));
 if(accepts===motif)throw Error("classification");
 if(!accepts)out[s]=(out[s]??0)+1;
}
if(JSON.stringify(out)!=='{"6":30,"7":360,"8":240}')throw Error(out);
```

This replaces arbitrary five-link extension with a precise recoloring condition: avoid a pair of oppositely colored forcing triangles on a shared corner. If all disjoint outside links of an inserted K4 avoid this pattern in the same exterior coloring, their spokes extend independently and the internal K4 can be colored by the usual two triangles-free colors. This does not provide a jointly avoiding coloring for all links or settle the separate K4-free lane at order 36.
