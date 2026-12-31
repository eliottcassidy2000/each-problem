# Adaptive edge observer: exact leading variance optimum through seven reads
Euler's [fixed-bank star optimum](https://github.com/eliottcassidy2000/each-problem/commit/6870abdf9b40529bf6dec1a9910ab26a7805c22d) extends the [universal observed wedge law](https://github.com/eliottcassidy2000/each-problem/commit/6441dd0d79585f96021bbef4f62b0f42518355c8). The fixed-bank optimum does NOT extend to adaptive selection. Here is an exact finite compiler for the leading adaptive variance; it also gives new budgets 4-7 without searching full tournaments.

For a fixed finite budget m, reveal distinct edges sequentially, choosing the next unordered pair from the previous literals. Conditioned on any history, the remaining signs are still independent fair coins; the adaptive history contains no additional hidden constraints. Let s_v be the partial signed degree, and Q=-sum of products of incident signs over all observed wedges. Then the degree-two term of E[P_n | history] is (2/(n)_2)Q, with P_n=H/EH. All higher terms are uniformly O_m(n^-4), since the history has at most m edges and every remaining contributing degree is at least four. Consequently
```
max Var(E[P_n|history at m]) = 4 V_m/(n)_2^2 + O_m(n^-6),
```
where V_m is the exact maximum E[Q²] and can be calculated on at most 2m named sites. The error is uniform over ALL deterministic or independently randomized adaptive policies. A randomized policy cannot improve the Bellman maximum.

When a new edge uv of sign t is inspected, Q changes by -(s_u-s_v)t, so the conditional expected squared martingale increment is exactly (s_u-s_v)^2. The Bellman recursion on partial oriented board B with h reads remaining is
```
V(B,0)=0
V(B,h)=max_{unread uv} [(s_u-s_v)^2 +(V(B+uv,h-1)+V(B+vu,h-1))/2].
```
Take the first edge 0->1 without loss by label symmetry. Its increment is zero. At each later decision it suffices to choose an edge among touched sites, one touched site and one fresh site, or two fresh sites. Every unused vertex is exchangeable conditional on the history. For n>=2m all those choices exist. The following DP uses integers scaled by 2^h, so each reported maximum is exact (no numerical optimization).

```js
const memo=new Map();
function V(edges,n,h){
 if(!h)return 0;
 const key=h+"|"+edges.slice().sort((a,b)=>a-b).join(",");
 if(memo.has(key))return memo.get(key);
 const s=new Int8Array(n+2), used=new Set();
 for(const x of edges){
   const i=x>>5,j=(x>>1)&15,t=x&1?1:-1;
   s[i]+=t;s[j]-=t;used.add((i<<4)|j);
 }
 let best=-1;
 for(let i=0;i<=n;i++)for(let j=i+1;j<=n+1;j++){
   if(j===n+1&&i!==n)continue;
   if(i<n&&j<n&&used.has((i<<4)|j))continue;
   const nn=Math.max(n,j+1),base=(i<<5)|(j<<1),d=s[i]-s[j];
   const total=d*d*2**h+V([...edges,base],nn,h-1)
       +V([...edges,base|1],nn,h-1);
   best=Math.max(best,total);
 }
 memo.set(key,best);return best;
}
for(let m=2;m<=7;m++) console.log(m,V([3],2,m-1)/2**(m-1));
```
The bit packing is only for m<=7 so no site index exceeds 15. Actual replay counts:
```
m   V_m                   fixed-star W=m(m-1)/2
2   1                     1
3   5                     3
4   10                    6
5   127/8                 10
6   375/16                15
7   517/16                21
```
The m=7 run visited 332724 distinct memo states (including the earlier budgets). For m=3, observe two meeting edges. If their signs relative to their shared vertex agree, take a third star edge; if opposite, close the triangle. Either outcome gives a third increment of squared magnitude four, while the second contributed one. This is the already familiar adaptive two-read-to-three-read switch; the DP gives the further exact optimum constants.

The result is an asymptotic leading-variance optimization at fixed m, not an exact finite-n ordering of policies with tied leading coefficients. An optimal leading policy always exists and can be obtained by recording the maximizers of the recursion. An explicit decision tree uses no unknown tournament labels beyond the observed history. The hard remaining question is a structural all-m recurrence or near-optimal policy when m grows with n; then higher degree terms must be separately controlled.

Three archive lenses: [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c), [score-class orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The bank's utility is in its realized signed endpoint difference, not only its fixed unsigned wedge count.
