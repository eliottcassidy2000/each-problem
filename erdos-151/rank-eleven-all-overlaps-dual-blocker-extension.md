# The two rank-eleven cores glue along every overlap

The [nine-vertex selector extension](https://github.com/eliottcassidy2000/each-problem/commit/7ee4431e9cb563ab3bba74c4aef04b09a8e6bc97) extends to boundaries of size ten and eleven by a dual blocker calculation. Size twelve is vacuous. Thus for either of these exact cores, **any overlap** with a graph already carrying a triangle-free maximal-clique selector is allowed, provided no edge joins the two interiors. Old marks stay unchanged, and every core maximal clique not contained in the boundary gets a new mark. This is not an unrestricted exterior theorem.

Let S be the overlap. Consider inclusion-minimal new-edge sets X that hit all required maximal cliques and contain no triangle formed entirely of new edges. For each X write F(X) for the old physical edges that close a triangle with two edges of X. A boundary set Q permits X precisely if Q misses F(X), i.e. their intersection is empty. In a triangle containing both old and new edges there cannot be two old edges: their three endpoints would all be in S.

To generate the inclusion-minimal forbidden-edge lists, branch on an unhit required clique and add any edge that does not create a fully new triangle. Every viable X has a surviving branch and it terminates as soon as all cliques are hit. Discard any branch whose accumulated F already contains an earlier complete F. This is safe because F grows with X and the earlier completion suffices whenever any descendant would. Store only the minimal F masks. An empty F gives a completion for all Q, including when the original boundary graph itself contains triangles.

Otherwise a nonextendible triangle-free Q would be a triangle-free hitting set for this small family of masks. Branch on an unhit mask, selecting any of its old edges not creating an all-old triangle. Completeness again follows by choosing an edge of the hypothesized Q at each step. Every such search fails on these two carriers:

| Boundary size | Canonical cross rows | Universal / total overlaps | Largest minimal-mask family | Dual nodes summed | Maximum per overlap |
|---|---|---:|---:|---:|---:|
| 10 | 11,21,30,38,45,51 | 51 / 66 | 20 | 78 | 8 |
| 10 | 11,13,23,46,50,52 | 56 / 66 | 50 | 113 | 66 |
| 11 | 11,21,30,38,45,51 | 6 / 12 | 11 | 21 | 4 |
| 11 | 11,13,23,46,50,52 | 8 / 12 | 11 | 18 | 6 |

The dual stage uses just 230 calls overall. The relevant boundary can have 32 old edges, so its mask uses arbitrary-width integers. This count is about the dual stage, not about the cost of constructing the mask families.

## Exact replay

```js
function dual(R,j) {
const A=Array.from({length:12},(_,i)=>(i<6?63:4032)^(1<<i)),F=4095,CM=[],pop=x=>{let y=0;for(;x;x&=x-1)y++;return y};R.forEach((m,i)=>{for(let k=0;k<6;k++)if(m>>k&1)A[i]|=1<<(k+6),A[k+6]|=1<<i});
for(let m=1;m<=F;m++){let c=F,o=true;for(let i=0;i<12;i++)if(m>>i&1){if((A[i]&m)!==(m^(1<<i))){o=false;break}c&=A[i]}if(o&&!c)CM.push(m)}
const stats={boundary:0,full:0,totalBank:0,maxBank:0,nodes:0,maxNodes:0,largestRelevant:0};const records=[];
for(let S=1;S<=F;S++)if(pop(S)===j){stats.boundary++;const D=F^S,N=[],B=[],Nid=Array.from({length:12},()=>Array(12).fill(0)),Bid=Array.from({length:12},()=>Array(12).fill(0n));
for(let x=0;x<12;x++)for(let y=x+1;y<12;y++)if(A[x]>>y&1){if((D>>x|D>>y)&1){Nid[x][y]=Nid[y][x]=1<<N.length;N.push([x,y]);}else if(A[x]&A[y]&D){Bid[x][y]=Bid[y][x]=1n<<BigInt(B.length);B.push([x,y]);}}if(N.length>=31)throw Error("new width");stats.largestRelevant=Math.max(stats.largestRelevant,B.length);
const req=CM.filter(c=>c&D).map(c=>N.reduce((m,[x,y],i)=>m|(((c>>x&c>>y)&1)<<i),0));
const ntri=[],mix=[],btri=[];for(let x=0;x<12;x++)for(let y=x+1;y<12;y++)for(let z=y+1;z<12;z++)if((A[x]>>y&A[x]>>z&A[y]>>z)&1){
const a=Nid[x][y]|Nid[x][z]|Nid[y][z],b=Bid[x][y]|Bid[x][z]|Bid[y][z]; if(pop(a)===3)ntri.push(a);if(pop(a)===2&&b)mix.push([a,b]);if(!a&&b.toString(2).replace(/0/g,"").length===3)btri.push(b);}
const bank=[],visited=new Set();function options(m){if(visited.has(m))return;visited.add(m);let f=0n;for(const [a,b] of mix)if((a&m)===a)f|=b;
if(bank.some(g=>(f&g)===g))return;
let way=0,k=99;for(const q of req)if(!(q&m)){let p=0;for(let a=q;a;a&=a-1){const b=a&-a;if(!ntri.some(t=>((m|b)&t)===t))p|=b;}const d=pop(p);if(d===0)return;if(d<k){way=p;k=d;}}
if(k===99){for(let i=bank.length-1;i>=0;i--)if((bank[i]&f)===f)bank.splice(i,1);bank.push(f);return;}
for(let a=way;a;a&=a-1)options(m|(a&-a));}
options(0);stats.totalBank+=bank.length;stats.maxBank=Math.max(stats.maxBank,bank.length);if(bank.includes(0n)){stats.full++;continue;}
let nodes=0;const memo=new Set();
function block(q){if(memo.has(q))return null;memo.add(q);nodes++;let p=0n,k=99;for(const f of bank)if(!(f&q)){let a=0n,n=0;for(let u=f;u;u&=u-1n){const b=u&-u;if(!btri.some(t=>((q|b)&t)===t)){a|=b;n++;}}if(!n)return null;if(n<k){p=a;k=n;}}
if(k===99)return q;for(let u=p;u;u&=u-1n){const z=block(q|(u&-u));if(z!==null)return z;}return null;}
const w=block(0n);stats.nodes+=nodes;stats.maxNodes=Math.max(stats.maxNodes,nodes); records.push([S,bank.length,nodes]);if(w!==null)return {stats,witness:{S,marks:B.filter((_,i)=>w&(1n<<BigInt(i)))},records};}
return {stats,witness:null,records};}
for(const [j,R,expected] of [
 [10,[11,21,30,38,45,51],[66,51,243,20,78,8,32]],
 [10,[11,13,23,46,50,52],[66,56,244,50,113,66,31]],
 [11,[11,21,30,38,45,51],[12,6,72,11,21,4,26]],
 [11,[11,13,23,46,50,52],[12,8,52,11,18,6,26]]
]){
 const o=dual(R,j);
 if(o.witness||Object.values(o.stats).join()!==expected.join())throw Error(JSON.stringify(o));
}
```

Three archive comparisons:
- [Thin-patch port rank](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/ramanujan_erdos151_closed_thin_port_rank_and_switching_20261213.md#L5-L24) separates Boolean port possibilities from affine rank. The family here retains exact Boolean inclusion, not a rank surrogate.
- [Contact-excess witnesses](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos151_contact_excess_clique_mark_rank_erdos_20261214.md#L9-L19) remove irrelevant outsider patterns by keeping witnesses to block a clique. Here the entire old restriction is a small antichain of potential blockers.
- [Named palette relations](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/boundary_palette_compression_20261011.md#L19-L35) store one witness per observable interface. Here a forbidden-edge mask replaces the color partition and the witness is an actual new-edge selector.
