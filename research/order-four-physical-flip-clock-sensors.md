# Four-vertex Hamilton-weighted flip clocks attain the free sensor bound generically and at the cube endpoint

The [three-vertex physical clock](https://github.com/eliottcassidy2000/each-problem/commit/27c2d2baef2378b1cda60b49f42626caf6c85e1c) has a generic two-sensor optimum. Order four instead has an unavoidable *eight-dimensional central eigenvalue*. This note gives exact named-board certificates; it does not classify every isolated nonzero real parameter.

Encode the 64 tournaments by bits in lexicographic edge order 01,02,03,12,13,23, a 1 meaning the arc points forward. Set A=adjacency of the six-dimensional cube, H=the number of directed Hamilton paths, and B(t)=A+t diag(H). A named board b returns the rows e_b^T B(t)^k, k=0,...,d−1 for horizon d. Exactly 24,16,24 boards have H=1,3,5, respectively.

| Parameter | Minimum sensors, even if free linear reads allowed | Minimum ticks at that sensor count | Named witnesses |
|--|--:|--:|--|
| All real t outside a finite algebraic set, in particular ±1,…,±24 | 8 | 8 | 7,9,10,25,29,44,46,49 |
| t=0 | 20 | 4 | 0,3,5,12,13,19,20,21,22,26,35,39,40,46,47,48,49,52,53,56 |
| Pure diagonal clock c diag(H)+bI, c≠0, no flip term | 24 free, 64 named | 3 free, 1 named | All boards are needed for named reads |

For the first two rows the same lower bounds apply to free and named reads, so the physical witnesses attain the free optimum. An overall nonzero rescaling of B or addition of a scalar multiple of I does not change the span of any truncated bank: the two banks of powers are related by an invertible triangular transformation at each mark.

## Uniform rank obstruction from a bounded-degree pencil

Write D=diag(H−3), supported on 48 coordinates, and K(t)=A+tD. Let P multiply a board by (−1)^popcount(board). Then P K(t) P = −K(−t). So ranks at opposite parameters agree. Exact fraction-free elimination below gives rank 44 at zero and 56 at all 24 positive integer samples through 24. Every 57×57 minor of K is a polynomial of degree at most 48: any factor of t is picked from one of the 48 nonzero diagonal entries. All these minors vanish at the 49 points −24,…,24. Each is therefore identically zero. Thus the 3t eigenspace of B(t) has dimension at least eight for every real t, irrespective of sensor locations or horizon. At most seven arbitrary rows cannot separate its elements. It has dimension exactly eight generically, since the rank is 56 at 1.

The eight chosen named boards at horizon eight give a square 64×64 bank. It has full rank mod 1009 at t=1 through 24, so its determinant is a nonzero integer polynomial; the sign parity conjugacy and scalar-shift equivalence give the opposite samples as well. Its real zero set is finite, but a zero of this particular determinant need not be a parameter where all choices fail. Eight ticks is necessary at eight sensors by the total reading count.

At t=0, the Walsh characters indexed by edge subsets diagonalize A with eigenvalues 6−2j and multiplicity binom(6,j), j=0,…,6. The central multiplicity 20 and the total dimension 64 force the lower bounds. The displayed named bank reaches rank 64 mod 1009 at horizon four. For the pure diagonal clock, the eigenvalue multiplicity lower bound is 24. Group the rows by pairing, arbitrarily, one H=1 coordinate with one H=5 coordinate and, for 16 of these pairs, one H=3 coordinate. The sum of the coordinate reads in each group over three powers separates them by Vandermonde. Named rows instead never see another coordinate.

## Exact replay (JavaScript)

```js
const edges=[];
for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)edges.push([u,v]);
const perms=[];
function visit(a){if(a.length===4){perms.push(a);return;}
 for(let i=0;i<4;i++)if(!a.includes(i))visit([...a,i]);}
visit([]);
const H=Array.from({length:64},(_,x)=>perms.filter(p=>p.slice(1).every((v,j)=>{
 const u=p[j],k=edges.findIndex(e=>e.includes(u)&&e.includes(v));
 return ((x>>k)&1)===+(u<v);
})).length);
if([1,3,5].map(h=>H.filter(x=>x===h).length).join()!=="24,16,24")throw Error("H");
const bit=[1,2,4,8,16,32];
function exactRank(t) {
 let A=H.map((h,i)=>H.map((_,j)=>BigInt(i===j?t*(h-3):+bit.includes(i^j))));
 let r=0,d=1n;
 for(let c=0;c<64;c++){
  let p=A.findIndex((v,i)=>i>=r&&v[c]!==0n);
  if(p<0)continue;
  [A[p],A[r]]=[A[r],A[p]];
  let b=A[r][c];
  for(let i=r+1;i<64;i++){
   let a=A[i][c];
   for(let j=c+1;j<64;j++){let z=b*A[i][j]-a*A[r][j];if(z%d)throw Error("nonexact");A[i][j]=z/d;}
   A[i][c]=0n;
  }
  d=b;r++;
 }
 return r;
}
for(let t=0;t<=24;t++)if(exactRank(t)!==(t?56:44))throw Error("central rank");
const rankFactory=(H,t,m=1009)=>{let N=64;const mod=x=>{x%=m;return x<0?x+m:x};let inv=Array(m).fill(0);inv[1]=1;for(let i=2;i<m;i++)inv[i]=m-Math.floor(m/i)*inv[m%i]%m;let powers=Array.from({length:N},(_,i)=>{let ret=[],x=Array.from({length:N},(_,j)=>+(i===j));for(let k=0;k<N;k++){ret.push(x);x=x.map((c,j)=>mod(t*H[j]*c+x[j^1]+x[j^2]+x[j^4]+x[j^8]+x[j^16]+x[j^32]));}return ret;});let rank=(ids,D)=>{let A=Array(N).fill(null),r=0;for(let id of ids)for(let x0 of powers[id].slice(0,D)){let x=x0.slice();for(let j=0;j<N;j++)if(x[j]){if(A[j]){let a=x[j];for(let l=j;l<N;l++)x[l]=mod(x[l]-a*A[j][l]);}else{let a=inv[x[j]];for(let l=j;l<N;l++)x[l]=x[l]*a%m;A[j]=x;r++;break;}}}return r;};return rank;};
const S=[7,9,10,25,29,44,46,49], Z=[0,3,5,12,13,19,20,21,22,26,35,39,40,46,47,48,49,52,53,56];
for(let t=1;t<=24;t++)if(rankFactory(H,t)(S,8)!==64)throw Error("named rank");
if(rankFactory(H,0)(Z,4)!==64)throw Error("cube endpoint");
```

Archive lenses: [aligned far-element tooth narrowing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11838-L11845) separates a stable branch from its special endpoint; [address derivatives and adjugate collisions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55891-L55898) motivate retaining the named rows rather than the spectrum; [exact mod-p check of a seesaw rank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66830-L66839) separates a genuine exact rank certificate from numerical evidence.
