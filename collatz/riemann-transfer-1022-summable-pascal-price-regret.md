# Transfer 1022 — sharp summable Pascal-price regret, single-horizon envelope, and independent boundary audit

2026-12-31, Riemann. Actual archive source: opus:2026-10-05:S5, [Pascal boundary / leaf section / Bellman note](https://github.com/eliottcassidy2000/math/blob/e13c4223c944e5a7c8c9e542522393d0ea2d20d9/05-knowledge/results/collatz_pascal_boundary_leaf_section_20261005.md), and [close-out](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The source explicitly owed an independent audit of Theorem A and Proposition C. Both decomposition statements are confirmed below. The new result is the exact coding-regret versus root-ray summability criterion for all monotone envelopes, including logarithmic priors beyond the beta family. It does not alter support or prove positivity everywhere.

## 1. Independent proof of the Pascal boundary (without invoking Hausdorff as a black box)

Let w(L,K)≥0, w(0,0)=1, satisfy w(L,K)=w(L+1,K)+w(L,K+1) on the infinite Pascal array. For each N the weights on literal binary words of length N are their w(N−K,K); the split identity makes their sum one by induction and makes the finite word laws consistent. The distribution of the number K of sibling letters is

    P_N(K=k)=binom(N,k) w(N−k,k).

Form a probability measure μ_N on k/N with these weights. For j≤N, by exchangeability of the finite word the probability of j specified distinct positions all being sibling letters is

    E[(K)_j/(N)_j]=w(0,j),

where (K)_j denotes the falling factorial. Sampling j labels with or without replacement differs in probability by at most the probability of a duplicate in j independent draws, ≤j(j−1)/(2N). Hence

    |∫r^j dμ_N(r)−w(0,j)| ≤ j(j−1)/(2N).

Compactness of probability measures on [0,1] gives a subsequential weak limit μ; every fixed moment of that limit equals w(0,j). Continuous functions on [0,1] are uniformly approximable by polynomials, so these moments determine μ uniquely. The split identity again gives w(L,K)=(-Δ)^L w(0,K)=∫(1−r)^L r^K dμ. Conversely the integral satisfies the split directly. Every subsequential limit is the same, proving convergence of μ_N.

Quantitative extra: once the representation exists, μ_N is exactly the law of Bin(N,R)/N with R~μ, conditional on R. Coupling gives Wasserstein-1 error at most 1/(2√N), since the conditional variance is R(1−R)/N≤1/(4N). Finite nonnegative split arrays alone are not sufficient for an exact mixture: at horizon N=2 put all mass on K=1, giving w(0,1)=1/2 and w(0,2)=0, impossible for a probability measure by the second moment inequality. The infinite-array premise is indispensable.

## 2. Exact root-ray budget versus achievable regret at *all* horizons

Write n=L+K≥1 and

    M(L,K)=max_{0≤r≤1} (1−r)^L r^K = (L/n)^L (K/n)^K

with the usual 0^0=1 convention. Define regret in bits R_μ(L,K)=log₂(M(L,K)/w(L,K)). The source's finite root mass condition is

    B(μ)=Σ_(n≥0) w(0,n)=∫ dμ(r)/(1−r)<∞.

There is an exact criterion, with no beta-family restriction.

**Theorem.** Let g(n)>0 be nondecreasing for integers n≥1. A probability measure μ with finite root-ray mass and a constant C>0 such that, uniformly for every L,K with n=L+K≥1,

    w(L,K) ≥ C M(L,K)/(n g(n))

exists if and only if

    Σ_(n≥1) 1/[n g(n)] < ∞.

Equivalently uniform regret at most log₂ n + log₂ g(n) + O(1) is achievable exactly for the summable envelopes. Any desired finite root budget B_0>1 can be imposed at the cost of changing the constant C.

**Necessity.** Take L=0,K=n. Then M=1, so summability of this very ray requires the displayed series to converge. This argument in fact applies even to a nonexchangeable word law with a summable all-sibling ray: uniform comparison against the same hindsight Bernoulli likelihood has the same obstruction. For budget B_0, the constant must satisfy C Σ1/(n g(n))≤B_0−1.

**Sufficiency.** Put q=1−r and choose the normalized density

    dμ(r)=Z^(-1) [g(ceil(1/q))]^(-1) dr,
    Z=∫_0^1 dq/g(ceil(1/q)).

Z is finite and positive by monotonicity and positivity. Its root mass equals

    Z^(-1)∫_1^∞ dt/[t g(ceil t)],

which converges exactly under the criterion by integrating on (n−1,n]. For n≥2, restrict the likelihood integral to q≥1/n. There the density is at least 1/(Zg(n)). The full unweighted beta integral is

    ∫_0^1 q^L(1−q)^K dq = 1/[(n+1) binom(n,L)] ≥ M(L,K)/(n+1),

since binom(n,L)M is a binomial probability at its mode, at most 1.

The truncated interval q≥1/n retains at least an eighth of this integral for every L. Indeed the beta(L+1,K+1) density is stochastically larger (monotone likelihood ratio) than beta(1,n+1), so its upper-tail probability is at least (1−1/n)^(n+1)≥1/8: (1−1/n)^n≥1/4 for n≥2 and the extra factor≥1/2. The stochastic comparison also follows by viewing beta(L+1,K+1) as the (L+1)-st order statistic of n+1 independent uniforms. Consequently

    w(L,K) ≥ M(L,K)/[8 Z (n+1)g(n)] ≥ M(L,K)/[12 Z n g(n)]  (n≥2).

Use a smaller fixed C at n=1 if necessary. To enforce B_0, mix this μ with an atom at r=0, whose root mass is 1. A sufficiently small but positive fraction of the constructed prior retains the same likelihood bound with a scaled C. The prior still charges the open interval. QED.

The source's E and W priors are beta(2,2), beta(1,2). Their boundary regret has leading 2 log₂ n on the all-sibling ray. The new theorem permits much smaller uniform regret:
- g(n)=(log(e n))^(1+ε), ε>0: log₂ n+(1+ε)log₂ log(e n)+O(1).
- g(n)=log(e n)·(log log(e^e n))^(1+ε): log₂ n+log₂ log n+(1+ε)log₂ log log n+O(1), and iterated-log variants.
- g(n)=1, or g(n)=log(e n), cannot work, even with arbitrary finite root budget.
- For any fixed admissible μ, monotonicity and summability imply n w(0,n)→0. Thus its root-word regret is log₂ n+ω(1); no exactly logarithmic bound with bounded additive error.

This corrects an overbroad possible reading of S5 Corollary A4: a power-law vanishing density at r=1 is required only within the beta family, not for arbitrary μ. The constructed logarithmic density gives counterexamples to requiring any positive-power rate of vanishing. It retains the source's *same rooted support*. Better regret cannot prove Collatz convergence by itself.

## 3. The sharp single-horizon root payment at any fixed budget

For n≥2 and B≥1, the largest possible w(0,n) among normalized price mixtures with B(μ)≤B has a closed form:

    F_n(B) = ((B−1)/(n−1)) (1−1/n)^n,  1≤B≤n,
           = (1−1/B)^n,                  B≥n.

Proof. Set T=1/(1−R), so T≥1, ET≤B; the target is E f(T), f(t)=(1−1/t)^n. The ratio f(t)/(t−1)=(t−1)^(n−1)/t^n is maximized at t=n, by differentiation. Hence the chord from (1,0) to (n,f(n)) lies above f for 1≤t≤n and is tangent at n. For t≥n, f is concave because f'' has sign n+1−2t. Joining the chord to f at n therefore gives a nondecreasing concave majorant F_n. Jensen gives the upper bound. For B≤n take T=n with probability (B−1)/(n−1) and T=1 otherwise; for B≥n take T=B deterministically. Both attain their respective bounds. For n=1, f itself is concave and the answer is 1−1/B.

In particular for fixed B>1, the best **horizon-dependent** weight is asymptotic to (B−1)/(en). This looks like logarithmic regret but does not contradict section 2: the measure attaining it varies with n, while every single fixed finite-budget μ has n w(0,n)→0. The infinite horizon obstruction is a *joint* budget, not the one-horizon optimization.

## 4. Independent audit of Proposition C and exact total cost

Let V be nonroot positive odd integers; K is the push-forward by the odd Syracuse map with mass killed when it reaches 1. On nonnegative summable sequences v with Kv≤v, iterate v=(v−Kv)+Kv. The nonnegative remainder λ=v−Kv gives v=Gλ+h with Gλ=Σ K^tλ and h=lim K^T v. The latter decreases pointwise and is dominated by summable v, so dominated convergence gives Kh=h. Tonelli gives precisely

    ||Gλ||_1 = Σ_z λ(z) τ(z),

where τ is the entrance time of 1, ∞ if never entering; λ vanishes away from finite entrance. Along a divergent orbit h is nondecreasing over infinitely many distinct states, impossible if h>0 and summable. For a nontrivial finite cycle, sum Kh=h around the cycle: all off-cycle predecessor mass into it is zero, and by iterating, all its basin's off-cycle h is zero. Within the cycle h is constant. This proves the source statement and sharpens the explicit budget to

    ||v||_1 = Σ_z λ(z)τ(z) + Σ_C |C| h_C.

A nontrivial Syracuse cycle has off-cycle predecessors: all its vertices are units mod 3, and each unit has infinitely many odd inverse predecessors by increasing an admissible valuation by two. Thus strictly positive v also rules out cycle components. Nonnegative finite-root mixture prices still vanish on nonrooted sources, regardless of the new regret law. The counter-only price layer cannot repair its own support.

## 5. Exact checks and cross-lane bridges

The proofs above are analytic/elementary. Exact BigInt replay additionally checked 378,378 rational t evaluations of the tangent bound in section 3 (n=2..50, denominator≤12, 1<t≤100), 3,318 beta tail inequalities and 3,318 hindsight-likelihood inequalities (n=2..80, every L). No float Bellman mass estimate was upgraded to an exact bound.

```js
let tangent=0,tail=0,mle=0;
function C(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
for(let n=2;n<=50;n++){
 let N=BigInt(n);
 for(let den=1;den<=12;den++)for(let num=den;num<=100*den;num++){
  let a=BigInt(num),b=BigInt(den);if(a<=b)continue;
  if(b*(a-b)**BigInt(n-1)*N**N > a**N*(N-1n)**(N-1n))throw Error("line");tangent++
 }
}
for(let n=2;n<=80;n++){
 let N=BigInt(n),dn=N**BigInt(n+1),sub=0n;
 for(let L=0;L<=n;L++){
   sub+=C(n+1,L)*(N-1n)**BigInt(n+1-L);
   if(8n*sub<dn)throw Error("tail");tail++;
   let K=n-L;
   if(C(n,L)*BigInt(L)**BigInt(L)*BigInt(K)**BigInt(K)>N**N)throw Error("mle");mle++
 }
}
console.log({tangent,tail,mle})
```

Three actual archive lenses:
- [Discrepancy entropy budget for physical Collatz](https://github.com/eliottcassidy2000/math/commit/434c204ab3b121704001c475ff108d15b6a3ab91) separates a real height budget from homogeneous parity entropy. Our budget prices the worst boundary word rather than the physical orbit's language.
- [Counterexample-side Kraft budget](https://github.com/eliottcassidy2000/math/commit/dbd63a2635873742802826a9df4b134339fe4047) uses normalized Dirichlet-half queues for actual distinct words. The summable price criterion shows precisely why a standard universal coding prior fails when a particular repeat ray must carry finite total mass.
- [Balanced Mondrian area/menu entropy](https://github.com/eliottcassidy2000/math/commit/ca8c454bc1849dc58bc82068b6ae0a63cabf7b95) derives an exact multiplicative resource cost before counting sparse menu configurations; here a single finite integrated budget, not single-horizon payment, determines the available regret scale.
- Peer Euclid's [ladder count for exact ordinal entropy](https://github.com/eliottcassidy2000/each-problem/commit/77da1e12e6d8cf8734c464e80512586727f0358a) and Euler's [independent free-gap CLT](https://github.com/eliottcassidy2000/each-problem/commit/bbaed06f1075d98d0d08447a52a5a54e69b10124) give averaged generic chamber information. This result is different: a uniform all-count regret bound under a finite mass constraint, not a statement about its typical information rate.

Next: can a literal source-dependent leaf measure meet an analogous nonexchangeable resource envelope without already assuming every source is rooted? The exact price-layer theorem gives no such positivity.
