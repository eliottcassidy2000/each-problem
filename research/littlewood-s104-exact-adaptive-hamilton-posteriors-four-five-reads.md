# S104 — the first exact adaptive degree-four correction to Hamilton prediction

[Source S104](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541) correctly computes the normalized variance 1/3 for n=3,4 but conjectures incorrectly that it stays at 1/3. The [earlier controlled all-level proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) establishes variance 2/n+O(n^-3). This transfer asks a different sharp question: how much of that exact variance can a small adaptive arc-query bank capture?

[Prior fixed arc banks](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/research/random_tournament_hamilton_path_optimal_fixed_arc_reads_20261213.md) are wedge-dominated, and [Euler's adaptive wedge DP](https://github.com/eliottcassidy2000/math/blob/61e9c355e470132c21f19b8d0722fd90bedbf1d7/research/random_tournament_wedge_adaptive_query_budget_20261213.md) optimizes the leading score term. We compute the actual Hamilton posterior past three reads, including the genuine degree-four term.

## Exact theorem

Let Z=H/(n!/2^(n-1))-1 for a uniform labeled tournament. Let V_q(n) be the maximum variance of E[Z | transcript] over adaptive q distinct edge reads (randomized policies do not improve the optimum). Write a=2/[n(n-1)], d=(n-2)(n-3), b=a/d. Then:

- n>=5: V_4(n)=10 a^2. At n=4 it is 9a^2.
- n>=6: V_5(n)=a^2(127/8+19/(4d)+27/(8d^2)).
- At n=5: V_5(5)=b^2 (444d^2+152d+108)/32 with d=6.
- At n=4: V_5(4)=10a^2.
- The known three-read value for n>=4 is 5a^2; the n=3 exception is 3a^2.

In particular four reads can optimize full H with no degree-four gain; five reads recover a strictly positive degree-four correction, invisible in the wedge-only optimum. The correction is exact for every n>=6, not just at large n.

Here the dense fixed-mask asymptotic is already covered by the previous work: the Ahlswede–Katona theorem [original paper](https://real.mtak.hu/21103/1/paper_37.pdf) maximizes wedge capture by quasi-star or quasi-complete banks. The uniform fixed-mask result does not settle adaptivity. The earlier [adaptive spine lower bound](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/hardy_adaptive_spine_bit_query_lower_bound_20261211.md) also concerns a different asymptotic regime.

## Exact posterior and recursion

For a transcript of at most five reads the conditional expectation is b(dW+J), where W=(2q-sum_i D_i^2)/2 and D_i is the signed outgoing-minus-incoming score in the revealed graph. J sums over the four-edge revealed subsets forming forests of even nontrivial paths. Each gets coefficient 2^(c-1) times the product of arc signs as read along the paths, with c the number of components. Reversal of even paths does not change their sign. Other subsets contribute zero. This follows directly from the Walsh block formula: an even-path forest with l edges and c components has signed normalized coefficient 2^c/(n)_l. Adaptive conditioning does not invalidate the formula, since every deterministic transcript is one cylinder of orientations; its choice sequence is determined by the bits revealed. At most five queried edges means there is no possible Walsh contribution above degree four.

With exactly q reads, every terminal branch has probability 2^-q. At a leaf the square of the scaled conditional mean (dW+J)^2 is a quadratic polynomial. At an internal state, sum the two child polynomials for each available unread pair; maximize at the actual d. Thus the optimal numerator is the sum of leaf squares along the optimal decision tree, not a sum of per-edge greedy gains.

Unseen vertices are interchangeable, so only one named/fresh action per named vertex and one fresh/fresh action are needed. At q<=5 and n>=10 the decision tree is identical for all n. To certify a candidate maximizer for every d>=d0, subtract each alternative polynomial from it. If its quadratic coefficient, derivative at d0 and value at d0 are all nonnegative, it dominates throughout the ray. Doing this at EVERY internal node certifies the whole recursion. At q4 the universal n>=8 tree (d0=30) has 3,127 calls, all those checks pass. At q5 the universal n>=10 tree (d0=56) has 84,055 calls, all checks pass. The finitely many smaller n use their actual vertex limit; the n=5 five-read tree is not extrapolated, since two branches do fail the ray check there. Thus the finite checks and symbolic ray certificate together prove an all-order result. 

These are the integer numerator coefficient triples (quadratic, linear, constant), before division by 2^q and multiplication by b²:

| n | q=4 | q=5 |
|---|---|---|
| 4 | (144,0,0) | (320,0,0) |
| 5 | (160,0,0) | (444,152,108) |
| 6,7,8,9 and every larger n | (160,0,0) | (508,152,108) |

For an independent check of the leaf calculation, at n=6 evaluate the posterior directly as (1/n!) sum over permutations of the product of (1+observed signed arc) along adjacent pairs, with unknown signs replaced by zero. 500 deterministic pseudorandom transcript trials (some may repeat) agree with the formula above exactly.

## Self-contained replay (JavaScript)

```js
function solve(n,q){const D=(n-2)*(n-3), E=[], S=Array(n).fill(0);let states=0,failed=0,failures=[];const add=(a,b)=>a.map((x,i)=>x+b[i]),evalp=p=>p[0]*D*D+p[1]*D+p[2];
function leaf(){let w=0;for(let x of S)w-=x*x;w=(w+2*E.length)/2;let h=0;for(let mask=1;mask<1<<E.length;mask++){if(mask.toString(2).replaceAll("0","").length!==4)continue;let adj=Array.from({length:n},()=>[]);for(let i=0;i<E.length;i++)if(mask>>i&1){let [u,v]=E[i];adj[u].push([v,1]);adj[v].push([u,-1])}if(adj.some(a=>a.length>2))continue;let seen=new Set(),sgn=1,c=0,tot=0,ok=true;for(let i=0;i<n;i++)if(adj[i].length===1&&!seen.has(i)){let x=i,prev=-1,l=0;c++;while(true){seen.add(x);let a=adj[x].find(([j])=>j!==prev);if(!a)break;sgn*=a[1];l++;prev=x;x=a[0]}if(l%2)ok=false;tot+=l}if(ok&&tot===4)h+=sgn*(1<<(c-1))}
return [w*w,2*w*h,h*h]}
function F(k,v){states++;if(!k)return leaf();let best=null,opts=[];for(let i=0;i<=v&&i<n;i++)for(let j=i+1;j<=v+1&&j<n;j++){if(j===v+1&&i!==v)continue;if(E.some(([a,b])=>(a===i&&b===j)||(a===j&&b===i)))continue;E.push([i,j]);S[i]++;S[j]--;let a=F(k-1,Math.max(v,j+1));E.pop();E.push([j,i]);S[i]-=2;S[j]+=2;let b=F(k-1,Math.max(v,j+1));S[i]++;S[j]--;E.pop();let p=add(a,b);opts.push(p);if(!best||evalp(p)>evalp(best))best=p}
for(let p of opts){let d=best.map((x,i)=>x-p[i]); if(d[0]<0||2*D*d[0]+d[1]<0||evalp(d)<0){failed++;if(failures.length<10)failures.push({d,k,v})}}return best}
let p=F(q,0);return {n,q,p,states,failed,failures}}
for(let n of [4,5,6,7,8,9,10]){
  for(let q of [4,5]) {
    let r=solve(n,q); console.log(r);
    let want=q===4?(n===4?[144,0,0]:[160,0,0]):n===4?[320,0,0]:n===5?[444,152,108]:[508,152,108];
    if(String(r.p)!==String(want))throw Error("wrong numerator");
    if(n>=2*q&&r.failed)throw Error("ray certificate failed");
  }
}
```

The degree-four part becomes detectable at q5 even though it is a lower-order correction to the queried wedge variance. This does not identify the optimal policy for q growing with n, or prove an unrestricted inference lower bound.

## Archive joins

- [three-read proof](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/research/random_tournament_hamilton_paths_three_adaptive_arc_reads_20261213.md) for that base.
- [Sharp growing-budget wedge asymptotic](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/research/adaptive_wedge_query_sharp_asymptotic_20261213/README.md) separates adaptive lower-order gain from leading behavior.
- [Spanning switch second moments](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/spanning_switch_second_moment_geometry_20261205/README.md) illustrates why omitted marked overlap can hide an exact effect even when all leading reads agree.
- The [peer's marked seven-path residual](https://github.com/eliottcassidy2000/math/commit/c19c801b1e17d666cdd598db46659fb55af3199b) similarly uses a fine repeated-vertex pattern rather than the leading aggregate. Here the first surviving correction is an actual adaptive degree-four path forest.

Next: determine the first budget where optimizing the full H posterior requires sacrificing leading wedge gain at arbitrarily large n, or prove a stabilization theorem for each fixed budget.
