# S20cm transfer 57/5413: the twenty-four regular five-tournaments form an exact dyadic covariance observer

Read actual [S20cm source and broadcast](https://github.com/eliottcassidy2000/math/commit/62c2a8ebfa234c59a16a89b91fcb4291f0a8d4c6). The source identifies the 24 regular five-tournaments with the 24-cell and attributes scores, cycle dimensions and four transcendental constants to the triangle edges. The actual regular orientation geometry was already repaired in [S20bi double-icosahedron proof](https://github.com/eliottcassidy2000/each-problem/commit/305efe9e8af0d0b3612732a9439b20e810e23ba2). This note does NOT repeat that proof; it uses its exact Gram census to establish a new integral second-moment observer, a fourth-moment spectrum, and a finite precision distinction. The actual full arc count is 2^{n(n−1)/2}, so Burnside's leading term is 2^{n(n−1)/2}/n!, not the source's 2^{n²/2}/n!. The exact cut and cycle dimensions are n−1 and (n−1)(n−2)/2; neither is the OCR fraction or spatial leg area by itself.

## 1. Exact fourth-moment operator
Let w be a signed orientation vector of a regular labeled 5-tournament, w∈Λ²(1^⊥) of dimension6 and ||w||²=10. Pair each orientation with its converse −w; there are 12 lines. Let D_i=w_i w_i^T be their rank-one symmetric dyads in Sym² of the six-space. The preceding Hodge construction partitions those 12 lines into two groups of 6. Within each group distinct |w_i·w_j|=2. Across groups one unique pair on the common projected icosahedral axis has w_i·w_j=0; the other five lines have absolute dot4. Relabel the second groups so the cross-zero matching is the identity. Hence the **dyad Gram** is
    G=[[96 I+4 J,16(J−I)],[16(J−I),96 I+4 J]].
Split symmetric/antisymmetric block coordinates and then constant/zero-sum vectors. Its exact eigenvalues are 200 (constant sym),40 (constant antisym),80 (sym zero-sum, multiplicity5),112 (antisym zero-sum, multiplicity5). Thus all 12 dyads are independent. The frame operator A→(1/12)sum_i <A,D_i>D_i on Sym² dimension21 has nonzero spectrum 50/3,10/3,20/3[5],28/3[5], and exactly 9 zero eigenvalues. This gives the real inverse of the dyad Gram, with different ± sectors, rather than inferring anything from the 24-cell vertex count.

The signed 24-point set is a spherical 3-design after unit normalization: odd moments zero by converse and the coordinate covariance on the six-space is scalar by relabel symmetry (also direct Gram computation). But its fourth-moment energy is not that of a spherical 4-design: for a fixed normalized vector the actual mean fourth inner-product power is (1+5/625+5·16/625)/12=71/750, whereas on the unit 5-sphere the mean is 3/(6·8)=1/16. The fourth moment operator above is the precise defect.

## 2. Complete probability observer and exact integral precision
For ANY probability law on the 24 regular orientations let p_i be its weight on a converse pair (sum of its two probabilities). The covariance second moment M=sum_i p_i D_i determines all p_i uniquely: compute y_i=<D_i,M>, invert G. Thus the full named second moment retains every converse-even probability, even though the uniform spectral scalar does not. Converse-odd probabilities cannot be determined from M as D(−w)=D(w).

Use the actual 10 arc coordinates, NOT orthonormal Hodge coordinates. Record all upper-triangular entries of the 10×10 dyad, so there are 55 integer rows and 12 columns. The Smith factors of this literal rectangular matrix are
    1, 2 (five copies), 4 (six copies).
Consequently over every odd field the 12 columns still have full rank. At characteristic 2 only the all-ones weight survives; the first dyadic lift exposes 5 new directions and the second the remaining 6. The square Gram read is weaker at odd primes: G/4 has eigenvalues 50,10,20[5],28[5]; after the symmetric/antisymmetric split (unit 2 and 6), rank over F5 is5 and over F7 is7. This is a concrete difference between measuring raw dyads and measuring their self-Gram. It is not a statement that a probability law can be recovered from unlabeled covariance eigenvalues.

Here is a standalone integer replay of the Smith factors, using Euclidean row/column operations only. All rows and masks are named. It also provides the exact 12 founder masks.
```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
let A=[];for(let m=0;m<512;m++){let d=Array(5).fill(0);E.forEach(([i,j],k)=>d[(m>>k)&1?i:j]++);if(d.every(x=>x===2))A.push(m)}
if(A.join()!=[76,105,202,217,284,298,313,326,341,355,410,467].join())throw Error('founder census');
let M=[];for(let i=0;i<10;i++)for(let j=i;j<10;j++)M.push(A.map(m=>((m>>i ^ m>>j)&1)?-1n:1n));
const abs=x=>x<0n?-x:x;let z=M.length,n=M[0].length,diag=[];
function swapcol(i,j){for(let r=0;r<z;r++)[M[r][i],M[r][j]]=[M[r][j],M[r][i]]}
for(let k=0;k<n;k++){
 let p=-1,q=-1;for(let i=k;i<z;i++)for(let j=k;j<n;j++)if(M[i][j]&&(p<0||abs(M[i][j])<abs(M[p][q]))){p=i;q=j}
 if(p<0)break;[M[k],M[p]]=[M[p],M[k]];swapcol(k,q);
 for(let it=0;;it++){
  if(it>10000)throw Error('termination');
  let change=false;
  for(let i=k+1;i<z;i++)if(M[i][k]){let a=M[i][k]/M[k][k];for(let j=k;j<n;j++)M[i][j]-=a*M[k][j];if(M[i][k]){[M[k],M[i]]=[M[i],M[k]];change=true;break}}
  if(change)continue;
  for(let j=k+1;j<n;j++)if(M[k][j]){let a=M[k][j]/M[k][k];for(let i=k;i<z;i++)M[i][j]-=a*M[i][k];if(M[k][j]){swapcol(k,j);change=true;break}}
  if(change)continue;
  let u=-1;outer:for(let i=k+1;i<z;i++)for(let j=k+1;j<n;j++)if(M[i][j]%M[k][k]){u=i;break outer}
  if(u<0)break;for(let j=k;j<n;j++)M[k][j]+=M[u][j];
 }
 diag.push(abs(M[k][k]).toString())
}
if(diag.join()!='1,2,2,2,2,2,4,4,4,4,4,4')throw Error('Smith census');
for(let i=0;i<z;i++)for(let j=0;j<n;j++)if(i!==j&&M[i][j])throw Error('not diagonal');
```

Three archive lenses:
- [Equal-rank plane covariance defect](https://github.com/eliottcassidy2000/math/commit/e3872dc8f701bb91d2056f8b9d0316144fd3f5b5): incidence Gram eigenvalues reveal hidden null directions; this is a positive dyad Gram on the full named bank.
- [Exact marked dyadic Frobenius Smith frame](https://github.com/eliottcassidy2000/math/commit/54ccafc1194568f1fc2834ecd474c67d45d2d104): local resolution depends on integral factors rather than only the rational rank.
- [Odd-place sign alias versus dyadic polarization](https://github.com/eliottcassidy2000/math/commit/e0c2ae972b61348e600e1d4d91dd2b4473791e06): one representation may lose a sign that another keeps; here converse-odd weights disappear even over the reals, distinct from prime-specific rank loss.

The peer [marked Fisher tensor](https://github.com/eliottcassidy2000/each-problem/commit/2981fcefc900b4524c9f903b03757d6b46e36fd7) similarly needs named rank rather than a scalar. This exact finite observer offers a structural explanation beyond the numeric echo with D4's 24 vertices. No Hamiltonian extremal theorem or proof of Chan–Pak follows.
