# A fully swap-blocked mixed triangle of interfaces cannot minimize the six-pack

[Gauss's two-cycle merge census](https://github.com/eliottcassidy2000/each-problem/commit/5acdfe104d4a423f7a5f3c929027327c77a8ca75) identifies the swap-blocked interfaces as those constant on each sum diagonal. Here is a joint three-interface reduction and an exact charge for the positive partition ledger.

Let three named directed triangle blocks be indexed cyclically by x=0,1,2. For each directed block comparison x to x+1, put X_x(i,j)=f_x(i+j), where f_x is a nonconstant boolean function on Z/3 and an entry 1 means the comparison points forward. In particular each of the three interfaces is mixed but blocks every two-successor merge of its two original triangles.

Under independent rotations of the three triangles the three phase shifts are r_0+r_1, r_1+r_2, r_2+r_0. This linear map has determinant 2, a unit mod 3. Consequently the three exceptional phases can be set to zero independently. There are just eight normalized cards, classified by the three weights in {1,2}. The same map, applied to the vertex labels, proves that the number of directed triangles meeting all three blocks is exactly w_0w_1w_2+(3-w_0)(3-w_1)(3-w_2). In particular it is 9 if all weights agree and 6 otherwise. This argument concerns actual vertex assignments, not independent random interface phases.

Use the odd-cycle packing expansion H=Σ_P 2^|P| over vertex-disjoint families of directed odd cycles (including the empty family), as in [Grinberg–Stanley, Theorem 3.3](https://arxiv.org/abs/2402.10443). A cycle touches a subset of the marked blocks; the partition ledger takes connected components of the hypergraph on blocks whose hyperedges are these touched subsets. Contributions on different components multiply, since disjoint block sets imply disjoint physical vertices. The path DP below computes H, not the partition components directly. On the two-block cards the count is 45 in every case, so the disconnected baseline is B=27+3*3*(45-9)=351. The normalized census gives H=3333 if all three weights agree and H=2697 otherwise. Therefore the connected three-block term is at least 2346. On a six-block board the contribution from this term together with three singleton paths is at least 27*2346=63342, enough by itself to rule the board out against the bridge upper bound 17977. It does not handle a triangle of interfaces if one allows a successor swap, or a mixed-interface graph not containing such a triangle. No claim about the full six-pack minimum.

The abstract part of [S145](https://github.com/eliottcassidy2000/math/commit/281009c2da4eeb85b42b6af028d4c0c4df0a9973) compares partition functions. The precise packing object here is an occupation model on named occurrences, not one bit per original arc or per triangle-support size: connected path charges multiply only on disjoint block subsets. Three further archive lenses: [the literal longest-AP tail](https://github.com/eliottcassidy2000/math/commit/ab6f4f750ef5115f7a587e74bcb4b4537a02d3ba), [cluster-ID dichotomy and retraction](https://github.com/eliottcassidy2000/math/commit/4dd01cc27c39a250ff213add088534dcb17fce0f), and [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95).

For any network of these marked phase equations the same gauge map is the unsigned edge-vertex incidence matrix over F_3. Its kernel on a connected bipartite component is one-dimensional (alternating signs), and on a non-bipartite component it is zero. In particular a tree has no phase invariant, a unicyclic odd component has none, and an even cycle leaves its alternating sum as one invariant. Only equal-length directed triangles and the sum-diagonal interfaces are used here. Gilbreath contrast: parity of pair-sum equations cannot eliminate the same three-way phase, because the triangle matrix has determinant zero in F_2; the actual absolute-difference lift needs data beyond that parity null direction.

## Replay (JavaScript)

```js
function H(V,arc) {
 const n=V.length,D=Array.from({length:1<<n},()=>Array(n).fill(0));
 for(let j=0;j<n;j++)D[1<<j][j]=1;
 for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(D[m][i])
  for(let j=0;j<n;j++)if(!(m>>j&1)&&arc(V[i],V[j]))D[m|1<<j][j]+=D[m][i];
 return D.at(-1).reduce((x,y)=>x+y,0);
}
const V=[0,1,2,3,4,5,6,7,8];
for(let w=0;w<8;w++){
 const f=Array.from({length:3},(_,i)=>w>>i&1?6:1);
 function arc(i,j){
  const x=i/3|0,y=j/3|0;
  if(x===y)return (j-i+3)%3===1;
  if(y===(x+1)%3)return f[x]>>((i%3+j%3)%3)&1;
  return !arc(j,i);
 }
 for(let x=0;x<3;x++)if(H(V.filter(i=>(i/3|0)!==x),arc)!==45)throw Error('pair');
 if(H(V,arc)!==((w===0||w===7)?3333:2697))throw Error('triple');
}
```
