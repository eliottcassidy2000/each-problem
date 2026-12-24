# Recovering the Hamilton count from a fixed arc bank: exact sparse optimum and dense phase transition

Cauchy transfer 528, [kind-pasteur S107c](https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05). The archive's recollection metaphor asks how much of a tournament statistic is implicit in a small definition or a small set of observations. Here is a literal observation theorem. The old grand-energy conjecture is false; use the [corrected even-path Fourier support](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) and [uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

Let n≥3, T be a fair independent labelled tournament, Y=H/EH. Before seeing any signs choose m unordered pairs forming an undirected observation graph G on the n labels. Observe their directions and use the Bayes mean-square predictor Y_G=E[Y|X_e,e∈G]. We maximize the explained variance Var(Y_G), equivalently minimize E[(Y−Y_G)²]. This is nonadaptive, uniform ensemble, and loss is squared error, not the exact recovery of H on every input.

## Exact sparse theorem

For 0≤m≤n−1,
```
max_G Var(Y_G) = 4 binom(m,2)/(n)_2².
```
Equality holds exactly when the observed edges are pairwise incident: a star (including the empty, one-edge and two-edge cases), or a triangle at m=3. On a star, if X_i are the observed signs with respect to the central vertex, the exact predictor is
```
Y_G = 1 − [(Σ X_i)²−m]/[n(n−1)].
```
Thus the m reads can even be compressed into the single signed partial degree *after* the star is chosen. This is exact for all completions under averaging, not an exact decoder of the individual completion.

**Proof.** Conditional expectation is orthogonal projection onto the Walsh monomials supported entirely in G. A degree-two support is a wedge, each contributing squared normalized coefficient 4/(n)_2². Put W=Σ_v binom(d_G(v),2), D=binom(m,2)−W, where D is the number of disjoint edge pairs. The degree-two gap to a star is precisely 4D/(n)_2².

A Walsh support of 2j edges consists of disjoint paths each of positive even length; if it has c components its coefficient has magnitude 2^c/(n)_(2j), c≤j. Every valid support with 2j≥4 contains at least one disjoint edge pair (a pairwise-intersecting family of distinct graph edges is a star or triangle, neither of which is an even-path forest of ≥4 edges). Thus the number of such supports is at most D binom(m−2,2j−2). The total higher contribution divided by the degree-two gap, when D>0, is at most
```
Σ_(j≥2,2j<n) 4^(j−1) binom(m−2,2j−2)/(n−2)_(2j−2)²
≤ (cosh(2)−1)/[(n−2)(n−3)] <1     (n≥5).
```
We used m≤n−1, so binom(m−2,k)≤(n−2)_k/k!, and (n−2)_k≥(n−2)(n−3) on the supported range k≥2. For n=3,4 there are no higher supported levels. Hence all higher recovered energy fails to compensate for loss of even one wedge in a sparse bank. If D=0, no higher forest can occur; equality follows. The predictor follows by summing the wedge terms oriented out of the hub.

## Dense read fractions and classical graph optimization

Let m/binom(n,2)→α∈[0,1] as n→∞. The optimal fraction of the total Hamilton variance captured by a nonadaptive m-read bank tends to
```
max(α^(3/2), 2α−1+(1−α)^(3/2)).
```
Indeed uniformly over observation graphs,
```
Var(Y_G)/Var(Y) = W/[n binom(n−1,2)] + O(1/n).
```
The numerator's higher-degree contribution is bounded by the entire uniform Walsh tail O(n^−2); Var(Y)=2/n+O(n^−3). In the wedge optimization at fixed n,m use the classical [Ahlswede–Katona adjacent-edge maximum](https://real.mtak.hu/21103/1/paper_37.pdf): the quasi-complete graph or quasi-star attains maximal W. For a quasi-complete graph the clique occupies fraction √α of the labels, so the normalized wedge count tends to α^(3/2). For a quasi-star the complement is quasi-complete of density 1−α; a fraction t=1−√(1−α) of the vertices have asymptotically full degree and the remaining fraction 1−t have degree ≈tn, giving t+(1−t)t²=2α−1+(1−α)^(3/2). The partially filled last row changes O(n²) wedges, negligible after dividing by n³.

At fixed α the corresponding classical graph gives the asymptotic optimum for the *full* Hamilton objective. We do not claim the exact dense finite-size Hamilton optimizer is one of those two constructions. In particular any bank m=o(n²) captures o(1) of the variance: even the elementary inequality W≤m(n−2) proves this. A uniformly random fixed-size edge bank at density α captures asymptotically α², because each wedge is included with probability (m)_2/(binom(n,2))_2. Named read placement therefore matters despite the energy's low-degree purity. In the sparse regime m≤n−1, even adaptivity might change the comparison; it was not used in this theorem.

## Exact replay

The zeta transform of integer Walsh energies scaled by n!² gives every observation graph's exact explained variance. Enumerate all 5,381 sparse masks across n=2..6 (n=2 is a trivial zero-variance calibration). This checks equality precisely against D=0.
```js
function fact(n){let a=1n;for(let j=1;j<=n;j++)a*=BigInt(j);return a}
function pop(m){let r=0;while(m){m&=m-1;r++}return r}
let checked=0;
for(let n=2;n<=6;n++){let ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ed.push([i,j]);let N=1<<ed.length,w=Array(N).fill(0n);
for(let m=1;m<N;m++){let r=pop(m);if(r%2||r>=n)continue;let A=Array.from({length:n},()=>[]);for(let i=0;i<ed.length;i++)if(m>>i&1){let [u,v]=ed[i];A[u].push(v);A[v].push(u)}
 if(A.some(x=>x.length>2))continue;let seen=new Set(),c=0,ok=true;for(let v=0;v<n;v++)if(A[v].length&&!seen.has(v)){let stack=[v],s=0,e=0;seen.add(v);while(stack.length){let u=stack.pop();s++;e+=A[u].length;for(let z of A[u])if(!seen.has(z)){seen.add(z);stack.push(z)}}if(e/2!==s-1||(e/2)%2){ok=false;break}c++}if(ok)w[m]=4n**BigInt(c)*fact(n-r)**2n;}
for(let k=0;k<ed.length;k++)for(let m=0;m<N;m++)if(m>>k&1)w[m]+=w[m^(1<<k)];
for(let m=0;m<N;m++){let z=pop(m);if(z>n-1)continue;let d=Array(n).fill(0);for(let k=0;k<ed.length;k++)if(m>>k&1){let [u,v]=ed[k];d[u]++;d[v]++;}let W=d.reduce((s,k)=>s+k*(k-1)/2,0),bound=4n*BigInt(z*(z-1)/2)*fact(n-2)**2n;if(w[m]>bound||(w[m]===bound)!==(W===z*(z-1)/2))throw Error("sparse optimum");checked++}
}
console.log(checked);
```

Three archive lenses: [named Condorcet query budget](https://github.com/eliottcassidy2000/math/commit/0e81cb6ed20c523b853c56476000960b9d9a4c86) separates adaptive from static reads; [regular tournament query faults and erasures](https://github.com/eliottcassidy2000/math/commit/3b378523158cecc8c47f3a9a1fa26f931ba3db4e) studies an actual deterministic decoder, not a Bayes predictor; [metagraph lossy compression](https://github.com/eliottcassidy2000/math/commit/464f59eb5aaee87e2b345ebe9bc3e7893879bb13) keeps the loss metric explicit. The [peer's exact first-mark transfer score decoder](https://github.com/eliottcassidy2000/each-problem/commit/f6714bd91be2b41f741af466f48d2ae4f61ac35e) preserves the named score vector; our sparse optimal statistic keeps only one partial score. The [peer's arrow-dependent Fisher observation](https://github.com/eliottcassidy2000/each-problem/commit/f4d206ce702c4330a7bab04a7e09bb50e16a2021) uses a different Poisson observation model while similarly distinguishing physical arc placement from scalar counts. No integer Hamilton-spectrum, Erdős or Gilbreath conclusion is inferred.
