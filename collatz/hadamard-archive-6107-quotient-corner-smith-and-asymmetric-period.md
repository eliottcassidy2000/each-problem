# Exact integral quotient-corner Smith form and all-prime wedge period

2026-12-24, transfer 6107. [Source paired-tiling and deep period](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hardy_tiling_rank_and_deep_wedge_period_20261210/README.md). The prior [asymmetric mask Smith law](https://github.com/eliottcassidy2000/each-problem/commit/96cbd0ec83c4502bca2608863ee220cedf44cbcf) gives rank. Here classify the least translation period of every compatible block and separate it from the rank, and give the integral Smith form of the actual (unreduced) quotient board.

## Integer four-corner lift

Write ab=Mq+r with centered residue r. For j,k running through any initial consecutive row/column intervals of lengths at least two starting at zero, the quotient array is Q(j,k)=q+bj+ak+Mjk.
Its exact integral Smith factors are g and |r|/g, with g=gcd(q,a,b,M) and the second zero when r=0; remaining slots are zero. In particular every four-corner minor is
[
\det\begin{pmatrix}Q(j,k)&Q(j,k')\\Q(j',k)&Q(j',k')\end{pmatrix}
=-r(j'-j)(k'-k).
]
Indeed Q factors as the matrix of rows (1,j), then [[q,a],[b,M]], then columns (1,k)^T. Integer differences reduce each outer factor to an identity on its first two rows or columns with all others zero; for instance retain row 0, replace row1 by row1-row0, and subtract their affine combination from later rows. The core determinant is Mq-ab=-r, and the gcd of its entries is g. This proves the integral statement without a parity expansion. For p dividing M the determinant modulo p cannot observe q independently; the first Smith factor can: it sees divisibility of all four named coefficients, including q. No claim is made that arbitrary tournament seams have this form.

## Least column periods for arbitrary asymmetric residue masks

Use the preceding all-prime theorem's notation: modulus p^N, lifts x=a+p^A r, y=b+p^B c; capped valuations i=min(v_p(a),A), j=min(v_p(b),B), s=min(v_p(z),N). For a nonzero mask (i.e. at least one 1), let I be the least valuation of an active row label x participating in xy=z for some permitted y. Then the exact column period in the lift-index cycle is
[
P=p^{\max(N-B-I,0)}
]
with
* I=i if i<A;
* I=A if i=A and j=B;
* I=s-j if i=A, j<B, s<N;
* I=max(A,N-j) if i=A, j<B, s=N.
The all-zero mask has period one; row periods follow by transposing.

Proof: a translation by t slots acts on y by p^B t. For every active x, the condition xy=z is invariant exactly when x p^B t is zero modulo p^N. This suffices for preserving all mask cells, because inactive rows have no ones. It is necessary by checking a single one in a row of minimum valuation I. The four cases for I follow from the valuation sum for a nonzero target, or the zero-product threshold for z=0; the saturated column shore includes zero and allows the minimum row valuation in both-saturated compatible blocks. This gives the period for every characteristic-free bit mask.

In particular when both shores are saturated at reduced depth D=N-A-B>0, *every compatible target has period p^D*, but rank D+1 at zero versus (w+1)phi(p^(D-w)) at nonzero reduced valuation w. Thus in the zero strip a logarithmic rank coexists with an exponential translation period. Period equals rank in the saturated-row/nonsaturated-column case; the transpose can instead have many zero columns per period. A mask period is not a Smith factor, and neither is a dynamical return time.

## Exact replay
For p=2,N<=4; p=3,N<=3; p=5,N<=2 test every depth and feasible target by constructing the literal bit columns and searching their least prime-power period. 12066 compatible blocks pass.

```js
let checks=0;
function val(x,p,N){let i=0;while(i<N&&x%p===0){i++;x/=p}return i}
for(let p of [2,3,5])for(let N=1;N<=(p===2?4:p===3?3:2);N++){
 let Q=p**N;
 for(let A=0;A<=N;A++)for(let B=0;B<=N;B++)for(let a=0;a<p**A;a++)for(let b=0;b<p**B;b++){
 let x=Array.from({length:p**(N-A)},(_,i)=>a+p**A*i),y=Array.from({length:p**(N-B)},(_,i)=>b+p**B*i),i=val(a,p,A),j=val(b,p,B);
 for(let z=0;z<Q;z++){
  let s=val(z,p,N),cols=y.map(v=>x.reduce((m,u,k)=>m|((u*v%Q===z?1n:0n)<<BigInt(k)),0n));
  if(cols.every(v=>v===0n))continue;
  let I=i<A?i:j===B?A:s<N?s-j:Math.max(A,N-j),exp=p**Math.max(N-B-I,0),actual=1;
  while(!cols.every((v,k)=>v===cols[(k+actual)%y.length]))actual*=p;
  if(actual!==exp)throw Error([p,N,A,B,a,b,z,actual,exp]);checks++
 }
 }
}
if(checks!==12066)throw Error(checks)
```

Three archive lenses: [signed-table receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640), [rank rigidity](https://github.com/eliottcassidy2000/math/commit/7e6f7585ca7e27f4d88089532363d17cab1a5abd), [nonunit axis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-clocks-supplement/RESULT.md). The peer's [rooted alternating defect-detection depth](https://github.com/eliottcassidy2000/each-problem/commit/c949f163e99af662cf3c14fc2890b4c653952573) isolates the first physically reachable defect; here a single active minimum-valuation row reads the exact period even if rank is much smaller. No trajectory termination or physical tournament-seam identity is asserted.
