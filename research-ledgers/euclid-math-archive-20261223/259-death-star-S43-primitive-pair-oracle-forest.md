# Transfer 259 — An executable primitive pair oracle and a priori census forest

Source: [death-star July17 S43 (THM-951, cap/census pipeline)](https://github.com/eliottcassidy2000/math/commit/1c74c870f55fccdbe5ff1d929e653434dc49b24b). The archived pipeline has a named open input: a priori liveCount floors. Pass258 also needs primitive pair moments before clipping. This note supplies both without enumerating grid multipliers individually. It is not the universal live-count floor.

## Exact pair oracle
For q>=2, U=floor((q-1)/14), let F(q;a,b) count 1<=p<q with distances of both ap,bp from qZ <=U. Reduce a,b modulo q, reflect each to [0,q/2], swap so a<=b. If a>0 the first bad set is the disjoint union of intervals
 [L_k,R_k] = [max(1,ceil((kq-U)/a)), min(q-1,floor((kq+U)/a))], k=0,...,a.
If a=0 use [1,q-1]. For any nonempty such interval with N=R-L+1, the second bad count is
 N + FS(N,q,b,bL+U) - FS(N,q,b,bL+q-U-1),
where FS(N,m,a,c)=sum_{i=0}^{N-1} floor((ai+c)/m).
This follows directly by writing bp=qz+r. The bracketed difference plus one is 1 iff r<=U or r>=q-U and 0 otherwise. The intervals have no double counting since 2U<q. Sum over k. The exact Euclidean floor sum takes logarithmically many steps by extracting integral quotients and swapping the slope with its modulus (code below).

For the primitive stratum d,
 P(d;a,b)=sum_{e|d} mu(e) F(d/e;a,b), F(1;...)=0.
Proof: the Möbius sum restricts p to gcd(p,d)=1, and p=e v maps its rational phase and both band tests exactly to denominator d/e. Thus the oracle costs O(sum_{e|d,mu(e)!=0}(1+min(reflected a mod d/e,reflected b mod d/e))*log(d/e)) arithmetic steps after factorization. This does not claim sublinear time when both reflected speeds are large; low residue and common divisor strata are the useful regime.

## Local forest lower bound and assembly
Let b_i(d) be primitive bad marginals and P_ij(d) be the oracle. On a forest T of named runners, for each primitive grid point, its covered set S induces a forest with at most |S|-1 edges whenever S is nonempty. Thus
 1[c=0] >= 1-c+sum_{ij in T} 1[i,j both bad].
After summing, L(d)>=max(0,phi(d)-sum b_i(d)+max_T sum P_ij(d)).
Because weights are nonnegative, the maximizer can be a spanning tree (Kruskal/Prim). Choose it **independently for each d** and sum nonnegative local floors over d|q,d>1. This is never weaker than the single global Hunter bound: a single tree's value is the sum of its local affine scores, and independently optimizing and clipping is larger.

The same P_ij supply the residual pair-moment bound of pass258: after omitting l named runners, N_j(d)<= floor(sum of remaining pair counts / binom(j-l,2)) for j>=l+2. All these checks consume exact primitive intersections rather than a p-grid census. One may compare the forest live floor directly to the clipped penalty bound, or simply use its positivity to certify a live point.

## Strict example
q=259=7*37, v=(131,58,69,436,23,702,377,376,299,194,717,28,255), distinct, gcd one. The global optimized Hunter bound, clipped at zero, is zero. The local raw forest bounds for d=7,37,259 are 0,6,-92; local optimum certifies six live points without finding a multiplier. At d=37 all 13 marginals are 4. A tree on zero-indexed named speeds has edges (0,8),(8,7),(0,1),(1,2),(1,3),(3,12),(0,4),(4,10),(4,6),(4,9),(9,11),(0,5) with weights (2,2,0,2,2,2,0,4,2,2,4,0), total 22, yielding 36-52+22=6. Direct replay verifies exactly six primitive live points there (3,10,17,20,27,34), and 34 live points on the full q-grid. The six-point certificate is sharp locally and nontrivial globally.

## Replay
All 247,064 triples (q,a,b), 2<=q<=90, 0<=a,b<q, were checked against exact direct counts, both ordinary and primitive. Arithmetic is exact within JS safe integers on this test bank; use integer arithmetic for large q.
```js
function fs(n,m,a,b){let s=0;while(true){
  if(a>=m){s+=Math.floor(a/m)*n*(n-1)/2;a%=m;}
  if(b>=m){s+=Math.floor(b/m)*n;b%=m;}
  let y=a*n+b;if(y<m)return s;
  n=Math.floor(y/m);b=y%m;[m,a]=[a,m];
}}
function count(q,a,b){if(q<=1)return 0;
  a=((a%q)+q)%q;b=((b%q)+q)%q;
  a=Math.min(a,q-a);b=Math.min(b,q-b);if(a>b)[a,b]=[b,a];
  let U=Math.floor((q-1)/14),ans=0;
  for(let k=0;k<=a;k++){
    let L=a?Math.max(1,Math.ceil((k*q-U)/a)):1;
    let R=a?Math.min(q-1,Math.floor((k*q+U)/a)):q-1;
    if(L>R)continue;let n=R-L+1;
    ans+=n+fs(n,q,b,b*L+U)-fs(n,q,b,b*L+q-U-1);
  }return ans;
}
function mu(n){let m=1;for(let p=2;p*p<=n;p++)if(n%p===0){
  n/=p;m=-m;if(n%p===0)return 0;
}if(n>1)m=-m;return m;}
function prim(q,a,b){let ans=0;for(let e=1;e<=q;e++)if(q%e===0)ans+=mu(e)*count(q/e,a,b);return ans;}
```
The verification loop above can be reproduced by comparing count and prim to direct tests using integer residue distances and Euclid gcd. For efficient large-q execution, enumerate divisors from the supplied factorization, not the simple trial loop.

Three archive lenses: [weighted floor-sum walls](https://github.com/eliottcassidy2000/math/commit/4bd0396b9b3c9eb07bbc711f48dbb6f6ca3f75c3), [gauge-free spanning-tree marking](https://github.com/eliottcassidy2000/math/commit/5ad93a5c0cc3b777b2c3285c6b858830c8760077), [primitive phase count via Möbius inversion](https://github.com/eliottcassidy2000/math/commit/b20501f4bff1be2bf0e612c0dfaf415bce7e0d7f). Peer [named difference orbit histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) distinguishes a fixed physical subgroup from the generator family; here the denominator decomposition similarly keeps the literal subgroup before a global bound.

The archived cap pipeline remains valid. The new a priori floor gives a restricted positive example and an executable general test, not a guarantee for every residual LRC14 family.
