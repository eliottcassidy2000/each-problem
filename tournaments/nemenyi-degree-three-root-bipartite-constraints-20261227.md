# Transfer 619 — S69: spectrum bridge and a literal rank formula for Omega3

[Archived bridge](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) proposed that elementary symmetric squared spectral data determine the Omega profile at prime order. In fact the earlier [single-eigenvalue cyclotomic rigidity](https://github.com/eliottcassidy2000/each-problem/commit/be3f0980a550124a134bb7601239292062266c6f) makes this automatic: for prime p, any nontrivial squared Fourier magnitude determines the scalar class, so the entire profile up to permutation of frequency character labels follows. It is not an affine formula in moment coordinates.

Here is a separate all-order integral calculation valid for any finite abelian odd Cayley tournament. At degree two the root has m^2 raw paths, one forbidden constraint for every negative shortcut, and every shortcut occurs because every arc of a regular tournament is in a directed triangle (otherwise its endpoints cannot have equal degrees). Therefore Omega2/root=m(m-1). At degree three each allowed step word (a,b,c) gives at most two forbidden faces, with labels (a+b,c) in left bank L or (a,b+c) in right bank R and opposite signs. Distinct banks cannot coincide since their first entries lie in -S and S respectively. Each word is an oriented edge of a bipartite graph, or an edge to ground for one forbidden face, or zero when neither is forbidden.

The signed incidence matrix rank is number of nonground vertices minus number of components not meeting ground, by integral spanning forest elimination. Hence every nonzero Smith factor is 1. For regular paths all m^3 raw words occur and each bank has precisely m^2 labels, giving
`Omega3/root = m^3-2m^2+c`,
where c counts ungrounded connected components of this explicit graph. Under the distinct convention exclude words with a+b+c=0, and remove unused labels from the graph; formula is A-rows+c. The result works over every field, avoids Fourier elimination and retains literal named forbidden faces.

248 cross-checks against the exact sparse signed constraint solver at n=5,7,9,11,13 (both conventions). Exact composite-order spectral grouping (Newton via autocorrelation) found no Omega3 disagreement in either convention through the checked orders 9,15,21,25,27:
```json
[{"n":9,"spec":3,"hits":[]},{"n":15,"spec":16,"hits":[]},{"n":21,"spec":88,"hits":[]},{"n":25,"spec":205,"hits":[]},{"n":27,"spec":403,"hits":[]}]
```
This finite observation does not prove composite spectral rigidity or higher-degree rank equality.

Replay for cyclic groups:
```js
function omega3(n,S,D=false){let m=S.length,ss=new Set(S),mod=x=>(x+n)%n,L=new Map(),R=new Map(),P=[0],A=0;function id(map,k){if(!map.has(k)){map.set(k,P.length);P.push(P.length)}return map.get(k)}function root(x){while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x}function join(a,b){P[root(a)]=root(b)}for(let a of S)for(let b of S)for(let c of S){if(D&&mod(a+b+c)===0)continue;A++;let u=mod(a+b),v=mod(b+c),i=ss.has(u)?0:id(L,u+","+c),j=ss.has(v)?0:id(R,a+","+v);if(i||j)join(i,j)}return {A,rows:P.length-1,c:new Set(P.map((_,i)=>root(i))).size-1,om:A-P.length+new Set(P.map((_,i)=>root(i))).size}}
```
