# Every binary word is an affine borrow marker in linear base

The [signed multiplication detector](https://github.com/eliottcassidy2000/each-problem/commit/6dc647b677b9b87bfc0d25efe542cf0786eec0db) uses digits 1 and 2 and excludes constant patterns to make every borrow stop after one column. If a length-dependent integer offset is allowed alongside the multiplication, a uniform base 2k+2 works for **every** length-k binary pattern, including constant ones and overlapping runs. It uses the original unshifted digits 0 and 1. At base 2k+1 the same localization works if one retains the incoming-borrow bit, instead of demanding a fixed two-symbol marker bank.

Read bits in increasing place order and encode n input digits x_i by X=sum_i x_i b^i. Fix a pattern p_0,...,p_(k−1) and let W=sum_i 2(1−2p_i)b^(k−1−i). For each convolution column j define r_j as the number of ones p_i whose aligned input index j−k+1+i belongs to [0,n−1]. Set A=sum_j a_j b^j, j=0,...,n+k−1, where

    a_j = 2r_j−1   for k−1≤j<n,
    a_j = 2r_j+1   otherwise.

In particular the last column is a sentinel with raw digit 1 and no products in it. The operator is the single affine evaluation Y=WX+A. The offset depends only on n and p, not on the input bits.

In a full interior window, the raw column is 2 times the Hamming distance from p minus one. On a partial end window, it is 2 times the distance restricted to present bits plus one. Thus it is −1 precisely at a hit, and otherwise in [1,2k−1] (partial windows have at most k−1 entries). An incoming borrow subtracts at most one. Accordingly a hit borrows once regardless of incoming state, and every non-hit absorbs any incoming borrow. There are no positive carries. The sentinel absorbs the last borrow, so ordinary digit normalization is valid even if W or a coefficient of A is negative.

A hit emits b−1 if its predecessor was not a hit, b−2 otherwise. For b≥2k+2 both digits lie strictly above the entire ordinary output alphabet. For b=2k+1, scan from low to high with known incoming borrow e∈{0,1}: test the digit against b−1−e, and set the next e to the result. A non-hit has digit at most 2k−1−e, so it cannot pass this test. This handles runs of arbitrarily many adjacent hits (for instance constant patterns) without guards hidden in the input.

Every borrow adds b−1 to the digit sum relative to the raw sum. Therefore the exact count μ satisfies

    (b−1) μ = s_b(Y) − 2(k−2|p|₁)s_b(X) − Σ_j a_j.

The affine allowance is essential to this argument, not a rebuttal of the homogeneous weight-one obstruction. The statement concerns a prescribed word detector, not a general result about the dynamics of a cellular automaton or the digits of an irrational number.

## Finite replay

For base 2k+2 the following checks all 123,564 pattern/input pairs for 1≤k≤6, k≤n≤9, including adjacency, constant patterns, and a word the same length as the pattern. If n<k the interior set is empty and the proof gives zero hits.

```js
const pop=x=>x.toString(2).replace(/0/g,"").length;
for(let k=1;k<=6;k++)for(let n=k;n<=9;n++)for(let p=0;p<1<<k;p++){
 const b=BigInt(2*k+2),bit=i=>p>>i&1;
 let W=0n,A=0n,B=1n,rawA=0;
 for(let j=0;j<k;j++){W+=BigInt(bit(k-1-j)?-2:2)*B;B*=b;}
 B=1n;
 for(let j=0;j<n+k;j++){
  let r=0;
  for(let i=0;i<k;i++)if(bit(i)&&0<=j-k+1+i&&j-k+1+i<n)r++;
  let a=2*r+(j>=k-1&&j<n?-1:1);
  A+=BigInt(a)*B;B*=b;rawA+=a;
 }
 for(let w=0;w<1<<n;w++){
  let X=0n,B=1n;
  for(let i=0;i<n;i++){if(w>>i&1)X+=B;B*=b;}
  let Y=W*X+A,sum=0,mu=0;
  for(let j=0;j<n+k;j++){
   const d=Number(Y%b);Y/=b;
   const hit=j>=k-1&&j<n&&((w>>(j-k+1))&((1<<k)-1))===p;
   if((d>=2*k)!==hit)throw Error("bad position");
   mu+=+hit;sum+=d;
  }
  if(Y||sum-2*(k-2*pop(p))*pop(w)-rawA!==(2*k+1)*mu)throw Error("bad count");
 }
}
```

## Archive parallels

- [Voltage concordance versus the labeled skew product](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10431-L10440): coarse equality does not name the hidden register. Here at the smaller base an actual one-bit state is retained instead of trusting a static digit label.
- [The failed fixed-template repair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27682-L27690): do not mistake a finite cutoff for an all-length theorem. Here the same coefficient design covers all n, with a deterministic boundary term instead of a finite bank of guards.
- [Curried lost-coordinate functional](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46756-L46762): a quotient should say where loss is restored. Here the scalar digit sum counts hits, while the digit/state read restores their named positions.
