# Transfer S202: classify all mass-one and mass-two merged tiling nodes

Source [opus S202](https://github.com/eliottcassidy2000/math/commit/d295474e9ebb71f979c73c489355cbd4282f4e31). Here the tiling flip is the complement of *all off-spine bits* of a fixed Hamilton path, not the single-edge metagraph flip. This matters for the graph and its weights.

## Exact masses and saturation

A tiling on n vertices is a labeled tournament with 0->1->...->n-1 fixed. There are 2^D, D=binom(n-1,2). If T has H directed Hamilton paths, Aut(T) acts freely on ordered paths, so the number of path tilings of its class is t(T)=H/|Aut(T)|. Merge a class with its converse: SC mass t, NSC mass 2t. Summing merged masses still gives exactly 2^D, without additional NSC copies. The archived 74 at n=5 double counts one mass-10 class; the correct total is 64.

Let R reflect the nonspine slots (i,j)->(n-1-j,n-1-i), preserving bits. It implements converse in the path chart; let F complement every off-spine bit. F and R commute, both involutions. Call F-pairs blue if fixed pointwise by R (GS), black otherwise. For n>=3, F is fixed-point-free and F(x) != R(x) because (0,n-1) is a fixed reflection slot. On nonloop merged edges R pairs black F-pairs without fixed points, so black edge weight is even; actually the same argument shows black loop weights are even. Blue weight need not be even. Exact row accounting at every class C is
mass(C) = sum_(D != C) w(C,D) + 2w(C,C).
This distinguishes an undirected unordered pair loop from a directed dart. Blue and black have separate identical accounting for their own populations.

## Mass one = ordered blocks of sizes 1 and 3

Claim: H/|Aut|=1 iff the tournament is an ordered sum of singleton vertices and cyclic directed triangles. Strong components are linearly ordered, all Hamilton paths visit them in that order, and both H and |Aut| multiply. It suffices to classify a strong component.

A strong tournament has a Hamilton cycle: take a longest directed cycle. A vertex with both an in- and out-contact to the cycle can be inserted at a suitable adjacent forward pair. Otherwise all outside vertices either dominate the cycle or are dominated by it. Strong connectivity, if any outside vertices remain, forces both types and an edge from a dominated vertex to a dominating vertex (take a path to the cycle). Insert that pair between consecutive cycle sites, contradiction.

If there is only one path tiling, rotating this Hamilton cycle by one gives an automorphism, since the two path adjacency patterns agree. Hence the tournament is circulant in this cycle order. Its size is odd (equal scores must be (n-1)/2). For size >=5 there is another Hamilton path which does not close into a directed cycle, as follows.
- If step +2 is present, take 0,2,3,...,n-1,1. The step n-1->1 is +2 and the closing arc 1->0 is absent.
- If step +2 is absent, look at the path 1,2,...,n-1 after removing 0. Vertex 2 beats 0, and 0 beats vertex n-2, since step -2 is present. Along that path choose a consecutive pair a,b with a->0->b. Insert 0 between them. The closing arc n-1->1 is absent (step +2).
Neither path can be automorphic to a Hamilton cycle cut. Thus only singleton and directed triangle strong components have one tiling; both do.

Write c_0=1,c_n=c_(n-1)+c_(n-3), c_j=0 for j<0. Unique-tiling classes are counted exactly by c_n, the compositions into 1 and 3. Converse reverses their composition, so palindromic counts p_(2a)=c_a, p_(2a+1)=c_a+c_(a-1). By the classical Redei odd Hamilton-path theorem and oddness of the tournament automorphism order (an involution would reverse a swapped pair), t is odd. Hence all merged nodes of mass <=2 are precisely these classes after converse quotient: p_n mass-one SC nodes, (c_n-p_n)/2 mass-two NSC nodes.

A mass-one class is fixed under R, so its one F-pair goes to a different merged class and is blue. A mass-two class is exactly one R orbit of size two. Neither point can be fixed by F, and F(x) != R(x), so both F-pairs go to one other merged class (R invariance), and both are black. Thus each mass-one or mass-two node is a leaf, with its sole edge weight exactly its mass. This proves the archived small-node saturation at every n, not just n<=5. Other leaves of higher masses are not ruled out.

## Independent full census

Through n=8, enumerate every path tiling, classify by re-reading all Hamilton paths and their reflected patterns, then visit each F-pair once. This avoids full permutation canonicalization. Exact totals:
| n | tilings | merged nodes | mass1 | mass2 |
|--:|--:|--:|--:|--:|
|3|2|2|2|0|
|4|8|3|1|1|
|5|64|10|2|1|
|6|1024|34|2|2|
|7|32768|272|3|3|
|8|2097152|3528|3|5|

1,065,509 F-pairs checked. The small-mass leaves and even nonloop black weights hold in every census. Complete replay pseudocode (valid JS, n<=8):

```js
for(let n=3;n<=8;n++){
 let e=[],pos=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){pos[i][j]=e.length;e.push([i,j])}
 let D=e.length,N=2**D,all=N-1,cls=new Int32Array(N).fill(-1),mass=[];
 let ref=e.map(([i,j])=>pos[n-1-j][n-1-i]);
 function rev(b){let a=0;for(let k=0;k<D;k++)if((b>>k)&1)a|=1<<ref[k];return a}
 let H=Array.from({length:n},()=>Array(n).fill(0));
 function scan(b){
  for(let i=0;i<n-1;i++)H[i][i+1]=1,H[i+1][i]=0;
  for(let k=0;k<D;k++){let [i,j]=e[k],v=b>>k&1;H[i][j]=v;H[j][i]=1-v}
  let id=mass.length,seen=new Set();
  function go(p,m){
   if(p.length===n){let x=0;for(let k=0;k<D;k++){let [i,j]=e[k];if(H[p[i]][p[j]])x|=1<<k}seen.add(x);seen.add(rev(x));return}
   for(let j=0;j<n;j++)if(!(m>>j&1)&&(!p.length||H[p[p.length-1]][j]))go([...p,j],m|1<<j)
  }
  go([],0);for(let x of seen){if(cls[x]>=0)throw Error("overlap");cls[x]=id}
  mass.push(seen.size);
 }
 for(let b=0;b<N;b++)if(cls[b]<0)scan(b);
 let edges=new Map(),neigh=Array.from({length:mass.length},()=>new Set());
 for(let b=0;b<N;b++){
  let c=all^b;if(c<=b)continue;let x=cls[b],y=cls[c];if(x>y)[x,y]=[y,x];
  let key=x+","+y;if(!edges.has(key))edges.set(key,[0,0,x,y]);
  edges.get(key)[+(rev(b)!==b)]++;if(x!==y)neigh[x].add(y),neigh[y].add(x);
 }
 for(let i=0;i<mass.length;i++)if(mass[i]<=2&&neigh[i].size!==1)throw Error("leaf");
 for(let [blue,black,x,y] of edges.values()){
  if(black%2)throw Error("black");
  if(x!==y&&Math.min(mass[x],mass[y])<=2&&blue+black!==Math.min(mass[x],mass[y]))throw Error("sat");
 }
}
```

Historical joins: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare [peer's all-even isolated extrema fibers](https://github.com/eliottcassidy2000/each-problem/commit/c7465795a903e64058760a19cf93d659a458158d): both are exact small-port restrictions, but tiling leaves and extrema isolates live in different graphs. No Chan–Pak proof follows.
