# S80: the Eisenstein runner cloud is one named flip from a carousel

Source: [Klein S80](https://github.com/eliottcassidy2000/math/commit/c64caff335e3babf8f73813c8a01bb335da515a2), HYP-3813. Transfer 465, logical 2747.

## Exact phase gap and tournament classification

Take n>=4, D=n²-n+1, N=n-1, C_n={1,...,n-2,n(n-1)}. At t*=n/D the ordered residues of v t* are x_k=nk for k=1,...,N-1, and x_N=D-n=n(N-1)+1. The gap sequence is n repeated n-3 times, followed by 1, then the wrap gap 2n. The nearest phases to the observer are ±n. The killer speed itself is -1 modulo D; its phase is -n (correcting the archived print statement labelling 182 as the phase, rather than the speed residue).

Use the rotational tournament with i->j iff 0<(x_j-x_i) mod D<D/2. For base points k<l<N, this is exactly l-k<=floor(N/2). For the last point the forward distance is x_N-x_k=n(N-1-k)+1.

* If n=2r+1 is odd, N=2r: the last point is reached exactly when N-k<=r, the same rule as the base arcs. Thus this N-vertex cloud is literally the carousel of odd order n with its final vertex removed, in the induced increasing labeling. Scores are r and r-1, r copies each.
* If n=2r is even, N=2r-1: in the ordinary odd carousel k->N exactly when k>=r; the cloud reaches N already when k>=r-1. All other edges agree. Thus reverse the single *maximal-step* carousel arc N->r-1. The regular score r-1 changes to r at r-1 and r-2 at N; all others unchanged.

The score formula c3=binom(N,3)-sum_i binom(d_i,2) gives
    n odd:  c3 = N(N²-4)/24,
    n even: c3 = N(N²-1)/24 - 1.
At n=14 the archived 90 is 91-1. Hence the two parities have different exact structural meanings, rather than one imprecise near-regular description.

## Exact loss of the odd-cycle packing statistic

For even n, compare with the regular carousel on N vertices. In the archived [all-tournament correction law](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), for skew adjacency S and s=S1, the correction to the regular c5+2o2 value is
    (||Ss||²-(N²-6)||s||²)/32,
where o2 counts unordered pairs of directed triangles sharing an edge.

Here s=2(e_{r-1}-e_N). Since the flipped endpoints are separated by a maximal carousel step, their skew adjacency columns have opposite signs at **every** other vertex (check the two complementary semicircle intervals). The flip changes only the two endpoint entries, whose column differences have magnitude 1. Thus ||s||²=8 and ||Ss||²=4(4(N-2)+2)=16N-24. The exact loss is
    Δ(c5+2o2)= -(N-3)(N+1)/4 = -(n-4)n/4.
For n=14 the loss is 35. This measures a marked physical seam; it is not a Hamilton path extremal statement.

If the final point is moved from x_N=n(N-1)+1 to n(N-1)+delta for integer 1<=delta<=n, then for even n the single flipped arc persists exactly through delta<=n/2; thereafter the cloud is the unmodified carousel. For odd n the orientation is unchanged throughout. This follows by putting delta in the same explicit half-turn inequality. Clearance at the observer on this restricted last gap equals n only at delta=1; for delta>1 it is n+1-delta.

## Scope correction

The covering condition alone (every q<=n divides some speed) does NOT force speeds 1,...,n-2. For example a primitive set of n-1 distinct speeds L,L+1,...,L+n-2 with L=lcm(1,...,n) covers every required modulus but has no small speed. Consequently the geometric picture proves the exact theorem for this **specified runner family**, not a global covering-min or Lonely Runner lower bound. The last-speed grid formula in [S79](https://github.com/eliottcassidy2000/each-problem/commit/707156bc9c39fe6f7de460755952721e904de575) is likewise restricted. No inference about the full conjecture or the claimed global extremizer is justified.

## Exact replay

Check 161,699 unordered arcs and 97 score/triangle formula cases, n=4,...,100. For the following direct replay of the cycle statistic, use all n even through 20; the computed differences are 0,-3,-8,-15,-24,-35,-48,-63,-80.

```js
function cycles(A,k){
  let N=A.length,ans=0;
  function dfs(s,u,used,l){if(l===k){ans+=A[u][s];return}
    for(let v=s+1;v<N;v++)if(!used.has(v)&&A[u][v]){
      used.add(v);dfs(s,v,used,l+1);used.delete(v)}}
  for(let s=0;s<N;s++)dfs(s,s,new Set([s]),1);return ans}
function stat(A){let N=A.length,o=0;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(A[i][j]){
    let t=0;for(let k=0;k<N;k++)t+=A[j][k]*A[k][i];o+=t*(t-1)/2}
  return cycles(A,5)+2*o}
let checked=0;
for(let n=4;n<=100;n++){
  let N=n-1,D=n*n-n+1;
  let x=Array.from({length:N-1},(_,k)=>n*(k+1)).concat(D-n);
  let A=x.map(u=>x.map(v=>{let d=(v-u+D)%D;return +(d>0&&2*d<D)}));
  let B=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>
    j===i?0:j>i?+(j-i<=Math.floor(N/2)):+(i-j>Math.floor(N/2))));
  let diff=0;
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
    diff+=A[i][j]!==B[i][j];checked++}
  if(diff!==(n%2===0?1:0))throw Error("edge");
  let c=N*(N-1)*(N-2)/6;
  for(let row of A){let s=row.reduce((a,b)=>a+b,0);c-=s*(s-1)/2}
  let pred=n%2===0?N*(N*N-1)/24-1:N*(N*N-4)/24;
  if(c!==pred)throw Error("triangle");
  if(n%2===0&&n<=20&&stat(A)-stat(B)!==-(N-3)*(N+1)/4)throw Error("stat")}
console.log(checked); //161699
```

Fresh archive lenses: [normalized flipped-board cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [literal shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [score read and named Landau order](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d). Cauchy's [touching-window chain correction](https://github.com/eliottcassidy2000/each-problem/commit/c4c953cd942703b8aa594277ec4d1554a7918bbe) provides a complementary packing register which may read the single maximal-step flip without a full Hamilton enumeration.
