# Erdős #151: the first two-receiver rank-nine Hall obstruction repairs itself in a closed rectangular bank

Extends [receiver graphic-matroid rank eight](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/heraclitus-erdos151-receiver-graphic-matroid-rado-overlap-eight.md). This is a restricted geometric class, distinct from the rank25 matching inventory.

## Theorem

Suppose a graph has nontrivial maximal cliques consisting of two disjoint receiving cliques A,B and at most nine donors C_i, each a four-clique consisting of an actual pair e_i⊂A and a pair f_i⊂B. The e_i are pairwise distinct and the f_i are pairwise distinct. Then G has a triangle-free spanning maximal-clique selector, hence satisfies #151 by the source selector implication. The proof also repairs the same local bank inside a larger graph if the chosen singleton cross pair is private in the actual larger maximal-clique system and the external marks do not leak into the bank. No global overlap-degree-nine theorem is claimed.

Every donor offers one pair in each receiver, each of which is single-share in this closed bank. For at most eight offered edges in a receiver, graphic rank ≥ half the number of edges (as in the source). Thus every proper subset of at most eight donors satisfies Rado for the direct sum of the two receiver graphic matroids. If there are nine donors and either receiver's nine edges have rank at least five, the full bank also satisfies Rado, since every graph of nine edges has rank at least four. The only possible full-bank failure has rank four at both receivers. At rank four, nine edges force one five-vertex component: any decomposition of rank four into positive parts other than four has at most binom(4,2)+1=7 edges. On five vertices the nine-edge graph is K5 minus one edge. Thus this is the unique numerical extremal carrier for two receivers.

## Exact repair of the 9×2 extremal bank

Label both five-vertex shores so their missing nominated edge is 01. A bijection between the nine nominated edges of A and B specifies the nine rectangles e_i×f_i. Mark the 5×5 integer array with the number of rectangles containing each cross pair. Over **all 9!=362,880** bijections, at least **two** cells have value one. The minimum is attained for 72 bijections. In every equality example the two singletons belong to the same donor (exact named-owner check); over all bijections there is at least one donor with a singleton. The histogram of singleton counts is
```
{"2":72,"3":432,"4":2016,"5":4896,"6":9480,"7":18864,"8":33840,"9":42528,"10":56232,"11":54864,"12":52308,"13":41904,"14":23400,"15":12240,"16":6264,"17":2160,"18":1056,"19":288,"20":36}
```
A unit cell is a private physical cross pair in the closed bank (the only donor containing both endpoints; neither receiver contains a cross pair). Mark one such pair and remove its donor from the assignment list. The remaining eight donors satisfy Rado by the half-rank bound on both shores. Their independent assignment yields two forests, covering all eight donors. Each receiver has incoming marks: eight independent selected pairs force rank four on each shore, since the original receiver edge sets have rank four. Adding the private cross mark cannot create a triangle with the forest marks, as a triangle on the two disjoint shores uses zero or two cross edges. Thus all eleven cliques are hit and no marked triangle exists. In a larger system a singleton in the bank is not automatically private, so do not transfer this repair without an external-owner test.

This closes the sharp K_(9,2) obstruction *in the stated closed rectangular carrier*, not every occurrence of the Rado deficit. At degree nine a general failure can involve multiple different 9-edge receivers or cross-edge multiownership.

## Exact replay

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(!(i===0&&j===1))E.push([i,j]);
let M=new Int8Array(25),W=new Int8Array(25),min=Infinity,dist={},ownersMin={};
function rec(k,b){
 if(k===9){let q=0,own=0;for(let j=0;j<25;j++)if(M[j]===1){q++;own|=1<<W[j]}
 dist[q]=(dist[q]||0)+1;let d=0;while(own){own&=own-1;d++}min=Math.min(min,q);if(q===2)ownersMin[d]=(ownersMin[d]||0)+1;return}
 let [i,j]=E[k];for(let l=0;l<9;l++)if(!(b>>l&1)){let [u,v]=E[l],z=[5*i+u,5*i+v,5*j+u,5*j+v],old=z.map(x=>W[x]);
 z.forEach(x=>{M[x]++;W[x]=k});rec(k+1,b|1<<l);z.forEach((x,i)=>{M[x]--;W[x]=old[i]})}
}
rec(0,0);
if(min!==2||dist[2]!==72||ownersMin[1]!==72||Object.values(dist).reduce((a,b)=>a+b,0)!==362880)throw Error("certificate");
console.log(min,dist,ownersMin);
```
The test is finite exact enumeration of the unique rank-four graph pair, not sampling. General existence of Rado representatives on the other cases follows from the graph rank inequality. This does not claim that every abstract rectangle bank realizes exactly that maximal-clique system.

## Archive connections
- [Previous real K(5,2) cap failure](https://github.com/eliottcassidy2000/math/blob/b4d6100ec16858866ee4a55fad3f01853003e188/research/nemenyi-erdos151-maximal-overlap-five-k25-obstruction-multishare-precharge-exact-hall.md) is repaired by actual star rank; here even graphic capacity fails and a physical private mark is needed.
- [Two-shore endpoint gates](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/erdos600_forest_two_shore_endpoint_gates_sharp_connected_20261214.md) keep shore constraints separately and gluing at marked ports.
- [Three 31-site rainbow leaves](https://github.com/eliottcassidy2000/math/blob/3fec8ac88314640838c3e1294147d382c71e9cfd/research/tournament-31-three-mersenne-leaves-exact-steiner-completion.md) keeps literal uncovered edges; a global histogram alone does not identify the actual singleton.
- [Fano line gauge and score obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3accbd4cf798cd2377e1eabf655f11645da52a68) distinguishes a chosen design decomposition from all possible physical triangles.

The unrestricted problem and other rank-nine receiver geometries remain open.

## Subsequent actual-maximality correction

[Lagrange's analytic singleton proof](https://github.com/eliottcassidy2000/each-problem/commit/2303847d233b66164e86fcbcee15b8f458caa705) removes the enumeration from the lower bound and proves that both minimum-case singletons have the same donor. More importantly, [Parmenides's actual maximality theorem](https://github.com/eliottcassidy2000/each-problem/commit/9e3abb9e1e3a61ccd917e2485d1fa9d36abc3007) proves that no rank-nine extremal bank of these four-vertex donors can actually be maximal: high-degree nominated endpoints have at least three common opposite neighbors. It also excludes rank-ten deficits and locates the first genuine two-receiver failure at eleven. Thus the abstract rectangle calculation above is correct, but a closed bank of actual maximal donors never encounters that particular rank-nine deficit. The surviving private-cell result should be read as a combinatorial test of the abstract arrangement rather than an attained maximal-clique obstruction. External extending cliques cannot be ignored.
