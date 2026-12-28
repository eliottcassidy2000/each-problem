# Exact Paley-seven signed path orbit deck

[Source S90bu](https://github.com/eliottcassidy2000/math/commit/9785815b6a8e744c01aa4f66780a8a99dfd8b272) gives H(P7)=189 but conflates automorphisms with converse symmetries. Let arc x→y iff y−x∈{1,2,4} modulo 7.

Translations and square multipliers generate 21 automorphisms. An automorphism fixing 0 permutes its three outneighbors, a directed triangle, hence restriction has at most three possibilities. The other three vertices have distinct contact profiles with those neighbors (for each y=3,5,6 exactly two neighbors point to y, and the omitted neighbor differs); fixing the triangle pointwise forces the rest. Thus the full ordinary group has exactly 21 elements. Negation reverses every arc and gives the other coset; signed group is all 42 affine maps, with nonsquare slopes reversing arcs.

On directed Hamilton paths, let positive maps act in order and negative maps reverse the list after applying the affine map. The 21 ordinary maps act freely because all vertices are named in each path. There are 189 paths (exact permutation enumeration, code below); so nine ordinary orbits. A negative map can fix a path only if its square fixes every vertex; the seven involutive negative maps x→−x+b are the only possibilities. By translation conjugacy each fixes the same number, nine. For x→−x fix the center 0 and choose one representative of each antipodal pair before it, in any order; the other half is forced by reflection. Of the 48 possible first halves, precisely nine satisfy the three required arcs to the center. Burnside therefore gives (189+7*9)/42=6 signed path orbits. Equivalently the reversal involution on the nine ordinary orbits has three singleton orbits and three pairs, with three signed orbits of size21 and three of size42.

Exact replay:
```js
let P=[], a=(i,j)=>[1,2,4].includes((j-i+7)%7);
function rec(w,r){if(!r.length){if(w.slice(1).every((v,i)=>a(w[i],v)))P.push(w);return}for(let x of r)rec([...w,x],r.filter(y=>y!==x))}
rec([],[0,1,2,3,4,5,6]);
if(P.length!==189)throw Error("H");
if(P.filter(w=>w.every((v,i)=>(7-v)%7===w[6-i])).length!==9)throw Error("fixed");
```
Ordinary group order 21, signed order 42. The factor seven in 189 is explained by actual free translation on paths, not by a Euclidean hexagonal flower. This is a literal Chan–Pak realization of 189, not a characterization of unattainable H values. The ordinary versus signed orbit split also complements the peer's transitive-block kernel and DRT switching results.
