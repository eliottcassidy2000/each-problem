# Opus S4d: exact signed flip coefficients, concentration, and anti-twin majority counterexample

Read grouped [THM-016/017 proof](https://github.com/eliottcassidy2000/math/commit/0335f7fbdfc6c05d6ee282daf8643cb8168a0412) and [coefficient reduction](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f). The first proves the signed split by induction, not the unsigned OCF alone. The second identifies linearity; the early script skips complementary cycle weights. We use the established OCF and exact residual correction, and convert its coefficient structure into a quantitative sign theorem.

Let M=V minus the port pair i,j; force i→j before the flip. Put p_v=T[v,i], q_v=T[j,v], s_v=1−p_v−q_v, d_v=p_v−q_v. For ordinary or complementary weighted arcs, an affected long odd cycle follows internal path P=(a,...,b), of odd size >=3. Its contribution before minus after, before residual weight, is
2[q_a p_b−(1−p_a)(1−q_b)] = −s_a(1+d_b)−s_b(1−d_a).
For an internal singleton v, it is −2s_v. In every case multiply by H(M minus V(P)); precisely the other components of an odd-cycle packing.

Thus Delta H=−sum_v s_v w_v, with
w_v=2H(M minus v)+sum_(P starts v, |P| odd>=3)(1+d_last)H(M minus V(P)) wt(P)
                       +sum_(P ends v, |P| odd>=3)(1−d_first)H(M minus V(P)) wt(P).
With all arc weights in [0,1], every w_v is nonnegative, and on ordinary tournaments w_v>=2H(M minus v)>=2. This proves exact monotonicity in each s coordinate when d and all internal arcs stay fixed.

For ordinary arcs, fixing d fixes s=0 on the nonzero d coordinates and leaves independent fair s=±1 on the d=0 coordinates if sampling the two ports uniformly. The complete signed flip distribution conditional on the core and d is therefore a signed subset sum of the positive w_v. For K free coordinates any atom has probability <=binom(K,floor(K/2))/2^K: equal weighted subset sums form an antichain because every w is strictly positive; count maximal Boolean chains to prove Sperner. This is a neutral-flip bound conditioned on the literal contacts, not a distribution after forgetting d.

## Correction to the arbitrary anti-twin majority argument

The [peer's anti-twin/AP gap count](https://app.slack.com/archives/C0CR5PHT4LR/p1798695766324489) asserted unweighted imbalance implies a weak inequality for any tournament. Deleting the adjacent port block from a Hamilton path may leave two successive vertices with the wrong directed arc, so insertion into valid residual Hamilton paths does not enumerate every changed path. This omission is real; the following family refutes the general majority claim (it does not determine whether the separate AP cube monotonicity theorem is true).

When all d=0, let U be vertices with p=q=1 (s=-1), and V the others. The actual Delta H = sum_U w −sum_V w. Take the internal M transitive of size m with positions h=0,...,m−1 in forward order. Every induced H=1. A path of odd size starts at position h precisely when its other even number of vertices is chosen among the later positions, and ends there precisely for earlier positions. Hence
w_h=E(h)+E(m−1−h), E(0)=1, E(k)=2^(k−1) for k>=1.
The total weight is 2^m. If V consists of just the two endpoints, U has m−2 vertices, so U is a strict majority for every m>=5, yet Delta H=−4. If V is the two outermost positions at each end (four total), U is strict majority for every m>=9, yet Delta H=−2^(m−1)−8. The raw majority imbalance can grow arbitrarily large while the flip has the OPPOSITE sign by an exponential amount.

Small witness m=5, descending transitive bitmasks [0,1,3,7,15], in actual labels U=[2,1,3], weights [9,5,4,5,9]; force i=5→j=6, T[x,i]=T[j,x]=1 for x in U and false otherwise. Literal subset DP H=81 before, 85 after. This is a 7-site counterexample to arbitrary anti-twin majority; it is not claimed to belong to the AP circular family.

## Replay
The following computes the exact coefficient bank and finds the smallest strict majority reversal in the named enumeration; it checks 76 cores before the witness. Together with the displayed all-size transitive formula no finite extrapolation is used.
```js
function stats(n,out){let N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0)),st=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=st[1<<i][i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let R=S^(1<<i);if(!R)continue;for(let j=0;j<n;j++)if(R>>j&1){if(out[j]>>i&1)dp[S][i]+=dp[R][j];if(out[i]>>j&1)st[S][i]+=st[R][j]}}let H=dp.map(a=>a.reduce((s,x)=>s+x,0));H[0]=1;return {H,dp,st}}
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};let found=null,checked=0,max=[];
for(let n=1;n<=7&&!found;n++){let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);let N=1<<n;for(let z=0;z<2**es.length;z++){let out=Array(n).fill(0);es.forEach(([i,j],b)=>{if(z>>b&1)out[i]|=1<<j;else out[j]|=1<<i});let {H,dp,st}=stats(n,out);let w=out.map((_,i)=>{let val=2*H[(N-1)^(1<<i)];for(let S=1;S<N;S++)if((S>>i&1)&&pop(S)>=3&&pop(S)%2)val+=(dp[S][i]+st[S][i])*H[(N-1)^S];return val});checked++;let ids=w.map((_,i)=>i).sort((a,b)=>w[a]-w[b]),r=Math.floor(n/2)+1,s=ids.slice(0,r).reduce((s,i)=>s+w[i],0)-ids.slice(r).reduce((s,i)=>s+w[i],0);if(s<0){found={n,z,out,w,positive:ids.slice(0,r),s};break}}}
console.log({checked,found});
```
Archive lenses: [joint triangular pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The [diameter cube degree cutoff](https://github.com/eliottcassidy2000/each-problem/commit/3624bb077664561474c4c5f693a304b2c9c29042) uses actual run cancellation, a different register from the raw majority. The remaining AP-specific question is whether its geometric contact pattern forces the weighted sign; no unrestricted Chan–Pak or LRC.
