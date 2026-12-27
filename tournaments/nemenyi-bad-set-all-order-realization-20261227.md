# S51n: exact bad-set support family, not a fixed linear subspace

Source [S51n](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The archived finite span test is now an all-order support theorem, using the completed sharp bound and actual founder inflation.

## Theorem
For n≥5 with H1(T)=0, the collection of B(T)={v:H1(T−v)≠0} is exactly all subsets of [n] of cardinality 0,1,2,3. For H1(T)=Z the collection is exactly subsets of size n−2,n−1,n. Both statements are integral and field-independent.
The upper bounds and classifications are the [sharp three-bad theorem](https://github.com/eliottcassidy2000/each-problem/commit/a6d62d1caf5a44120966cdcf8e82c593d697bdb2) and companion nonzero-parent dichotomy.

For zero-parent realization take these four explicit five-site founders (bit j of row i gives i→j):
[0,1,3,7,15] → card H1 vector (0,0,0,0,0);
[8,1,3,6,15] → (0,0,0,0,1);
[20,1,2,7,14] → (0,0,1,1,0);
[18,8,3,5,14] → (0,1,1,0,1).
Their parent ranks are all zero, confirmed by the integer rooted graph criterion. Site 0 in every founder is not bad. Inflate it to a transitive fiber of size n−4. A flag simplex and its image under collapse-to-representative are contiguous: their union stays transitive, as cross arcs uniform and each fiber transitive. Thus collapse induces same H1, also for any partial deletion inside the surviving fiber or other singleton deletion. Degree-one flag/path equality transfers to actual path homology. No new bad sites in the fiber, all singleton bad sites preserved. Relabel to arbitrary subset of the same size.

For nonzero parents the companion C3 substitutions and order-five carousel realize all three cardinalities, then relabel. The orientation of a single-deleted card gives a primitive map whenever the card is nonzero.

Consequences: the literal bad-indicator span for zero-parent boards is the whole module over Z and every field because each coordinate unit vector appears. There is no fixed rank-three subspace. The distribution over unlabeled isomorphism types is not determined by support existence. For any fixed size k>0<n its orbit span over a field has all differences e_i−e_j; if char divides k it is exactly zero-sum hyperplane, otherwise all the space. This cleanly distinguishes the support bound from a linear subspace claim.

## Tiny integral replay
```js
function h(R,V){let r=V[0];if(V.length<3)return 0;let A=(i,j)=>!!(R[i]>>j&1),O=V.filter(x=>x!==r&&A(r,x)),I=V.filter(x=>x!==r&&A(x,r)),G=O.filter(y=>I.some(x=>A(y,x))&&I.every(x=>!A(y,x)||I.every(z=>A(y,z)||A(x,z)))),U=I.filter(x=>G.some(y=>A(y,x)));return +(G.length>0&&!O.some(y=>!G.includes(y)&&U.some(x=>A(y,x)))&&U.every(x=>G.every(y=>!A(y,x)||O.every(z=>A(z,x)||A(z,y)))))}
for(let R of [[0,1,3,7,15],[8,1,3,6,15],[20,1,2,7,14],[18,8,3,5,14]]){let V=[0,1,2,3,4];console.log(R,h(R,V),V.map(v=>h(R,V.filter(x=>x!==v))))}
```
The binary indicator is sparse for each zero-parent board but its universal span is unrestricted, just as a marked shell family can have a full observer span despite small individual supports.
