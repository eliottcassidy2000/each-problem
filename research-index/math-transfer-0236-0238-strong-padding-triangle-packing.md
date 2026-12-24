# Transfer 236–238: strong padding preserves the first triangle-packing defect

Archive readings: [S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) uses source padding to preserve a scalar; [S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) shows the physical six-site onset of disjoint triangle pairs and explicit flip coupling; [S69](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) motivates a local difference operator by its skein analogy. Here padding preserves a *first separation* while staying strongly connected.

For a tournament A on n vertices, make three modules oriented A→x→L→A, with x a singleton and L a transitive module of any size r≥1. Write d_k(A) for the number of k disjoint unordered directed triangles. The result A+ is strong even if A was not. For k≥1:

    d_k(A+) = d_k(A) + r(n−3(k−1))d_(k−1)(A).
    P_(A+)(z)=(1−rnz)P_A(z)+3rz²P_A'(z), P_A(z)=sum_k (−1)^k d_k(A)z^k.

Indeed every added triangle uses x, one vertex of L, and one vertex of A; no pack can use two such triangles. After fixing an old (k−1)-pack there are exactly n−3(k−1) available vertices of A, proving the recurrence. The first coefficient where two equal-order input packing series differ therefore stays at the same index and differs by exactly the same amount. Taking a formal logarithm also preserves the first separating coefficient and its gap, with the appropriate sign. The full induced k-deck remains matched whenever it matched before: decomposing a card by the three ordered modules, induced choices from A depend just on its decks of size at most k, obtained by double counting from the k-deck. The two padding modules are identical.

Consequences (both are for the triangle-only contributions):
- The [order-21 eight-deck match](https://github.com/eliottcassidy2000/math/commit/78df072cac6edbb481920488bc51995750cb3c48) yields strong collisions with the same eight-deck and an exact fourth-order gap at **every order at least 23**. In that base pair at most two internal marked modules occur in any eight-card, and pair transitivity ensures packing counts through three tie. The fourth gap 324 is unchanged.
- The [order-45 residual pair tie](https://github.com/eliottcassidy2000/each-problem/commit/1aee4cbe142d43d0aa1d9bc8cad75a648f873281) yields strong collisions with the same six-deck and first four packing counts, and fifth-order trace-contribution gap 568620 at **every order at least 47**. The [other 45-site witness](https://github.com/eliottcassidy2000/each-problem/commit/70f6d91464fccce2fcf52e41ee25f010ce53bca0) likewise propagates 189540. This does not assert that all the mixed-length terms of either closed-walk trace agree.

Exact replay compares enumeration on both sides for 840 small padded tournaments.

```js
function enumerate(A){
 const N=A.length, C=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)
  if(A[i][j]===A[j][k]&&A[i][j]===A[k][i])C.push((1<<i)|(1<<j)|(1<<k));
 const d=[1];function expand(start,M,k){
  for(let i=start;i<C.length;i++)if(!(M&C[i])){
   d[k]=(d[k]??0)+1;expand(i+1,M|C[i],k+1);
  }
 }expand(0,0,1);return d;
}
let seed=20339, test=0;
for(let n=2;n<=8;n++)for(let k=0;k<30;k++){
 const A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  A[i][j]=seed>>>31; A[j][i]=1-A[i][j];
 }
 const d=enumerate(A);
 for(let r=1;r<=4;r++){
   const B=Array.from({length:n+r+1},()=>Array(n+r+1).fill(0));
   for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
     const b=i<n?(j<n?A[i][j]:+(j===n)):1;
     B[i][j]=b;B[j][i]=1-b;
   }
   const e=enumerate(B);
   for(let k=1;k<=Math.max(e.length,d.length+1);k++)
     if((e[k]??0)!==(d[k]??0)+r*(n-3*(k-1))*(d[k-1]??0))throw Error([n,r,k]);
   test++;
 }
}
if(test!==840)throw Error(test);
```
