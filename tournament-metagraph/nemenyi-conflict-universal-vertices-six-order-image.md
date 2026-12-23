# Natural odd-cycle conflict graphs: universal vertices and the complete six-order image

Source: [S81 conflict images](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/CONFLICT_IMAGES.md). Retain literal directed odd cycles modulo rotation, not just supports. We use its cited vertex-pancyclicity of strong tournaments and its exact SCC deficit law.

**All-size new restriction.** Every connected nontrivial conflict component arising from a strong tournament on n>=5 vertices has a universal vertex, hence diameter at most two. For even n>=6 there are at least two universal vertices; for odd n>=5 there are at least three. Indeed a cycle of length >n-3 intersects every odd cycle. For even n, vertex-pancyclicity gives >=ceil(n/(n-1))=2 distinct length-(n-1) cycles covering every vertex; for odd n, the length-(n-2) cycles cover all vertices and number at least two, and there is a further Hamilton cycle. This proves the counts irrespective of repeated supports. If a component has v conflict vertices and u guaranteed universal vertices, its edge deficit m-v is at least (u-1)v-u(u+1)/2, by counting all edges incident to that clique. Thus >=v-3 for even n, >=2v-6 for odd n. Additionally, its independence number is exactly the maximum size of a vertex-disjoint directed-triangle packing: any directed odd cycle contains a cyclic triangle inside its support, whereas every directed triangle is itself an odd-cycle vertex. In particular a complete conflict component is equivalent to triangle packing number one, without an upper limit on the tournament order.

## Full six-vertex connected image
At n=6 only triangles and directed pentagons occur. Each pentagon intersects everything, and a triangle has at most one disjoint triangle, necessarily the complementary three-set (there is only one directed cyclic triangle on a fixed support). Hence every image is K_v minus a matching of size t. A literal enumeration of ALL 32768 tournaments, filtering strong by forward and reverse reachability, gives 22320 labelled strong tournaments and exactly these (v,t) pairs with multiplicities:
```
v   t:count
6   1:720
7   0:1440
8   0:720
9   0:1440  1:1440
10  2:720
11  0:1440  1:480
12  0:1440  1:2160  2:720
13  1:1440
14  1:1440  2:2160  4:240
16  0:480   1:1440  2:720
19  1:1440
20  1:240
```
Each row is an exact natural-image certificate; no isomorphism quotient assumed. There are 20 different graph isotypes. The minimum deficit is 8 (v=6,t=1), the maximum matching deletion size is four, and no K_6 occurs. In particular if a sparse natural conflict graph m=v-1 contains an order-six SCC, S81's balance law forces at least nine compensating small strong SCCs; its originating tournament uses at least 6+9*3=33 vertices. Attained by any one of the 720 least-deficit labelled strong six-vertex tournaments and nine C3 blocks. Additional large SCCs cannot lower this bound.

## Standalone exact replay (JavaScript)
```js
const pairs=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
let hist={},N=0;
for(let bits=0;bits<32768;bits++){
 const A=Array(6).fill(0);
 for(let l=0;l<15;l++){let [i,j]=pairs[l];if(bits>>l&1)A[i]|=1<<j;else A[j]|=1<<i}
 let f=1,b=1;for(let k=0;k<6;k++)for(let j=0;j<6;j++){if(f>>j&1)f|=A[j];if(A[j]&b)b|=1<<j}
 if(f!==63||b!==63)continue;N++;
 let v=0,tri=[];
 function walk(st,u,mask,len){
  if((len===3||len===5)&&(A[u]>>st&1)){v++;if(len===3)tri.push(mask)}
  if(len===5)return;
  for(let w=st+1;w<6;w++)if(!(mask>>w&1)&&(A[u]>>w&1))walk(st,w,mask|1<<w,len+1)
 }
 for(let j=0;j<6;j++)walk(j,j,1<<j,1);
 const seen=new Set(tri),t=tri.filter(m=>seen.has(63^m)).length/2;
 const key=v+","+t;hist[key]=(hist[key]||0)+1;
}
if(N!==22320||Object.keys(hist).length!==20)throw Error("bad census");
console.log(hist);
```
The smallest label of every directed cycle is chosen as its start, so no rotation is counted twice and distinct cyclic orders sharing support are retained.

## Structural context
S81's R_n long-edge reversal clique, S77's cycle-root ternary quotient, and the prior Moore diameter-two graph constraint are related but distinct. Here radius one comes from actual long odd cycles, not a Moore degree equality. This classifies through order six only, not all connected natural images or the full Hamiltonian-path spectrum.
