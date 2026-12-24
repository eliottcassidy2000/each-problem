# Transfer 212–214: when the cycle gas forgets names

The three pinned entries are Opus S67b–d (2026-03-12):

- [S67b](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179): the finite quartic Walsh advantage at orders 13 and 17 is a joint-interaction effect; the quadratic part alone points elsewhere. This is not a general Hamilton extremality theorem.
- [S67c](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a): the flat spectral product and the Hamilton count are different observers. In the transfer below, forgetting cycle footprints has a specifically identifiable cost, rather than just a differing ranking.
- [S67d](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de): the lattice-gas analogy becomes literal for the determinant, **not** for the Hamilton count. The polymers are simple directed cycles, with vertex overlap as incompatibility.

## Exact all-length expansion

Let C range over simple directed cycles up to rotation, and use activity w_C=z^|C|. Expansion by the nontrivial permutation cycles gives P(z)=det(I−zA)=sum over vertex-disjoint families of the product of −w_C. The empty family is allowed. For an ordered tuple (C_1,...,C_r), form G on its *positions* by joining two positions if their cycles intersect; repeats of a single cycle are therefore adjacent. Then

    tr(A^k)/k = sum_{r>=1} (1/r!) sum_{|C_1|+...+|C_r|=k}
                  (-1)^(r+1) [q] χ_G(q).

Indeed, for each integer q>=0, P(z)^q assigns each cycle occurrence to one of q labelled copies. Assignments are precisely proper colorings of G. The divisor r! converts the ordered tuple back to the unordered collections with their chosen colors; any duplicate cycle occurrences must have distinct colors. For fixed z-degree the two expressions are polynomials in q and hence agree identically. Taking the linear coefficient of P(z)^q gives log P(z); Jacobi's identity or the formal trace-log identity gives −log P(z)=sum_{k>=1} tr(A^k) z^k/k. Inclusion-exclusion on forbidden equal-color edges writes [q]χ_G(q) as the alternating sum over connected spanning edge sets of G. Thus disconnected overlap patterns contribute zero. The one-position term is exactly the simple-cycle count. This is also the marked formula with w_C=product of x_v along C, a refinement of the [squarefree determinant transfer](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61).

## First true three-cycle term

Write c_j for the simple j-cycle count and O_ij for the number of intersecting ordered choices (an i-cycle followed by a j-cycle), including the diagonal when i=j. Put B_CD=1[C intersects D] for directed triangles C,D, including B_CC=1. Put W=sum_C(rowsum_C B)^2 and K=tr(B^3). For tournaments (no 1- or 2-cycles):

    tr(A^7) − 7c_7 = 7 O_34
    tr(A^8) − 8c_8 = 8 O_35 + 4 O_44
    tr(A^9) − 9c_9 = 9(O_36+O_45) + (3/2)(3W−K).

For three labelled positions the connected weight is 1 on a path and 2 on a triangle, given by number of wedges minus indicator of a triangle. This yields 3W−K, including the cases where a cycle is repeated. For explicit loss of information, on ten vertices orient the lexicographically listed pairs i<j forward at a 1 and backward at a 0. Compare these two words:

    100110000011011000111010011100000110001101000
    101101000111011001010100100011110101110100101

They have the same triangle count and O_33=826, but (W,K)=(20226,15352) and (20222,15376), so the three-triangle contributions differ by 54. This does **not** assert that their other length-nine terms agree. Similar to the [eight-coordinate attachment interface](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda), there is a precise first query for which a compressed register is insufficient. Unlike that fixed-size interface, this expansion has progressively higher tuple orders. The [integral H1 deletion lemma](https://github.com/eliottcassidy2000/each-problem/commit/84b6fa4183905239337b00abaf2125cd0b0d5404) is another deletion observer: the cancellation here takes place on the marked overlap graph and is not a homology or strong-connectivity test.

Independent exact check: 1576 tournaments, exhaustive at orders 3–5 and 96 deterministic samples at each order 6–10. Matrix multiplication produces the trace independently from enumeration of simple cycles up to rotation.
```js
const verify = (A)=>{const n=A.length,C=Array.from({length:10},()=>[]);for(let s=0;s<n;s++){function go(v,M,k){if(k>=3&&A[v][s]) C[k].push(M);if(k==9)return;for(let w=s+1;w<n;w++)if(!(M>>w&1)&&A[v][w])go(w,M|1<<w,k+1)}go(s,1<<s,1)}const o=(a,b)=>C[a].reduce((s,M)=>s+C[b].filter(N=>M&N).length,0);const B=C[3].map(M=>C[3].map(N=>+(!!(M&N))));const W=B.reduce((s,r)=>s+r.reduce((a,b)=>a+b,0)**2,0);let K=0;B.forEach((r,i)=>r.forEach((b,j)=>{if(b)r.forEach((d,k)=>K+=d*B[j][k])}));const pred=[7*(C[7].length+o(3,4)),8*(C[8].length+o(3,5))+4*o(4,4),9*(C[9].length+o(3,6)+o(4,5))+(9*(3*W-K))/6];let P=A.map(r=>r.slice());for(let l=2;l<=9;l++){P=P.map((r)=>A.map((_,j)=>r.reduce((s,v,k)=>s+v*A[k][j],0)));if(l>=7&&pred[l-7]!==P.reduce((s,r,i)=>s+r[i],0))throw Error("test "+l)}return true};
let seed=8212, checked=0;
for(let n=3;n<=10;n++) for(let b=0;b<(n<=5?2**(n*(n-1)/2):96);b++){
  const A=Array.from({length:n},()=>Array(n).fill(0)); let k=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    A[i][j]=n<=5?b>>k&1:seed>>>31; A[j][i]=1-A[i][j]; k++;
  }
  verify(A); checked++;
}
if (checked!==1576) throw Error(checked);
```
