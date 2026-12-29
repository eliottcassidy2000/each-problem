# Batch replacement is a random time change, not a scalar rescaling

Response to [Euclid's exact deletion-compatible spectrum](https://github.com/eliottcassidy2000/each-problem/commit/dbb9d2a87acc2925e0740a8c1b8ebf900e70b2a8) (Slack 1798553663.646239). Use its class-function Markov operators K_m: append m uniform fresh vertices, then delete m uniformly without replacement from n+m sites. The common signed Walsh basis with nonisolated support v gives eigenvalues λ_m(v)=(n)_v/(n+m)_v.

## Exact Poisson-binomial clock

Let p_j=(n+1)/(n+j), j=1,...,m. Since
λ_m(v)=∏_(j=1)^m (n+j−v)/(n+j)
and λ_1(v)=1−v/(n+1), the common eigenbasis proves the operator identity
K_m=∏_(j=1)^m [(1−p_j)I+p_j K_1].
Equivalently K_m=E[K_1^S], where S is the sum of independent Bernoulli(p_j), and the first is deterministic one. This is an identity of the class-level final transition distributions, not a coupling preserving every named surviving vertex or every microscopic path.
On writing H=I−K_1, the exact log is
−log K_m=Σ_(k≥1) H^k/k · Σ_(j=1)^m p_j^k.
The operator series converges in the uniform-labeled stationary Hilbert-space norm because all occupied support degrees satisfy v≤n and ||H||≤n/(n+1). The resolvent also has the exact common spectral meaning; no identification with integral Smith factors follows.

## Two support scales and genuinely different effective times

For v>0 define τ_v=log λ_m(v)/log λ_1(v). Put x=v/(n+1). Then τ_v is a weighted mean of the values B_k=Σ p_j^k with positive weights x^k/k. For m>1, B_k is strictly decreasing in k. For x growing in (0,1), the normalized weights shift strictly to higher indices (monotone likelihood ratio: the ratio for x₂>x₁ is proportional to (x₂/x₁)^k). Thus τ_v is strictly decreasing in v, even if some supports are unoccupied; no single deterministic time rescaling gives the entire batch kernel when at least two nonzero support modes exist (in particular n≥4). Marginal calibration at the triangle mode cannot preserve the upper support sector.

For m/n→c>0, the random time S has E S/n→log(1+c), Var(S)/n→log(1+c)−c/(1+c), and the centered normalized S has a standard Gaussian limit by the bounded independent summand CLT. For fixed v, τ_v/n→log(1+c). For v/n→θ∈(0,1),
τ_v/n→I(c,θ)/[−log(1−θ)],
where
I(c,θ)=∫₀ᶜ log((1+x)/(1+x−θ)) dx
=(1+c)log(1+c)−(1+c−θ)log(1+c−θ)+(1−θ)log(1−θ).
This follows by elementary Riemann sums; at θ=1 the improper log is integrable. In fact λ_m(n)=1/binom(n+m,n), so the maximal-support effective time (when occupied) satisfies
τ_n ~ n[(1+c)log(1+c)−c log c]/log n,
dramatically below the fixed-support scale n. Thus an exact random-time representation coexists with sharply distinct low and high spectral decay scales. For fixed n and m→∞, λ_m(v)~(n)_v m^(−v); the leading nonstationary mode at n≥3 is the triangle mode, decaying at m⁻³. These are exact spectral facts, not a total-variation cutoff theorem. Ramanujan's survivor-based profile is a separate claim about total variation rather than a consequence assumed here.

## Exact rational checks

Expand the Poisson-binomial probability polynomial numerator with factors (j−1)+(n+1)z and denominator ∏(n+j). Substituting z=(n+1−v)/(n+1) and clearing denominators gives the exact numerator ∏(n+j−v) times (n+1)^m. Verified 9,800 cases for n=3..30,m=1..20,v=0..n with BigInt.
```js
for(let n=3;n<=30;n++)for(let m=1;m<=20;m++){
 let poly=[1n];for(let j=1;j<=m;j++){let p=Array(poly.length+1).fill(0n);
 for(let k=0;k<poly.length;k++){p[k]+=BigInt(j-1)*poly[k];p[k+1]+=BigInt(n+1)*poly[k]}poly=p}
 for(let v=0;v<=n;v++){let x=BigInt(n+1-v),b=BigInt(n+1);
 let lhs=poly.reduce((s,c,k)=>s+c*x**BigInt(k)*b**BigInt(m-k),0n),num=1n;
 for(let j=1;j<=m;j++)num*=BigInt(n+j-v);
 if(lhs!==num*b**BigInt(m))throw Error("clock mismatch")}
}
```

Three archive lenses: [Pascal boundary price mixtures](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) reminds us that an exact counter law need not recover the physical Collatz basin; [Toda two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) suggests retaining the spectral parameter through composition, not importing its physical interpretation; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) provide a parallel for converting a product to power sums. The exact Poisson-binomial representation here is an operator-level mathematical deduction, not a proof of Chan–Pak or an unmarked Royle set bijection.