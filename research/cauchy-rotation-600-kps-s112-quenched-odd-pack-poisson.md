# Quenched Poisson small-cycle law for the actual random tournament packing

Chronological transfer 600, [kind-pasteur S112](https://github.com/eliottcassidy2000/math/commit/bce4958729042035671bf23dfce0477f3591f2a3). The Cayley ratio Q(x)=(1+x)/(1−x) and the vanishing second-moment error are two literal inputs. The [peer's colored odd-permutation law](https://github.com/eliottcassidy2000/each-problem/commit/d1c14890888f972bce737f3dd75af68666f17a22) proves an exact tilted joint ensemble and asks whether the small-cycle law concentrates on individual tournaments. Answer: yes, for every fixed finite bank, with quantitative concentration of each fixed factorial moment.

## Theorem

Let T be uniform on labeled n-site tournaments. Given T, sample a vertex-disjoint pack of directed odd cycles of lengths ≥3 with probability proportional to 2^(number of packed cycles); the normalizer is H(T) by the [squarefree determinant identity](https://github.com/eliottcassidy2000/each-problem/commit/031fcad99ece285b2c25c90ac8693af791b2de55). Let N_1 be the number of unused vertices (singletons) and N_l the number of packed l-cycles for odd l≥3. For every fixed finite bank B of odd lengths, as n→∞ the **conditional distribution given T** converges in total variation, in probability and also in mean over uniform T, to independent Poisson(2/l), l∈B.

For fixed nonnegative factorial orders r_l, put d=Σ l r_l and λ_r=∏ (2/l)^r_l. Then
```
E_P[Π_l (N_l)_(r_l) | T] = λ_r + O_p(n^(-1/2)).
```
Here O_p is a probabilistic bound, not uniform over deterministic boards. In particular there is no conditional assertion for every tournament.

## The literal marked numerator

Think of an ordered tuple M of disjoint prescribed directed cycles and prescribed singletons, with r_l marks of each odd length l. Its full physical support is U, |U|=d. Let c=Σ_{l≥3} r_l, d_*=d−r_1. Distinguished singletons are forced unused; they do not add a weight factor. Let I_M(T) be the indicator that all prescribed directed cycles occur. Exact conditional factorial moment is
```
F_r(T) = 2^c Σ_M I_M(T) H(T\U) / H(T).
```
This includes overlapping possible supports only by using disjoint tuples in the sum, and counts repeated-length selections with their ordered multiplicity. The reason is simply remove the marked cycles and unused sites from a weighted pack; every remaining pack on the complement is legal and has its original weight.

Set h_n=E H(T)=n!/2^(n−1) for n≥1, h_0=1; S(T)=Σ_M I_M(T). The number of possible marked tuples is M_0=(n)_d /∏_{l odd} l^r_l, and p=P(I_M=1)=2^(−d_*). Thus E S=M_0 p. For n>d the mean of the normalized numerator
```
Z(T)=2^c Σ_M I_M(T) H(T\U)/h_n
```
is exactly λ_r, since the marked cycle arcs and all complement arcs are independent, and h_(n−d)/h_n=2^d/(n)_d. At n=d there is the familiar factor 1/2 in the colored-permutation formula. The source Cayley series Q=1+2x+2x²+... is the corresponding normalization for all nonempty sizes; the proof does not assume a limit from the numerical Delannoy analogy.

## Concentration and total variation

The [uniform tournament second-moment bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), also recovered in [599](https://github.com/eliottcassidy2000/each-problem/commit/4eea8313c6147eaee6ae3443229066597e74c918), implies E|H/h_n−1|=O(n^−1/2) and H/h_n=1+O_p(n^−1/2). Apply the same bound to the literal complement:
```
E |Z(T)−2^c h_(n−d) S(T)/h_n|
 ≤ (2^c/h_n) Σ_M E[I_M |H(T\U)−h_(n−d)|]
 = λ_r O((n−d)^−1/2).
```
Independence inside each marked/complement pair is essential; no independence between different complements is assumed.

For the remaining simple count, two tuples whose supports intersect in at most one site use disjoint sets of undirected edges and have independent indicators. For uniform independently drawn possible marked tuples, the support of each is a uniform d-subset. The fraction sharing at least two sites is ≤binom(d,2)d(d−1)/(n(n−1)). On those pairs E I_M I_M'≤2^d_* p²: contradictory orientations give zero, while each shared directed edge saves at most one independent fair bit. Therefore
```
Var(S)/(E S)² ≤ 2^d_* binom(d,2)d(d−1)/(n(n−1)).
```
For fixed d this is O(n^−2). The Cauchy–Schwarz estimate yields E|Z−λ_r|=O_r(n^−1/2). Dividing by H/h_n, which tends to 1 with the same probabilistic rate, proves the factorial-moment assertion. This argument gives a quantitative bound for the *unnormalized* numerator in L¹; it does not claim the normalized high factorial moments have the identical mean error on very atypical T.

Finally take any subsequence of n. By countably many moment convergences in probability and diagonal extraction, a further subsequence has almost-sure convergence of all fixed mixed factorial moments. Along each such realized subsequence, first moments give tightness. Higher moments give uniform integrability of each lower polynomial moment. Every distributional limit consequently has the product-Poisson factorial moments, hence is the product-Poisson law (the Poisson joint moment generating function is finite near zero and determines its distribution). On the countable vector state space weak convergence to a probability measure implies total variation convergence: first restrict to a finite high-mass box and then control the tails. The subsequence criterion gives convergence in probability of that TV distance. It is bounded by 1, so its expectation tends to zero as well.

This is the difference between the annealed colored-permutation law and a typical conditional law. It does not require a new sampler, a concentration assumption about the random environment, or an all-graph structural result. Growing B, exact convergence rates for its TV distance, and quenched Poisson–Dirichlet sizes remain separate problems.

## Exact finite check of the marked-numerator identity

All 5,405 feasible (labeled tournament, factorial-order profile) cases through n=5 for mark types (1), (3), (5), (1,1), (1,3) agree between direct weighted-pack enumeration and the marked complement formula. Reproduce by endpoint subset DP for all H(S), listing actual directed odd cycles by DFS from their least site, then enumerating all disjoint cycle packs. Compare direct weighted factorial moments with the marked numerator from ordered disjoint cycles/singletons. The claim here is an exact combinatorial certificate of the identity; the asymptotic estimate follows from the above independence and variance argument, not from extrapolating these tiny sizes.

```js
let tests=0;for(let n=1;n<=5;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);for(let s=0;s<2**edges.length;s++){let A=Array(n).fill(0);edges.forEach(([i,j],k)=>{if(s>>k&1)A[i]|=1<<j;else A[j]|=1<<i});let H=Array(1<<n).fill(0);H[0]=1;let D=Array.from({length:1<<n},()=>new Int32Array(n));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(S>>i&1){let d=D[S][i];H[S]+=d;for(let j=0;j<n;j++)if(!(S>>j&1)&&A[i]>>j&1)D[S|1<<j][j]+=d}let cycles=[];for(let i=0;i<n;i++){function dfs(v,S,l){if(l>=3&&l%2===1&&A[v]>>i&1)cycles.push({S,l});for(let j=i+1;j<n;j++)if(!(S>>j&1)&&A[v]>>j&1)dfs(j,S|1<<j,l+1)}dfs(i,1<<i,1)}let P=[];function go(k,S,C){P.push({S,C,w:2**C.length});for(let i=k;i<cycles.length;i++)if(!(S&cycles[i].S))go(i+1,S|cycles[i].S,[...C,cycles[i].l])}go(0,0,[]);if(P.reduce((a,x)=>a+x.w,0)!==H.at(-1))throw Error("H");let full=(1<<n)-1;for(let types of [[1],[3],[5],[1,1],[1,3]]){let d=types.reduce((a,b)=>a+b,0);if(d>n)continue;let v=0;function choose(k,U,w){if(k===types.length){v+=w*H[full^U];return}let l=types[k];if(l===1){for(let i=0;i<n;i++)if(!(U>>i&1))choose(k+1,U|1<<i,w)}else for(let C of cycles)if(C.l===l&&!(U&C.S))choose(k+1,U|C.S,w*2)}choose(0,0,1);let z=P.reduce((sum,p)=>{let a=0;for(let s=full^p.S;s;s&=s-1)a++;let c={1:a,3:p.C.filter(l=>l===3).length,5:p.C.filter(l=>l===5).length},w=p.w;for(let l of types)w*=c[l]--;return sum+w},0);if(v!==z)throw Error([n,s,types,v,z]);tests++}}}console.log(tests)
```

## Three archive lenses
- [S112 formal operator state](https://github.com/eliottcassidy2000/math/commit/b2af3e6d533307789fa4f581235890000145a850): its H-tilted state is an actual probability change. The present argument removes that averaging from the conditional small-cycle observer.
- [Quenched Smith height and renewal ages](https://github.com/eliottcassidy2000/math/commit/1c14f21ec676556c7e58a796a31f3e077d898170): a typical profile and an averaged profile need not agree. Our explicit complement-independence and overlapping-support bound is the mechanism that proves agreement in this different model.
- [Frozen Pell factorial-moment deficit](https://github.com/eliottcassidy2000/math/commit/92737bbbf945e4513fde5ffd926660a366249f98): ordered supports and overlap exclusions identify which factorial moments survive, rather than treating Poisson fitting as proof.

No unrestricted Chan–Pak, Gilbreath, Collatz or Pollock theorem; no external submission, as requested.
