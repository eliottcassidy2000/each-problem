# Four-site lossless regularization of a tournament skew spectrum

Let S be the skew adjacency of any tournament of even order n≥2. There is a regular tournament on 4n+1 vertices whose j-th smallest *nonzero* singular value is at most the j-th smallest singular value of S, for every 1≤j≤n, counting multiplicity. In particular no factor depending on n is lost at the balancing apex.

## The contact

Let C be the skew matrix of the directed triangle oriented 0→1→2→0. Set r=(1,1,−1)^T and use the four-site matrices
```
Q = diag(C,0)
E = [[0_(3×3), r], [−rᵀ,0]]
P = [[−diag(r), r], [rᵀ,−1]]
v = (1,−1,0,0)ᵀ.
```
This shrinks Euler's six-site attachment to a triangle and one local guard. In particular, Q and P have disjoint support and their supports partition the entries; Q+E is an actual tournament skew. Also P1=Q1=0, Ev=0, Pv=−v, and E1=(1,1,−1,−1)ᵀ. Define
```
T = S⊗P + I_n⊗E + J_n⊗Q.
```
The skew off-diagonal contact S_ij P+Q has all entries ±1. The row-sum vector is z=1_n⊗E1, so R=[[T,−z],[zᵀ,0]] is a regular tournament skew. For x⊥1_n, writing y=(x⊗v,0), we have
```
R y = (−Sx⊗v,0).
```
In particular the bottom component vanishes exactly, since zᵀ(x⊗v)=0 (also (E1)ᵀv=0). This is an equality for one application, not an assertion that the test subspace is invariant.

## Ordered comparison

A skew tournament matrix of even size is nonsingular: reducing modulo 2 gives I+J, invertible in even dimension. The same shows rank R is at least 4n by taking a principal even submatrix; regularity gives kernel exactly the all-ones line. The test vectors y are orthogonal to it because v sums to zero.

For a threshold t with k singular values of S at most t, their spectral subspace has dimension k; imposing x⊥1 leaves at least k−1 dimensions. The displayed norm identity and min–max give at least k−1 *nonzero* singular values of R at most t. Positive singular values of a real skew matrix occur with even multiplicity, so this rounds up to k. Taking t at each singular value of S proves the full ordered comparison. At the level of this particular contact ansatz, a two-site replacement cannot work: skew Q with row sums zero is zero, and E is then an invertible two-site tournament, so Ev=0 has only the trivial solution. This is not a general lower bound on regularization size.

This comparison is complementary to the [signed triangular guard](https://github.com/eliottcassidy2000/each-problem/commit/e8b50988f537d4567245061b30c7553da1ac0265), which gives the full limiting spectrum of one explicit family, rather than ordered guarantees for arbitrary input. Archived viewpoints: [dual root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguish score balance from a skew-direction observable; [ballot and syndrome read](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) suggests testing the physical row-sum syndrome directly; [adjacency before quotienting](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) suggests checking every physical interblock sign rather than inferring them from the quotient.

## Replay

Exact physical checks on both skew signs and the zero-sum test basis, with 117,842 tested output coordinates.

```js
const Q=[[0,1,-1,0],[-1,0,1,0],[1,-1,0,0],[0,0,0,0]];
const E=[[0,0,0,1],[0,0,0,1],[0,0,0,-1],[-1,-1,1,0]];
const P=[[-1,0,0,1],[0,-1,0,1],[0,0,1,-1],[1,1,-1,-1]];
const v=[1,-1,0,0];
const assert=x=>{if(!x)throw Error("certificate failed")};
const sum=a=>a.reduce((s,x)=>s+x,0);
let checked=0;
for (const n of [2,4,6,8,12]) {
 const all=2**(n*(n-1)/2), iter=n<=4?all:128;
 for(let q=0;q<iter;q++){
  const mask=n<=4?BigInt(q):(BigInt(q)*62831853071795864769n+27545878752863152673n);
  const S=Array.from({length:n},()=>Array(n).fill(0));
  let j0=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   S[i][j]=(mask>>j0++&1n)?1:-1;S[j][i]=-S[i][j];
  }
  const L=4*n,T=Array.from({length:L+1},()=>Array(L+1).fill(0));
  for(let i=0;i<L;i++)for(let j=0;j<L;j++){
   const a=i%4,b=j%4,h=i>>2,k=j>>2;
   T[i][j]=S[h][k]*P[a][b]+(h===k?E[a][b]:0)+Q[a][b];
  }
  for(let i=0;i<L;i++){T[L][i]=sum(T[i]);T[i][L]=-T[L][i];}
  assert(T.every((row,i)=>sum(row)===0&&row.every((u,j)=>i===j?u===0:Math.abs(u)===1&&u===-T[j][i])));
  for(let l=1;l<n;l++){
   const Y=Array.from({length:L+1},(_,i)=>i===L?0:((i>>2)===l?1:(i>>2)===0?-1:0)*v[i%4]);
   for(let i=0;i<=L;i++){
    const expected=i===L?0:-(S[i>>2][l]-S[i>>2][0])*v[i%4];
    assert(sum(T[i].map((u,j)=>u*Y[j]))===expected);
    checked++;
   }
  }
 }
}
console.log({checked});
```
