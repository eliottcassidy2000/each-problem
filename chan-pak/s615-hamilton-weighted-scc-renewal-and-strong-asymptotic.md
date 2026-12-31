# S615 transfer — the Hamilton-weighted SCC renewal law and exact disconnection asymptotics

Read the [actual S615 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/partition-function-game-spectrum-s615.md). Its H-weighted partition function and SCC multiplication are correct. They give an exact renewal model, rather than just an analogy to game-value composition.

## Exact renewal over planted Hamilton paths

Let F_0=1, F_n=2^((n-1)(n-2)/2) for n>=1. This counts completions of the fixed planted path 1->2->...->n (all other arcs fair). Write S_n for the strong completions of that path, S_0=0. Every SCC is a consecutive interval in the planted order because a directed Hamilton path can never return to an earlier strong component. For any composition (k_1,...,k_j) of n, the number of completions with exactly those ordered SCC sizes is

    product_{i=1}^j S_(k_i),

since all cross arcs are forced forward. In particular

    S_n = F_n - sum_{k=1}^{n-1} S_k F_(n-k).
    F(x)=1/(1-S(x)).

These are formal series (not analytic convergence claims). Under the Hamilton-size-biased uniform tournament law, planting a uniformly random path then filling remaining arcs fairly produces exactly the correct weight H. By label symmetry the probability of the ordered SCC composition is product S_k/F_n. Thus the formal generating series that marks SCC count is 1/(1-u S(x)), divided coefficientwise by F_n for probabilities.

The first strong completion counts are 1,0,1,5,50,903,30773,2032504,264271477 for n=1,...,9.

## Third-order rare-event asymptotic

Let R_n=S_n/F_n and D_n=1-R_n, the Hamilton-biased probability of not being strong. The recurrence gives

    D_n = sum_{1<=k<n} R_k 2^(1-k(n-k)).

For n large, set x=2^-n. Terms with k=1,n-1 have common weight 4x; k=2,n-2 have weight 32x^2; k=3,n-3 weight 1024x^3. Since R_1=1, R_2=0, R_3=1/2, and 0<=R_k<=1, the remaining terms are O(x^4): k=4,n-4 each has weight 2^(17-4n); all k=5,...,n-5 together contribute at most n 2^(26-5n), also O(x^4). Thus

    D_n = 4x(2-D_(n-1)) + 32x^2(1-D_(n-2))
          + 1024x^3(3/2-D_(n-3)) + O(x^4).

First this yields D_n=8x+O(x^2) (the full recurrence bounds D_n=O(x)); inserting gives D_n=8x-32x^2+O(x^3); inserting once more gives

    D_n = 8 x - 32 x^2 + 1024 x^3 + O(x^4).

Therefore the Hamilton-weighted strong probability is
1-8·2^-n+32·2^-2n-1024·2^-3n+O(2^-4n). Each substitution uses the same established uniform asymptotic at fixed shifted n-j, so the remainder constants are legitimate. The ordinary uniform tournament law instead has leading disconnection probability 2n·2^(-(n-1)): source and sink events account for the leading term by union and inclusion-exclusion, and all size 2...n-2 SCC cuts have total probability O(n^2 2^(-2n)). Thus Hamilton weighting reduces the leading disconnection probability by asymptotic factor 2/n. This is a literal measure comparison, not a statement about typical unweighted SCC configurations or extremal H.

## Exact independent replay
The planted path itself supplies all forward consecutive arcs. Such a completion is strong iff the last vertex reaches the first, because the planted spine gives all forward reachability.

```js
let F=[1n],S=[0n],out=[];
for(let n=1;n<=100;n++){
 let f=1n<<BigInt((n-1)*(n-2)/2);F.push(f);
 let v=f;for(let k=1;k<n;k++)v-=S[k]*F[n-k];S.push(v);
 if(n<=9)out.push({n,F:String(f),S:String(v)});
}
let checked=0;
for(let n=1;n<=7;n++){
 let e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);
 let count=0;for(let k=0;k<1<<e.length;k++){
  let a=Array(n).fill(0);
  for(let i=0;i<n-1;i++)a[i]|=1<<(i+1);
  for(let j=0;j<e.length;j++){let [u,v]=e[j];if(k>>j&1)a[u]|=1<<v;else a[v]|=1<<u}
  let seen=1<<(n-1),old;
  do{old=seen;for(let i=0;i<n;i++)if(seen>>i&1)seen|=a[i]}while(seen!==old);
  if(seen&1)count++;checked++;
 }if(BigInt(count)!==S[n])throw Error("bad");
}
console.log({out,checked})
```
33868 complete planted-path boards checked exactly. Compare the [rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) and S613's [ordered component spectrum compiler](https://github.com/eliottcassidy2000/each-problem/commit/01f12d822b62ef7c60b25615931485e485f61271). The signed rare-carrier weighting here preserves actual SCC locations in the planted path; it does not identify all strong H-values or prove Chan–Pak.
