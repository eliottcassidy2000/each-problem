# A twelve-site strong rigid tournament with exactly 140,077 Hamilton paths

The [all-order nonrigidity exclusion](https://github.com/eliottcassidy2000/each-problem/commit/7d83c1a50f7823a2b82add0e8faf6b6f13149b14) did not by itself construct a board. The [independent audit](https://github.com/eliottcassidy2000/math/commit/020062e4c1b9624c28cf986af57d1c64e7e1e9b9) confirms it, and the [independent positive compiler witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798269565013149) has 18 vertices. The following direct named quadratic apex construction has **12**. No minimum-order claim.

Out-neighbor masks, with bit j naming vertex j:
```
[1460, 481, 2442, 4083, 2726, 580, 2197, 1056, 1264, 1479, 2166, 931]
```
Independent exact counts by starting vertex:
```
[10130, 10407, 8407, 44725, 9472, 5065, 7571, 5284, 9524, 10664, 6427, 12401]
```
They sum to 140,077. The numbers of packs of zero through four vertex-disjoint nontrivial odd directed cycles are [1, 27136, 17325, 2011, 26]; the weighted sum at z=2 is independently 140,077. Exact reachability from each vertex confirms strong connectivity. The signed score histogram leaves only the permutations within equal outdegree to test, and that independent check gives one automorphism, as the all-order theorem requires.

## Finding the witness without trying 2^11 separate Hamilton DPs per core

Use the [named fresh-apex quadratic response](https://github.com/eliottcassidy2000/each-problem/commit/9335ce12acccd67f3ca6c7dafafd2517d30ce24d) at one path. For a core T, let E_i and S_i count spanning paths ending and starting at i. Let W_ij count ordered covers by two nonempty paths with first path ending at i and second starting at j. One subset endpoint DP on T and one on its opposite computes all E_i(S), S_i(S) and hence
```
W_ij = Σ_(∅≠S≠V) E_i(S) S_j(V\S).
```
If the apex beats exactly the sites with bit x_i=1, split a path at that apex. Its count is
```
H(T+x) = H(T)+ Σ_i (S_i−E_i+Σ_j W_ji)x_i
               − Σ_(i<j) (W_ij+W_ji)x_i x_j.
```
This is a genuine exact quadratic search over a named core. Enumerate all apex masks by deleting the least set bit and using the displayed correction. In the successful core, H(T)=26,705 and the sole hit is apex mask 931. It was found at zero-based core index 84 under the reproducible xorshift generator seeded with 20011. The returned array is the entire board, so reproducing the search is unnecessary for verifying the result.

Exact search and independent checker:
```js
const find=(target,seed=20011,n=11,max=2000)=>{
const N=1<<n,F=N-1;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
const pc=new Uint8Array(N);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
function dp(A){let V=new Float64Array(N*n);for(let i=0;i<n;i++)V[(1<<i)*n+i]=1;for(let s=1;s<F;s++)for(let q=s;q;q&=q-1){let i=31-Math.clz32(q&-q),z=V[s*n+i];if(!z)continue;for(let t=A[i]&~s;t;t&=t-1){let b=t&-t,j=31-Math.clz32(b);V[(s|b)*n+j]+=z;}}return V;}
for(let run=0;run<max;run++){
let A=Array(n).fill(0),At=Array(n).fill(0);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rng()&1){A[i]|=1<<j;At[j]|=1<<i;}else{A[j]|=1<<i;At[i]|=1<<j;}
let E=dp(A),S=dp(At),W=Array.from({length:n},()=>new Float64Array(n));
for(let u=1;u<F;u++){let v=F^u;for(let a=u;a;a&=a-1){let i=31-Math.clz32(a&-a),e=E[u*n+i];if(!e)continue;for(let b=v;b;b&=b-1){let j=31-Math.clz32(b&-b);W[i][j]+=e*S[v*n+j];}}}
let base=0,L=Array(n).fill(0);for(let i=0;i<n;i++){base+=E[F*n+i];L[i]=S[F*n+i]-E[F*n+i];for(let j=0;j<n;j++)L[i]+=W[j][i];}
let y=new Float64Array(N),masks=[];
y[0]=base;
for(let v=1;v<N;v++){let b=v&-v,i=31-Math.clz32(b),s=v^b;let q=y[s]+L[i];for(let t=s;t;t&=t-1){let j=31-Math.clz32(t&-t);q-=W[i][j]+W[j][i];}y[v]=q;if(q===target)masks.push(v);}
if(masks.length){let ms=masks[0],C=A.map((a,i)=>a|(ms>>i&1?0:1<<n));C.push(ms);return {run,seed,C,A,base,masks,L,degree:C.map(x=>{let k=0;for(;x;x&=x-1)k++;return k;})};
}
}
return {seed,max};
};
const verify=C=>{
const n=C.length,N=1<<n,F=N-1,pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
for(let i=0;i<n;i++)for(let j=0;j<n;j++){let c=(C[i]>>j&1)+(C[j]>>i&1);if(c!==(i===j?0:1))throw Error("orientation");}
let reach=1,old;do{old=reach;for(let i=0;i<n;i++)if(reach>>i&1)reach|=C[i];}while(reach!==old);
let allStrong=reach===F;for(let root=1;root<n;root++){reach=1<<root;do{old=reach;for(let i=0;i<n;i++)if(reach>>i&1)reach|=C[i];}while(reach!==old);allStrong&&=reach===F;}
const HByStart=[],O=new Float64Array(N);
for(let a=0;a<n;a++){
 const R=1<<a, D=new Float64Array(N*n);D[R*n+a]=1;
 for(let S=R;S<=F;S++)if(S&R){
  for(let u=S;u;u&=u-1){let i=31-Math.clz32(u&-u),q=D[S*n+i];if(!q)continue;
   if((S&-S)===R&&(C[i]&R)&&pc(S)%2&&pc(S)>=3)O[S]+=q;
   for(let v=C[i]&~S;v;v&=v-1){let b=v&-v,j=31-Math.clz32(b);D[(S|b)*n+j]+=q;}
  }
 }
 HByStart.push(D.slice(F*n).reduce((s,v)=>s+v,0));
}
const T=Array.from({length:N},()=>[0,0,0,0,0]);T[0][0]=1;
for(let S=1;S<N;S++){let R=S&-S;T[S]=T[S^R].slice();for(let U=S;U;U=(U-1)&S)if((U&R)&&O[U])for(let k=0;k<4;k++)T[S][k+1]+=O[U]*T[S^U][k];}
const g=Array.from({length:n},()=>[]);for(let j=0;j<n;j++)g[pc(C[j])].push(j);
let aut=0, P=[];function go(i){if(i===n){aut++;return;}for(let j of g[pc(C[i])])if(!P.includes(j)&&P.every((v,k)=>(C[k]>>i&1)===(C[v]>>j&1))){P.push(j);go(i+1);P.pop();}}go(0);
return {HByStart,cycles:T[F],HPack:T[F].reduce((q,v,k)=>q+v*2**k,0),H:HByStart.reduce((a,b)=>a+b,0),allStrong,aut};
};
const answer=find(140077);
console.log(answer,verify(answer.C));
```

Three archive lenses:
- [Signed moat versus average](https://github.com/eliottcassidy2000/math/commit/f849969ef24543684e022e03d71bdb28c855741a): an average or a promising bias cannot certify an individual target. Here the full named quadratic is evaluated exactly.
- [Static versus dynamical orbit rigidity](https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380): target rigidity is separate from target existence. The obstruction selects the construction lane; the explicit masks finish this target.
- [Denominator-sieve admission](https://github.com/eliottcassidy2000/math/commit/7fc6e34c43f9099759399442ec75ad3990d921c2): eliminate a large candidate space by one exact marked read rather than re-running the global computation for every candidate. All apex queries reuse the same endpoint and splice registers.

This settles this deliberately chosen Hamilton count only, not arbitrary rigid targets or Chan–Pak.
