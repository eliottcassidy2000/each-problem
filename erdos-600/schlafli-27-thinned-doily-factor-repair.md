# A 147-edge same-order repair of the 27-line graph and all its tensor powers

The [27-line graph Q](https://github.com/eliottcassidy2000/math/blob/31c003e138f985af91507df6c05efdf228c4cb6c/research/erdos600-cap-one-equality-orders-and-schlafli-repair-obstruction.md) is a genuine cap-one extremizer at order 27, with 135 edges. Its nonedges have five common neighbors, so no insertion-only repair works, and [no matching-only added edge set](https://github.com/eliottcassidy2000/math/blob/31c003e138f985af91507df6c05efdf228c4cb6c/research/erdos600_schlafli_tensor_matching_edit_obstruction_20261214.md) can yield a gain, even with deletions. Here is an explicit coordinated repair with 147 edges, all in one or two triangles. It proves **F₂(27)−F₁(27)≥12** in cap notation, not the asymptotic conjecture.

## A thinned two-copy doily

Let D=KG(6,2) on the label pairs ij, with adjacency by disjoint labels. Every base edge has a unique page, namely the complementary pair. Replace each vertex of D by an independent fiber of size two, using complete bipartite edges across each base edge. Delete one copy of each of 01, 23, 45, the vertices of one original triangle. Every base vertex still has a copy, so an edge in the remaining graph has exactly as many pages as there are copies of its complementary pair, which is one or two.

The original doubled graph has 180 edges. Its three deleted vertices each have degree 12 and are mutually adjacent. Thus the remaining graph H has 180−36+3=147 edges on 27 vertices. There are 27 one-page edges: when the missing copy is at pair ij, its three possible opposite edges correspond to partitions of the other four labels into two pairs. One such edge has singleton multiplicities at both ends (1 lift), and the two others both have full multiplicities (4 lifts each). This contributes 9 per singleton page pair. The other 120 edges have two pages.

## Keep all 45 edges of the old doily, with the fewest edits in this template

Use Q's usual double-six labels with indices 0,…,5. Keep each c_ij as one copy of ij in H. In order a₀,…,a₅ and b₀,…,b₅ assign the extra copies as follows:
```
a: 25 24 05 04 03 02
b: 15 34 35 14 13 12
```
These are exactly the 12 non-single fibers, with no copied pair containing the index of its named a or b. The overlap with Q is:
- all 45 old internal c-edges;
- three old c-neighbors per a or b, hence 36 boundary edges;
- 22 old a–b edges, verified by disjointness of the displayed pair labels (neighbor counts per a are 4,4,3,4,3,4).

This gives 103 common edges: delete 32 and insert 44. This overlap is optimal **within the template keeping all named c-labels**, with a triangle of missing copies and the twelve outside labels assigned to its other fibers. For any such assignment each a or b can keep at most three boundary edges. On the extra copies there are 30 edges: 45 minus the three removed degree-six vertices, counting their three mutual edges once. The 15 original doily triangles are edge-disjoint. Removing the triangle and the six other triangles meeting its vertices leaves eight edge-disjoint triangles inside the twelve extra-copy vertices. Since Q's outside edges form a bipartite graph, at least one edge of each of these eight triangles must be lost, so the outside overlap is at most 22. No optimality for unrestricted cap-two edits is claimed.

## Tensor lift

For direct graph products, common-neighbor multiplicities factor coordinate by coordinate, and fixed labeled edge-set intersections factor as well at the ordered-pair level. Thus replacing one factor of Q^{×k} by H yields a cap-two graph on the same 27^k vertices, with the following exact edits:
```
deletions = 32 · 270^(k−1)
insertions = 44 · 270^(k−1)
net gain  = 12 · 270^(k−1).
```
This is an edge ratio of 49/45 for every k, on the very same hosts that defeat matching-only and insertion-only methods. No assertion is made that Q^{×k} is cap-one extremal for k>1. The distinction matters for [Erdős #600](https://www.erdosproblems.com/600): the construction bypasses a structural repair barrier but does not establish the general extremal gap.

## Reproduce the count

```js
const check=()=>{
const all=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)all.push((1<<i)|(1<<j));
const D=all.filter(x=>![3,12,48].includes(x));const pop=x=>{let s=0;for(;x;x>>=1)s+=x&1;return s};
const cut=[];let C=-1;
for(let mask=1;mask<4096;mask+=2)if(pop(mask)===6){
 let v=0;for(let i=0;i<12;i++)if(mask>>i&1)for(let j=0;j<12;j++)if(!(mask>>j&1)&&!(D[i]&D[j]))v++;
 if(v>C)C=v,cut.length=0;if(v===C)cut.push(mask);
}
function per(S,i=0,arr=[], out=[]){if(i===6)out.push(arr);else for(const v of S)if(!(v&(1<<i)))per(S.filter(w=>w!==v),i+1,[...arr,v],out);return out}
let wit=null;
for(const mask of cut){const A=per(D.filter((_,i)=>mask>>i&1)),B=per(D.filter((_,i)=>!(mask>>i&1)));
 for(const a of A)for(const b of B)if(a.every((x,i)=>x&b[i])){wit=[a,b];break;}
 if(wit)break;
}
function verify([a,b]){const E=[];
 const V=[...a,...b,...all];
 const old=(i,j)=>{const x=V[i],y=V[j];if(i>=12&&j>=12)return !(x&y);if(j>=12)return !!((1<<(i%6))&y);return i<6&&j>=6&&i!==j-6;};
 const ne=(i,j)=>!(V[i]&V[j]);let O=0,N=0,B=0,hh=[0,0,0];for(let i=0;i<27;i++)for(let j=i+1;j<27;j++){O+=+old(i,j);N+=+ne(i,j);B+=+(old(i,j)&&ne(i,j));if(ne(i,j)){let t=0;for(let k=0;k<27;k++)if(ne(i,k)&&ne(j,k))t++;if(t<1||t>2)throw [i,j,t];hh[t]++;}}return [O,N,B,hh];}
return {C,n:cut.length,wit,test:wit&&verify(wit)};
};
console.log(check());
```
