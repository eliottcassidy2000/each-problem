# Error-correcting square plaquettes: exact product distances and an optimal universal 13-read bank

Corpus pass C018, lines 6801–7200, coverage 28/120. The source identifies the binary plaquette quotient (row and column gauges removed), the Sierpiński transform, and the rainbow toggle. We retain the physical rectangle read over arbitrary prime-state labels. The resulting code has exact minimum and second weights, and at the 4-by-4 register the sharp one-error budget over all prime-power rings is 13 distinct rectangles, not 16.

## 1. The full rectangle code

For an n-by-m matrix M over any field define
[
R_{ij;kl}=M_{ik}-M_{il}-M_{jk}+M_{jl}\qquad(i<j,\ k<l).
]
The kernel consists of M_{ik}=r_i+c_k, by taking all rectangles through a fixed corner. Thus the quotient has dimension (n−1)(m−1), and is parametrized by setting the last row and last column to zero. The same argument works over any commutative ring with a unit.

Treat each row as a vector modulo constants. The block of rectangle readings for one row pair has nonzero support precisely on pairs of columns where the difference between the two row representatives has unequal entries. If that difference is nonconstant, then at least m−1 such pairs occur, with equality iff it takes two values of multiplicities 1,m−1. Likewise a nontrivial row-class partition has at least n−1 unequal pairs of rows. Hence the exact minimum nonzero rectangle code weight is
[
d_1=(n-1)(m-1).
]
Equality means one exceptional row class, and its difference from the common class has one exceptional column. In other words the minimum words are exactly the codewords represented modulo gauges by a scalar nonzero single-cell change (for n,m>=3 the singleton positions are unique). This proves exact error correction radius floor((d_1−1)/2) for the full rectangle bank.

For n,m>=4 the second distinct nonzero weight is exactly
[
d_{\rm next}=\min(2(n-2)(m-1),2(m-2)(n-1)).
]
Proof: for a partition of n rows into distinct row classes, the first unequal-pair count is n−1, and the next is 2(n−2); any partition into at least three parts has >=2n−3 unequal pairs by packing as many as possible in one class. If the row-class partition is not minimal, multiply its next lower bound by the minimum column-pair count. If it is minimal, every nonzero row-pair block is the same cut support up to sign, and its next column weight is 2(m−2), by the same argument. Both bounds are attained using a product mask, changing two selected rows or two selected columns of the minimum-word construction. At n=m=4 the first two weights are 9,12. This is an exact tensor interaction version of the one- and two-exchange signatures in the earlier Fano discussion.

## 2. Product banks: arbitrary named row/column graphs

Instead of all row and column pairs, choose connected simple graphs G on the rows and H on the columns and read their edge-pair rectangles. The kernel remains the same by integrating along each graph: if all edge-pair rectangles vanish, then for each edge of G its row difference is constant on every connected H, hence constant; connected G forces all row classes equal. The minimum weight is exactly
[
\lambda(G)\lambda(H),
]
where lambda is the usual edge connectivity. Indeed if two row classes differ, connected G yields at least a minimum cut's worth of edges between distinct classes (choose any one class). For each such edge, the nonconstant column difference has at least lambda(H) unequal-edge readings. Equality is attained by taking indicator potentials of minimum cuts in both factors and using their product as M.

For one arbitrary bad report require distance>=3; among product banks with n,m>=3 the exact cheapest cardinality is nm, achieved by the two ordinary cycles whose edge connectivities are both two. To prove minimality, either both connectivities are >=2, requiring at least n and m edges, or one is >=3 and the other connected. Then there are at least ceil(3n/2)(m−1)>=nm or its transpose because m>=3. This is not an optimality claim for arbitrary non-product banks.

Indeed the product cycle bank punctured at one coordinate has distance at least three and costs nm−1. It cannot be punctured at any two distinct coordinates while retaining that distance: any two distinct coordinates (row-edge, column-edge) are contained in a 2-by-2 box of row and column edges. Every such box is the support of a product minimum word because on a cycle any two distinct edges are a cut of a consecutive vertex interval. Thus two punctures leave a word of weight two.

## 3. Universal optimal 4-by-4 rectangle bank at distance three

For a 4-by-4 matrix there are nine independent variables modulo row/column gauges. Over F_2 any fixed bank that corrects one wrong binary report is a length L, dimension nine binary code of distance at least three, so Hamming's disjoint radius-one balls give
[
2^9(1+L)\le2^L.
]
This implies L>=13 (L<=12 all fail). In particular no fixed bank of fewer than 13 reports can work uniformly over prime-power rings, which include F_2.

The following 13 distinct physical rectangles attain 13, **over every field and over every Z/q**. Indices run 0..3 and each row lists (row i,row j,column k,column l):
```
1 2 2 3
1 3 0 2
0 1 0 3
1 2 0 1
2 3 0 3
0 3 0 2
0 2 1 3
0 2 0 2
0 1 1 2
2 3 1 2
1 3 1 3
0 3 1 2
0 3 1 3
```
Set last row and last column to zero and use the signed rectangle coefficient rows in the nine variables. For each of the 78 pairs of deleted reports, at least one remaining 9-by-9 minor is ±1. More precisely the number of unit minors (choosing nine of the eleven remaining rows) is 31 on seven deletion pairs, 32 on nineteen, 33 on forty, 39 on three, and 40 on nine. Thus any two erased rows leave a unimodular subsystem, implying all nonzero messages differ in at least three reports in every Z/q, field, or indeed commutative ring with unit. Unique Hamming decoding with one error follows: two candidates within radius one could differ only on at most two positions. This proves the sharp universal budget of **13** reports, saving three over the product cycle bank. It does not claim 13 is minimal for a specific odd characteristic separately.

The binary weight enumerator, low degree first, is (1,0,0,22,55,72,96,116,87,40,16,6,1,0). Thus distance is exactly three for the binary bank. The unit minors also certify its integral reconstruction, without a p-specific lookup.

## 4. Exact replay of every deletion and all binary words

```js
const R=[[1,2,2,3],[1,3,0,2],[0,1,0,3],[1,2,0,1],[2,3,0,3],[0,3,0,2],[0,2,1,3],[0,2,0,2],[0,1,1,2],[2,3,1,2],[1,3,1,3],[0,3,1,2],[0,3,1,3]];
const rows=R.map(([i,j,k,l])=>{let a=Array(9).fill(0n);for(let [x,s] of [[i,1n],[j,-1n]])for(let [y,t] of [[k,1n],[l,-1n]])if(x<3&&y<3)a[3*x+y]+=s*t;return a});
function det(A){
 A=A.map(x=>x.slice());let n=A.length,sign=1n,d=1n;
 for(let i=0;i<n-1;i++){let j=i;while(j<n&&A[j][i]===0n)j++;if(j===n)return 0n;
  if(j!==i){[A[i],A[j]]=[A[j],A[i]];sign=-sign}let p=A[i][i];
  for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)A[j][k]=(A[j][k]*p-A[j][i]*A[i][k])/d;
  for(let j=i+1;j<n;j++)A[j][i]=0n;d=p
 }return sign*A[n-1][n-1]
}
let hist={};for(let i=0;i<13;i++)for(let j=i+1;j<13;j++){
 let rem=rows.filter((_,k)=>k!==i&&k!==j),unit=0;
 for(let a=0;a<11;a++)for(let b=a+1;b<11;b++){
  let v=det(rem.filter((_,k)=>k!==a&&k!==b));if(v===1n||v===-1n)unit++
 }if(unit===0)throw Error("not universal");hist[unit]=(hist[unit]||0)+1
}
const mask=rows.map(row=>row.reduce((a,v,i)=>a|((Number(v&1n))<<i),0));
function parity(x){let p=0;while(x){x&=x-1;p^=1}return p}
let weights=Array(14).fill(0);
for(let x=0;x<512;x++)weights[mask.reduce((a,y)=>a+parity(x&y),0)]++;
console.log(hist,weights);
```

Three archive lenses: [shadow-compression benchmark correction](https://github.com/eliottcassidy2000/math/commit/8fcb078e08c20cd16bf82568744f166f18f34a2d) separates a compressed score from a recoverable payload; [strong ear-cut polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-from-codex-2026-06-22-S99-strong-ear-atoms.md) motivates naming literal pair contacts rather than a summed quadratic; [seam alphabet and parity determinant](https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00) motivates checking all characteristics rather than trusting a binary-only rank calculation. This is a direct 2D complement to the [dyadic physical clock code](https://github.com/eliottcassidy2000/each-problem/commit/c5b54b451af1c251c59e61297ace56c76b9b3f72) and [rooted weighted entropy](https://github.com/eliottcassidy2000/each-problem/commit/af4d57ab6fd54d2bc925469a3a5b25988548bcd8).

Next: determine the exact universal one-error tariff for larger n-by-m rectangular interaction registers. A sharp non-product family could supply a concrete information-theoretic tool for the mixed comparison tensor in Gilbreath, but no claim is made that the nonlinear integer signs or actual prime adjacency are encoded by these rectangle syndromes.
