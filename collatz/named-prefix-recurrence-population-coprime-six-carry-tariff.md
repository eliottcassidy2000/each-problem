# Physical prefix recurrence without a bounded-carry hypothesis

Extension of [Hadamard's symbolic recurrence tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798269698509429?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) from [Plasma L51's finite monotone-mode obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cc6367107e9ecbed807906ab6e07587642d1acb3). It is an inequality for actual nonrepeating positive trajectories, not a proof that none exist.

Use the shortcut T(x)=x/2 for even x and (3x+1)/2 for odd x, let k_t count odd steps before t, α=ln2/ln3, D_t=k_t−αt. For any distinct trajectory x_0,...,x_t, exact multiplication gives
`
x_t=x_0 3^{D_t} ∏_{i<t:x_i odd}(1+1/(3x_i)).
`

## Unconditional subpolynomial-carry price

At most the first odd site in any trajectory can be divisible by 3: the first odd step produces a value prime to 3, and both operations preserve this thereafter. All other odd sites are distinct positive integers coprime to 6. The smallest such integers are 6j+1,6j+5, j≥0. Consequently
`
Σ_{i<t:x_i odd} 1/x_i ≤ 1 + 6/5 + (1/3)(1+ln(k_t+1)).
`
Here one possible exceptional odd site costs at most 1; the initial coprime pair costs 6/5; summing both reciprocal terms for j≥1 costs at most (1/3)H_(k_t) ≤(1/3)(1+ln(k_t+1)). A slightly better constant is available by bounding the exceptional product directly by 4/3. Since log(1+u)≤u, that gives
`
∏(1+1/(3x_i)) ≤ (4/3) exp(23/45)(k_t+1)^(1/9) < 3(k_t+1)^(1/9).
`
In particular x_t ≤ 3 x_0 (t+1)^(1/9) 3^{D_t}. This uses no bounded normalized carry or stochastic parity assumption. The exponent 1/9 is an upper bound from distinct coprime-six odd values, not claimed optimal for actual trajectories.

## Named recurrence tariff and population

Equal length-ℓ shortcut parity words at times 0 and τ imply x_τ−x_0 is divisible by 2^ℓ: iterating the affine maps until ℓ gives 3^k (x_τ−x_0)/2^ℓ integral, and 3^k is odd. If 2^ℓ>x_0 and the trajectory has no repetition through τ, then positivity forces x_τ≥x_0+2^ℓ. Thus
`
D_τ ≥ αℓ − (1/9)log_3(τ+1) − log_3(3x_0).
`
In particular a recurrence with τ≤Cℓ has k_τ/τ≥α(1+1/C)−o(1). For critical limiting frequency α, every sequence of prefix return times with ℓ→∞ must satisfy τ/ℓ→∞. This conclusion is unconditional on a nonrepeating orbit, by an elementary distinctness-only route. It does not improve the stronger established bounded-carry theorem cited below.

Moreover let J_ℓ(t) count positive return times ≤t to the initial length-ℓ word, with 2^ℓ>x_0. All J_ℓ(t) returned heights are distinct and have the form x_0+j2^ℓ with j≥1. Let B(t)=max_{s≤t}D_s. If J_ℓ(t)>0, at least one height is ≥J_ℓ(t)2^ℓ+x_0, yielding
`
log_3 J_ℓ(t) + αℓ ≤ B(t)+(1/9)log_3(t+1)+log_3(3x_0).
`
This prices an entire named recurrence population, not merely the first return. It gives a conditional quantitative lower bound on recurrence scales: if D_s≤C s^β for 0<β<1, any return at length ℓ requires τ≥(α/C)^(1/β) ℓ^(1/β)(1−o(1)); if D_s≤C ln(s+1), τ+1≥exp[(αℓ−log_3(3x_0))/(C+1/(9ln3))]. For a envelope D_s≤C√(s log log s), the resulting lower scale is Ω(ℓ²/log log ℓ). These are implications for putative nonrepeating orbits and do not replace a proof of the discrepancy envelope.

The same proof applies from a later marked time s with x_s in place of x_0 and with 2^ℓ>x_s; no uniformity in s is asserted. Mere repeats of unmarked binary words need not be height increases.

## Existing work and remaining gap

The more powerful archived [bounded normalized carry proof](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-thin-orbit-bounded-normalized-carry-and-record-drift.md) and [critical occupation crosswalk](https://github.com/eliottcassidy2000/math/commit/3844263126c50542a1b0a797536f76738cc8e80b) already bound the product by an absolute constant on physical distinct segments using translated thinness. When invoking that theorem, all displayed log(t+1)/9 terms can be dropped (absorbing the constant), giving a stronger recurrence and population bound. The contribution here is the elementary proof independent of thinness and the named return population formulation. Earlier [L44 finite distinct-prefix gap](https://github.com/eliottcassidy2000/each-problem/commit/bbc1f7904992e3f324c549765ea4564e1c5ccc86) also rules out bounded-above discrepancy. The present result is specifically a recurrent-word population bound, with explicit coprime-six exponent and no bounded-carry hypothesis. If a nonrepeating orbit has a strongly positive linear drift or sufficiently slow recurrence, these inequalities alone do not contradict it. A counterexample consisting of a nontrivial positive cycle is not covered by distinctness. No unrestricted Collatz claim.


## Finite integer replay

Checked 99,840 distinct transitions on seeds 1..2000 (up to 150 steps), and seeds 2^K−1 for K=5..100 (up to 2K steps), stopping at first repetition. 73 congruent-prefix return events satisfying the height cutoff; all population checks passed. These are finite illustrations of the proved bound. Exact carry test raises both sides to the ninth power.

```js
let checks=0,returns=0,states=0;const T=x=>x%2n?(3n*x+1n)/2n:x/2n;
function run(x,steps){let a=[x],seen=new Set([x.toString()]),p=1n,q=1n,k=0;for(let j=0;j<steps;j++){let y=T(x);if(seen.has(y.toString()))break;if(x%2n){p*=3n*x+1n;q*=3n*x;k++}if(p**9n>=3n**9n*BigInt(k+1)*q**9n)throw 'carry';checks++;a.push(y);seen.add(y.toString());x=y}states+=a.length;for(let l=1;l<=20;l++){let m=1n<<BigInt(l);if(m<=a[0])continue;let J=0;for(let z=1;z<a.length;z++)if((a[z]-a[0])%m===0n){J++;if(a[z]<a[0]+m)throw 'return';returns++;}if(J&&a.reduce((u,v)=>u>v?u:v)<a[0]+BigInt(J)*m)throw 'population';}}
for(let n=1;n<=2000;n++)run(BigInt(n),150);for(let K=5;K<=100;K++)run((1n<<BigInt(K))-1n,2*K);console.log({checks,returns,states});
```
