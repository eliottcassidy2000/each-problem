# S16 transfer: triangle-only real-rootedness also fails exactly at order nine

The [March S16 commit](https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361) is importantly about the conflict graph Omega_3(T) on **directed triangles only**, not all odd cycles. Its zero-failure sampling and tournament-specific real-rootedness conjecture are not settled by the earlier full-packing counterexample. Here is an independent sharp counterexample for that restricted polynomial.

Take the nine-vertex tournament with out-neighbor masks

`[486,492,464,501,259,404,432,16,128]`.

For every i<j precisely one of masks i,j contains the opposite endpoint. The directed Hamilton cycle (0,1,3,2,6,5,8,7,4) proves strong connectivity.

Its entire triangle list, in order, is

    013 024 045 046 047 124 134 145 146 147 256 478

The six unordered disjoint pairs (number rows from zero) are (0,10),(0,11),(4,10),(6,10),(9,10),(10,11). The unique disjoint triple is (0,10,11). Thus the exact triangle-only polynomial is

I_3(z)=1+12z+6z²+z³.

Its discriminant is −1323. An especially short real-root obstruction is I_3'(z)=3z²+12z+12=3(z+2)²; since I_3(−2)=−7, it has exactly one real root, no repeated root, and a nonreal pair. This witness is tournament-realizable, not an arbitrary collection of triples in J(9,3).

For n≤8 at most two triangles can be vertex-disjoint. Their disjointness graph is triangle-free, so Mantel gives b≤a²/4 and the polynomial 1+az+bz² has nonnegative discriminant. Therefore nine is the exact first failure order even for triangles-only Omega_3. Adding transitive singleton sources preserves the polynomial and gives failures at every higher order.

The ULC inequality remains true in this witness. In particular normalized coefficients are 1,1,6/66,1/220, and (6/66)²>1/220. This separately refutes the stronger archival real-rootedness premise, not all normalized packing inequalities. It also does not claim that 12 is the smallest possible number of cyclic triangles in a counterexample.

Replay independent of the local flip search:
```js
const rows=[486,492,464,501,259,404,432,16,128],n=9;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
 if((rows[i]>>j&1)+(rows[j]>>i&1)!==1)throw Error("board");
let C=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
 if((rows[i]>>j&1)===(rows[j]>>k&1)&&(rows[j]>>k&1)===(rows[k]>>i&1))C.push([i,j,k]);
let pairs=[],triples=[];
for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)
 if(new Set([...C[i],...C[j]]).size===6){pairs.push([i,j]);
 for(let k=j+1;k<C.length;k++)if(new Set([...C[i],...C[j],...C[k]]).size===9)triples.push([i,j,k]);}
console.log({C,pairs,triples});
```

The [full odd-cycle counterexample](https://github.com/eliottcassidy2000/each-problem/commit/3b6d57ee5607ae0a8f90bb410d5fb844708633fa) was a different board and polynomial. The new triangle-only restriction is strictly responsive to S16's actual claim. Three archive lenses: [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), [complement-support overlaps](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [directed multiplicity audit](https://github.com/eliottcassidy2000/math/commit/d59a767c0503139ca1a7705dbae5125ba4c593ef).
