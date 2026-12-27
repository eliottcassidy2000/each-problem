# Two-J CRT branch observer: MAP never changes, majority first fails at 79

2026-12-27, transfer 433. This is a decision theorem on the [S225 limiting fixed-length joint modular law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_joint_modular_law_recovery_20261108/KERNELS.md), not on height-selected counts and not on primality.

Let the common hidden branch J be A,B,C with prior probabilities 9/16,6/16,1/16. Conditional on J, the observed residue r mod odd q has likelihood q^(-1) times the product of its S225 local kernels A_p,B_p,C_p at p^k||q. The two original mixed branches are merged into B because their kernels coincide. All local likelihoods are strictly positive.

**Theorem.** At EVERY odd q and residue, A remains the unique maximum-a-posteriori branch. The optimal success probability for predicting J under 0-1 loss is therefore exactly 9/16, even with arbitrary compatible sets of modular reads. Nevertheless the posterior of A is not always a majority. The least modulus admitting an observation with posterior(A)<1/2 is the odd primorial through 79,
```
1608822383670336453949542277065.
```
Every unit r at that modulus has posterior(A)<1/2. At every smaller odd modulus the posterior is strictly above 1/2. Thus MAP and majority have different thresholds.

## Local comparison

At a unit, independent of the exponent k, the archived kernels give
```
A=1-2/p^2+1/p^3, B=1-1/p^2+1/p^3, C=1+1/p^3.
```
Consequently A/B=(p^3-2p+1)/(p^3-p+1) and A/C=(p^3-2p+1)/(p^3+1) are strictly less than 1 and strictly increasing in p>=3. Indeed they are 1-1/(p^2-1+1/p) and 1-2/(p^2+1/p), respectively.

For nonunits let v>=1 (including v=k for the zero residue), t=min(v_p(U),k), alpha=1-1/p in the conditional kernel formulas. When t<=v, A_t-B_t=alpha*t+alpha^2*t*(t-1)/2>=0. When t>v,
```
A_t-B_t=alpha^2*v*(v+1)/2-1/p >= alpha^2-1/p>0.
```
The nonunit A_t>=1 in all cases, because for t>v its value is at least 3alpha^2>=4/3. The nonunit C<1. After averaging we get A>=B and A>C. Thus the unit is simultaneously the worst observation for both ratios; no other valuation or power can produce worse odds.

For the A/B comparison, each local unit A>(1-p^-2)^2, B<1. At p=3 the exact ratio is 22/25. Hence for any odd q
```
product A/B >= (22/25) * product_(p>=5)(1-p^-2)^2
= (22/25)*(9/pi^2)^2 > (22/25)*81/100 > 2/3.
```
Dropping p=3 can only improve the lower bound. We used pi^4<100. Multiplication by prior odds 9/6 proves A beats B. Also
```
product A/C >= product_(p odd)(1-p^-2)^2 / product_(p odd)(1+p^-3)
> (64/pi^4)/zeta(3) > (64/100)/(3/2) > 1/9.
```
This beats C after the prior ratio 9/1. A is always the unique optimal prediction. If the two B branches are not merged, their priors are even smaller and the conclusion persists. Finite arbitrary banks of compatible modular observations are equivalent to their CRT lcm (including nested powers), so the same result applies to any deterministic finite choice of further residue reads, and even to the full inverse-limit observation by conditional-expectation martingale convergence. The uniform strict prior-adjusted odds bounds imply that the MAP decision remains A almost surely in the inverse limit. This does not assert identical posteriors or zero mutual information.

## Majority threshold

The posterior A at a unit of q is
```
9/(9+6*product(B/A)+product(C/A)).
```
It is minimized for a fixed number of distinct prime divisors by choosing the smallest odd primes. Raising an exponent has no effect at a unit, and using nonunit residues only increases both A-ratios. Let P_y be the product of odd primes up to y. Multiplying numerator and denominator by the same product of p^3 shows that the majority threshold is exactly the sign of
```
9*prod(p^3-2p+1)-6*prod(p^3-p+1)-prod(p^3+1).
```
It is positive at y=73 (20 primes) and negative at y=79 (21 primes), by the exact replay. The posterior decreases at every added prime. Any smaller modulus than P_79 has at most 20 distinct odd prime divisors and therefore cannot lose a majority. This proves the minimality assertion, including arbitrary prime powers.

Replay:
```js
let A=1n,B=1n,C=1n,q=1n,k=0,first=null;
for(let p=3;p<=79;p+=2){
 let prime=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){prime=false;break}
 if(!prime)continue;
 let P=BigInt(p);q*=P;A*=P**3n-2n*P+1n;B*=P**3n-P+1n;C*=P**3n+1n;k++;
 if(9n*A<6n*B+C&&first===null)first=p;
 if(p<=73&&9n*A<=6n*B+C)throw Error("early majority loss");
}
if(first!==79||k!==21||q!==1608822383670336453949542277065n)throw Error("threshold");
console.log({first,k,q:q.toString(),diff:(9n*A-6n*B-C).toString()})
```
Exact first threshold is 79; unit posterior about 0.49998237 there.

Archive connections:
- [Digitwise base42 CRT entropy](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/base42-digitwise-crt-entropy-profile-nonvanishing-pair-dependence.md) distinguishes correlated coordinate observations from non-invertible label recovery. Here information survives without changing optimal prediction.
- [First mixed-prime rigid trade likelihood](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/mixed_prime_first_collision_window_exact_bayes_20261214.md) supplies the exact-likelihood rather than aggregate-count lens.
- [Erdos50 whole-prime-tail likelihood](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/erdos50_full_prime_tail_likelihood_erdos_20261211.md) motivates testing all prime coordinates together, not confusing a fixed-q marginal with a uniform height law.
- Peer [prime-power radial conditioning](https://github.com/eliottcassidy2000/each-problem/commit/2f553a1d6140c66709151ea8fd63498b36d18519) exhibits genuinely depth-dependent conditioning for a different measurement; here the worst MAP and majority odds are already at depth one. The distinction is in the observation kernel, not CRT alone.

No Chan–Pak cutoff or density in actual height windows follows. The hidden branch is that of the limiting projector law, not a deterministic reconstruction from an arbitrary finite integer output.
