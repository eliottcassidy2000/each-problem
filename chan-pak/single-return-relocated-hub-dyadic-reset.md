# Moving the mark: one exact dyadic reset on the single-return rail

This addresses the mark relocation left by the
[fixed-hub no-renewal theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798260907961309).
It proves an actual dyadic reset with a new mark, and excludes repeating
it with another newly added mark in this particular single-return family.

Let I be any tournament with marked u. Write H=H(I), G for its number
of Hamilton paths ending at u, and
`C=Σ_{u∈S⊂eq I} H_start(u)(S) H(I−S)`.
Append transitive X, then a singleton w. All new arcs go forward in
I,X,w except w→u. For a new mark v in X let L,R count the X sites before
and after v. Then the new ordered two-cover count rooted at v is exactly
```
C_v = 2^(R+1) H + 2^(L+1) 3^R C − [L=0] G.
C_w = H + 2^(L+R+1) C.
```

**Proof.** Call the rooted path the first path. If no return edge is
used, the first path starts at v, uses none of I or the L earlier X
vertices, and independently chooses the R later vertices and w.
The second starts on I and appends the rest. There is one forbidden
routing: L=0, the first path takes all R later X sites and omits w,
and the second path ends its I segment at u. Subtract G.
If the return is in the first path, it visits w→u and uses a rooted
subset of I after returning; the other path takes the complementary
I sites. Each earlier X vertex goes to the second path or the first
path after returning; each later one also has the option before the
return. Thus this case contributes 2^L 3^R C. If the return is in the
second path, split I between its pre-return path and its post-return
rooted path, again C. Each earlier X site goes before or after the
return in that path; each later site additionally has the first path
available. There is no forbidden empty seam before w because u lies
after w. This gives the same contribution. Rooting at w gives either
a singleton first path (H) or the return followed by an I split and
the two-way X allocation. No other path types are possible.

## Sharp first reset and failed repeat

From singleton I, H=C=G=1. For L=0, C_v is odd and greater than one.
For L≥1 the two positive terms have 2-valuations R+1 and L+1;
if unequal their sum has an odd part greater than one. Thus L=R,
and `C_v=2^(R+1)(1+3^R)`. For positive even R the second factor is
2 mod 8 but greater than 2; for odd R it is 4 mod 8 and can equal
4 only at R=1. The unique dyadic C_v is 16, at L=R=1, on the
strong five-site board with every forward arc except 4→0, marked at 2.
The new mark w has odd count >1. The old hub has count
2^(|X|+1)−1, also odd >1.

On the five-site board marked at 2 the data are (H,C,G)=(9,16,2).
The two paths ending at 2 are (1,3,4,0,2) and (3,4,0,1,2);
the Hamilton total is 1+2^3=9. Use this marked board as the next input:
- If L≥1,R≥1 then C_v is divisible by 3.
- If L≥1,R=0 then C_v=2(9+2^(L+4)), twice an odd integer >1.
- If L=0,R≥2 then C_v≡6 mod 8; the remaining R=0,1 give 48 and 130.
- At the next w the marked count is 9+2^|X|·16, odd >1.

Thus no new middle or terminal mark gives a second dyadic reset from this
seed with one singleton return. This does not rule out a different old
mark, a larger return shore, multiple ports, or non-dyadic exact-count
compilers. The reset here is genuine but does not solve Chan–Pak.

## Checks and archive connections

The replay compares the formulas against a distinct subset path DP on
every named I of order ≤4, all old marks, and L=0,…,2, R=0,…,3
(3,420 checks of both relocated marks).

- [Fresh ternary continuation](https://github.com/eliottcassidy2000/math/blob/1b66550eae98f33b5f35f6ef66c2aa639e216c99/05-knowledge/results/path_splice_rows_continuation_20261116/CONTINUATION.md) requires
  more than attaining one digit. Here the first dyadic mark exists but its
  deletion and endpoint counts cannot be discarded when testing another.
- [Rebalanced seam boxes](https://github.com/eliottcassidy2000/math/blob/40c769d6395028998dffc114d4555bd3b7668097/research/weil_gilbreath_mixed_periodic_rebalanced_collision_boxes.md) keep
  disjoint physical placements before charging the seam. Here returning
  through the first or second path gives an exact disjoint split with a
  separate no-return subtraction.
- [20p aliquot first-return rail](https://github.com/eliottcassidy2000/math/blob/d077611d394c0ce96808125fdf5d8bb08d76d586/05-knowledge/results/aliquot_20p_exact_return_search_20261209/README.md)
  distinguishes equal-looking one-step data from actual return.
  Here the obstruction is the propagated odd part or the mod-eight debit.

```js

function make(I,u,t,n,W){
let d=I.length, N=d+t+n, A=Array.from({length:N},()=>Array(N).fill(0));
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
 const b=j<d?I[i][j]:Number(!(i===u&&j>=d+t&&((W>>(j-d-t))&1)));
 A[i][j]=b;A[j][i]=1-b;
}return A;
}
function bank(A){
const n=A.length,N=1<<n,H=Array(N).fill(0),D=new Float64Array(N*n),out=Array(n).fill(0);
H[0]=1;
for(let M=1;M<N;M++){
 for(let i=0;i<n;i++)if((M>>i)&1){let V=M^(1<<i),R=V===0?1:0;for(let j=0;j<n;j++)if((V>>j)&1&&A[i][j])R+=D[V*n+j];D[M*n+i]=R;H[M]+=R;}
}
for(let M=1;M<N;M++)for(let i=0;i<n;i++)out[i]+=D[M*n+i]*H[(N-1)^M];
return {H:H[N-1],C:out,D:out.map((_,i)=>H[(N-1)^(1<<i)])};
}

function ending(A,u){
 const n=A.length,N=1<<n,p=new Float64Array(N*n);
 for(let M=1;M<N;M++)for(let i=0;i<n;i++)if((M>>i)&1){
  let V=M^(1<<i);if(V===0)p[M*n+i]=1;
  else for(let j=0;j<n;j++)if((V>>j)&1&&A[j][i])p[M*n+i]+=p[V*n+j];
 }return p[(N-1)*n+u];
}
function named(n,z){
 let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=z&1;A[j][i]=1-(z&1);z>>=1;}
 return A;
}
let checks=0;
for(let d=1;d<=4;d++)for(let z=0;z<2**(d*(d-1)/2);z++){
 let A=named(d,z),B=bank(A);
 for(let u=0;u<d;u++)for(let L=0;L<=2;L++)for(let R=0;R<=3;R++){
  const t=L+R+1,G=ending(A,u);
  const N=bank(make(A,u,t,1,1));
  if(N.C[d+L]!==2**(R+1)*B.H+2**(L+1)*3**R*B.C[u]-(L===0?G:0) ||
     N.C[d+t]!==B.H+2**t*B.C[u])throw Error('relocation');
  checks++;
 }
}
console.log(checks);

```
