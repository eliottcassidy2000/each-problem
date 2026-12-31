# Transfer 763: exact sublinear digit-run census by a cylinder-induced permutation graph

Frozen source: [radical-clock cylinder packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md). It replaces a linear-in-M radical clock by a sublinear geometric cylinder packing. The source also computed the maximum actual 6/7 run for q=83349 by enumerating all reduced numerators. Here the **actual run census itself** becomes sublinear, with no assumption on the radical lifting order.

Let q>1 be coprime to 10. Write P(u)=10u mod q on reduced residues 1≤u<q. Let L=ceil(log_10 q), B=10^L. Let S be the reduced residues u whose first L decimal digits of u/q are all 6 or 7. An exact enumeration inspects only the 2^L allowed length-L words w: interval [qw/B,q(w+1)/B) has length q/B<1, so at most one integer, namely ceil(qw/B). Check the right endpoint and coprimality. Thus |S|≤2^L<2q^{log_10 2}; no q-sized residue scan is required.

The induced directed graph on S with edge u→P(u) whenever P(u)∈S has indegree and outdegree≤1 (P is a permutation). Its components are directed paths and cycles. A cycle is exactly an all-6/7 rational orbit, hence maximum clean run infinite. Otherwise, if S≠empty, let h be the maximum number of vertices of a directed path. The maximum actual clean run is exactly

    K = L+h−1.

For a run of length K'≥L, its first K'−L+1 successive states all belong to S; conversely any path of h such states certifies h+L−1 consecutive clean digits. Since the graph is a subgraph of a permutation, enumerate paths by beginning at vertices whose P^{-1} predecessor is outside S and visiting every vertex once. Remaining vertices form cycles. This is O(2^L polylog q) bit-time up to integer-operation cost and dictionary sorting, and uses O(2^L) residue records. If S is empty, K<L; an exact shorter K can be found by inspecting the shorter cylinder levels. When q's radical factorization is available (as for the source radical clock), existence of a reduced numerator in an interval is checked by ordinary inclusion-exclusion over its distinct prime factors, so even this fallback uses O(2^L·2^{ω(q)} polylog q) time. No factoring is required for the main nonempty case or for the bound K<L.

## Sharper approximation bound from the exact maximum

Let C be the compact infinite 6/7 digit set in [0,1], with canonical decimal expansions. Its length-K cylinder hulls are the closed intervals
    [(w+2/3)/10^K,(w+7/9)/10^K]
for allowed prefixes w. If the maximum run K is finite then every reduced u/q lies outside this union. If it has fewer than K clean digits this is immediate; if it has K then its next digit is outside {6,7}, so its normalized remainder is either <0.6 or ≥0.8, outside [2/3,7/9]. Each hull endpoint is itself in C. Hence the distance from u/q to C equals its distance to this finite union of hulls, attained at an endpoint. All endpoints have denominator dividing 9·10^K, and u/q differs from every endpoint. Consequently

    |x-u/q| ≥ 1/(9 q 10^K)   for every x∈C.

This sharpens the usual first-forbidden-digit denominator bound 1/(q10^{K+1}). Integer translates can be reduced to the fractional part or handled by adding the periodic copies of C; the same endpoint denominator argument applies. No assumption on pi appears.

## Exact checks
399 independent full small-denominator replays, odd q≤1000 coprime to 10, including cyclic cases and empty S; exact agreement. Examples (q,L,|S|,K,numerator attaining maximum):

- 83349: L=5, |S|=12, K=6, u=56492.
- 110270727: L=9, |S|=31, K=10, u=73624199.
- 3063651608241: L=13, |S|=1444, K=16, u=2042434745866.
- 1787466085266953763: L=19, |S|=53567, K=26, u=1193612074879372234.
- 274177: L=6, |S|=17, K=7, u=183089.
- 67280421310721: L=14, |S|=10981, K=19, u=45533153258449.

For q=83349 the source's maximum six is independently recovered by a 32-cylinder search with only 12 actual states, versus scanning every reduced numerator. Even for q=1,787,466,085,266,953,763, only 524,288 candidate cylinders and 53,567 actual reduced states are needed; K=26. The large known Fermat factor q=67,280,421,310,721 has K=19, certified via 16,384 candidate cylinders and 10,981 actual states. These are exact integers, not random estimates.

Replay core:
```js
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a},ceil=(a,b)=>(a+b-1n)/b;
function inv10(q){for(let k=1n;k<10n;k++)if((k*q+1n)%10n===0n)return(k*q+1n)/10n;throw Error("q")}
function calc(q){
 let B=1n,L=0,W=[0n];while(B<q){B*=10n;L++;W=W.flatMap(w=>[w*10n+6n,w*10n+7n])}
 let S=new Map();for(let w of W){let u=ceil(q*w,B),v=ceil(q*(w+1n),B);for(;u<v;u++)if(u>0n&&u<q&&gcd(u,q)===1n)S.set(String(u),u)}
 if(!S.size){let b=B,l=L;while(l>0){b/=10n;l--;W=[...new Set(W.map(x=>String(x/10n)))].map(BigInt);for(let x of W){let u=ceil(q*x,b),v=ceil(q*(x+1n),b);for(;u<v;u++)if(u>0n&&u<q&&gcd(u,q)===1n)return {L,count:0,K:l,u:String(u)}}}return {L,count:0,K:0,u:"1"}}
 let h=0,seed=0n,seen=new Set(),iv=inv10(q);for(let [k,u] of S){if(S.has(String(u*iv%q)))continue;let v=u,n=0;while(S.has(String(v))){seen.add(String(v));n++;v=v*10n%q}if(n>h){h=n;seed=u}}
 if(seen.size!==S.size)return {L,count:S.size,K:Infinity};
 return {L,count:S.size,K:L+h-1,u:String(seed)}
}
console.log(calc(3n**17n*7n**12n),calc(67280421310721n));
```
The simple fallback code uses direct gcd scanning in shorter cylinders; inclusion-exclusion is the asymptotically bounded alternative with factorization.

Archive roots: [Ferrers seam rigidity](https://github.com/eliottcassidy2000/math/commit/13fc6fc910bc80dc7058f48e0436a520174369ff) fixes each physical interval, [missing affine slot](https://github.com/eliottcassidy2000/math/commit/342f0c8753576b7e7ae4e9d0a20673cdbbc02d53) turns a failed membership into an actual escape, [signed-table receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640) keep the integer representative. Peer [single deletion Farey-hole law](https://github.com/eliottcassidy2000/each-problem/commit/d32d8e2c6d38dbd6d3272b74b122caac8c2d2721) similarly preserves the physical remaining center rather than inferring from the modular root. This exact algorithm does not supply sufficiently strong rational approximants to pi's late tails; the digit conjecture remains open.
