# Transfer 701 — the noisy cost of exact tournament diagnostics

Source [KPS S116n2](https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77) advocates exact comparisons for evaluation; its triple example H=15 is impossible for three vertices (the only Hamilton counts are 1 and 3), and a cycle of observed votes does not imply a genuine underlying cyclic preference. The companion Lucas output also equates an initial prime run with a terminal algebra cutoff; that implication is not established, and F_(2n)=F_n L_n remains multiplicative whether L_n is prime or composite.

[Transfer 700](https://github.com/eliottcassidy2000/each-problem/commit/d7d61b782f3e2069c40f1e029cd6126c018099f1) established the noiseless exact triangle-set certificate. We now give the precise stochastic comparison price in an explicit hidden-edge family. This is a mathematical model, not a claim about real reviewers, clinical evidence, personnel choices or the calibration of any actual evaluation system.

## An exact marked carrier of M independent comparisons
Take disjoint A,B of sizes a,b and one anchor z. Fix z→A and B→z; within each shore fix any tournament. Each cross orientation is a hidden bit θ_i∈{−1,+1}, with θ_i=+1 meaning a→b. The named triangle {z,a,b} cycles iff θ_i=+1. Thus exact recovery of the full named triangle diagnostic is equivalent to recovery of all M=ab hidden bits, when all other orientations are supplied. A repeated query of bit i produces an independent sign equal to θ_i with probability p=1/2+δ, 0<δ<1/2, and opposite with probability 1-p. The query can be chosen adaptively. This model deliberately assumes a fixed latent orientation and fresh independent noise. A deterministic sequence of physical orbit encounters does not justify that assumption.

Use natural logarithms. Define
```
I=−log(2 sqrt(p(1−p))),  λ=log(p/(1−p)),  κ=(2p−1)λ.
```
For fixed p and fixed error target 0<ε<1/2, as M→∞:

1. The optimal deterministic fixed per-bit sample inventory (all counts chosen before any observed vote) needed for worst-case probability of a completely correct answer ≥1−ε is (1+o(1)) M log M / I.
2. The optimal randomized adaptive **worst-case expected sample count**, with a stopping time and the same worst-case success constraint, is (1−ε+o(1)) M log M / κ. If deliberate random abandonment is excluded by requiring error tending to zero with log(1/ε_M)=o(log M), the coefficient is one, i.e. (1+o(1)) M log M/κ. These are different resource budgets: fixed total samples versus expected stopping cost, not a direct constant-factor comparison at a common worst-case time limit.

## Fixed inventory proof

Give the hidden signs independent fair priors as a lower-bound device. With r samples on one sign, the optimal error e_r is majority-vote binomial tail with half weight on ties. Chernoff at the midpoint gives e_r≤exp(−Ir). A single central binomial term gives e_r≥c_p exp(−Ir)/(r+1) for all r≥0: the central binomial coefficient is at least 2^r/(r+1), and odd r changes the central multiplicative factor by at most sqrt((1-p)/p). The fair-prior posterior is a product, so optimal success is ∏(1−e_(r_i))≤exp(−Σe_(r_i)). For average success at least 1−ε, the sum cannot exceed −ln(1−ε). By arithmetic-geometric mean and concavity of log,
```
Σ e_(r_i) ≥ M c_p exp(−I R/M)/(1+R/M),  R=Σr_i.
```
This forces R/M≥(log M−O_p,ε(log log M))/I (if R/M already exceeds log M/I there is nothing to prove). Conversely take r=ceil(log(M/ε)/I) on every bit; the union bound gives the required worst-case success. Nothing about an unknown distribution of actual comparisons is inferred from this model.

## Adaptive expected-time proof

Under the fair independent prior, and including any random coins in the transcript, each bit has log likelihood ratio L_i=λ(sum of its read signs), and posterior error e_i=1/(1+exp|L_i|). Adaptivity does not break posterior factorization: the likelihood of a particular transcript includes only the observed sample factors, and policy choices conditional on past observations introduce no additional θ-dependent factor.

Write Z=∏(1−e_i), the largest possible exact-answer conditional probability. The success requirement gives E Z≥1−ε. For any 0<τ<1 the good event Z≥τ has probability ≥1−ε/(1−τ). On that event Σe_i≤ln(1/τ). Jensen and e_i≤1/2 show
```
Σ |L_i| = Σ log((1−e_i)/e_i) ≥ M log(M/[2 ln(1/τ)]).
```
Take τ=1/log M for sufficiently large M; then E Σ|L_i|≥(1−ε−o(1)) M log M.

Each read contributes an expectation κ to the true-sign log likelihood θ_i L_i, irrespective of which bit is selected conditional on all previous observations and θ. By truncation and bounded increments, whenever expected stopping time is finite, κ E R=E Σ θ_i L_i. Moreover conditional on transcript, E[θ_i L_i]=|L_i|(1−2e_i)≥|L_i|−2/e, using u exp(−u)≤1/e for u≥0 and e_i≤exp(−|L_i|). Therefore κ E R≥E Σ|L_i|−2M/e. The preceding bound proves the adaptive lower bound for the fair-prior expected cost, hence also for worst-case expected cost.

For the upper bound, query each bit until |L_i| reaches L*=log(M/η). Output its likelihood-maximizing sign. The conditional posterior error is ≤η/M; because the stopping rule is sign-symmetric, its per-bit error probability is the same under either true sign, so the total worst-case error is ≤η. Truncating the stopping time gives κ E R_i≤L*+λ (the true-signed log likelihood never exceeds L*+λ before or at stopping), proving finite expected duration and the claimed upper bound. Let η→0 slowly, e.g. 1/log M. To meet a fixed overall ε, independently abandon the entire procedure with probability (ε−η)/(1−η) for η<ε, giving worst-case total error≤ε by the union bound in the non-abandoned branch. Its expected cost is (1−ε+o(1))M log M/κ. For ε_M→0 with log(1/ε_M)=o(log M), do not abandon and simply set η=ε_M. If every transcript must meet a prescribed maximum time, the random-abandonment expected-cost optimum is not that problem.

## Exact small control at p=3/4

For independent fixed equal repeats, each per-bit success is the exact complement of the binomial error. For sequential equal likelihood barriers h·ln3, the gambler's ruin rule gives error 1/(3^h+1) and expected reads per bit 2h(1−2/(3^h+1)) by the stopped signed drift. The following exact integer checks find the smallest uniform r and h meeting joint probability≥0.9:
```
M       r       h       M·expected sequential reads per bit
4       13      4       31.2195121951
16      21      5       158.6885245902
64      31      6       765.8958904110
256     39      8       4094.7516001219
```
Replay:
```js
for(let M of [4,16,64,256]){
 let pErr=r=>{let C=1n,sum=0n;
  for(let k=0;k<=r;k++){
   if(2*k<r)sum+=2n*C*3n**BigInt(k);
   if(2*k===r)sum+=C*3n**BigInt(k);
   if(k<r)C=C*BigInt(r-k)/BigInt(k+1);
  }return [sum,2n*4n**BigInt(r)];};
 let r=0;for(;;r++){
  let [a,b]=pErr(r);if(10n*(b-a)**BigInt(M)>=9n*b**BigInt(M))break;
 }
 let h=0;for(;;h++){
  let z=3n**BigInt(h);if(10n*z**BigInt(M)>=9n*(1n+z)**BigInt(M))break;
 }
 console.log(M,r,h,2*h*(1-2/(3**h+1))*M);
}
```

## Archive lenses
- [Hidden quartic fixed noisy bank](https://github.com/eliottcassidy2000/math/commit/23ad3e35636ffba3b9352f02517c9a43dd8adb36) separates physical marking masks from abstract tests and prices adversarial faults. Here the observations are Bernoulli signs rather than an adversarial error budget.
- [Gilbreath two-layer swap cube adaptive optimum](https://github.com/eliottcassidy2000/math/commit/5d1a669a447f866ee5eb114ab5ddb02654f6390b) certifies each named switch via an adaptive stopping rule. Our stopping price comes from log likelihood instead of deterministic repeat-until-certified.
- [Hoffman–Singleton rooted-bank one-lie reads](https://github.com/eliottcassidy2000/math/commit/045b9a424488a25527e22f375d4c43abb330f37e) makes the physical alphabet explicit; here the permitted query touches only one actual comparison, not an arbitrary linear combination.
- [Fermat's covariance bank](https://github.com/eliottcassidy2000/each-problem/commit/26a4116cd4f009983e3b3753f40e741aaed68d55) obtains a much smaller budget for a different query alphabet allowing relative XORs and one adversarial lie. The distinction between raw-edge reads and encoded checks matters; this lower bound cannot be applied to richer probes. The [exact-versus-noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) supplies the needed distinction between a perfectly injective noiseless register and a noise-correcting observation rule.
