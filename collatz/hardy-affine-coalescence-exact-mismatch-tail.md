# Exact mismatch-clock tail constant for Haar Collatz synchronization

Companion to the [full-Haar return-offset proof](https://github.com/eliottcassidy2000/each-problem/commit/d760e9b7b8bcdbf48958be1fcb5d5d3cb5d58f24), and to [Parmenides's sharp physical-time bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798456171865429). The new result gives a leading constant, not just the order of decay, at the mismatch clock. It is not a fixed-integer convergence theorem.

For a pair X,3^dX+b with Haar X in Z₂ and integer b,d≥0 except b may have either sign, use the exact Markov state (d,b) with slope order exchanged when necessary, and absorb at (0,0). Let M be the total number of mismatch steps (steps at which the two current parity bits differ) until absorption. Let N be the number of complete positive-slope excursions initiated FROM slope zero before absorption. If the starting slope d>0, the initial descent to zero is not counted in N. Write E_{d,b} for this distribution. Then, for every fixed nonabsorbed state,

  **P_{d,b}(M>t) ~ sqrt(2/π) · (d+E_{d,b}N) / sqrt(t).**

In particular the finite coefficient depends on the actual offset bank, not just the initial slope difference; d=0 nonzero b has strictly positive E N. The physical-time tail is Θ(t^(-1/2)) as in the peer result, but the exact constant proved here is for mismatch steps only.

## 1. Exponential excursion-count moment

The prior proof establishes for Z=|b|^α at successive zero-slope returns (with α=1/2) the uniform drift E[Z_next | current state]≤κZ+C, κ<1, including absorbing zero. Let V=1+Z. Choose q strictly between κ and 1 and R so large that E[V_next|V]≤qV whenever V>R. The first return-epoch hitting time τ of finite bank S={V≤R} satisfies
  E[q^(−τ)]≤V_start.
Indeed the stopped process q^(-(j∧τ))V_(j∧τ) is a nonnegative supermartingale by the drift bound; take the expectation and use Fatou. (If starting in S, τ=0.)

From any nonabsorbed state in S, the deterministic affine repair has a finite word; choose a common return-epoch bound J and success probability δ>0 for the finite bank. A fixed sequence of at most J physical steps makes at most J excursions, so the same guarantee holds by J completed return epochs. From S, run J return epochs (or absorb), then if still alive wait until S again. The length W of this attempt, including wait, satisfies uniformly E[q^(−W)]≤q^(−J) E[V_J]≤K<∞ (constant additive drift bounds E V_J). Failure probability≤1−δ. Consequently for some r>1 with r<q^(-1),
  max_{state∈S} E[r^W; failure] <1.
This follows by dominated convergence from r↓1, with the finite bank and the q^(-W) bound; the value at one is ≤1−δ. On success E[r^W] is also bounded by K. Summing the resulting geometric iteration by the strong Markov property proves E[r^N]<∞ from S. From a general zero-slope state, first hit S, and the exponential entrance estimate extends the result with a factor V_start.

For starting d>0, first reach zero. The initial return has finite expected V by the same suffix argument as in the prior proof: G(d,h)=2min(d,h)≤2d, so its additive tail sum is at most 1+2dρ/(1−ρ), and the product of mismatch multipliers is at most w^d, since down exceeds up by d. Hence the returned V has finite mean. The preceding exponential moment bound grows at most linearly with initial V for fixed r, so E_{d,b}[r^N]<∞ as well. In particular E N and all powers of N are finite. This uses only the excursion count, not the infinite mean of physical return time.

## 2. One long excursion gives the asymptotic

Write τ_d for the first hit of zero by a fair simple walk started at d (τ_0=0). Each positive excursion launched from zero has mismatch length D=1+τ_1 (the initial launch counts once). The mismatch directions in each excursion are iid fair and independent of all past history before that excursion, regardless of the entering offset. Thus we may extend the sampled directions by fresh independent walks even after absorption and view the lengths D_i of all potential excursions as iid copies of D, independent of the initial τ_d. The stopping event {N≥i} is known before the ith walk starts; N itself need not be independent of any completed excursion.

Reflection gives P(τ_d>t) as the fair walk mass in an interval of width 2d near the origin, with the correct parity, hence for fixed d>0 by the central binomial asymptotic
  P(τ_d>t) ~ d sqrt(2/π) t^(−1/2),
and similarly P(D>t) ~ sqrt(2/π) t^(−1/2). The exact identity M=τ_d+Σ_{i=1}^N D_i follows from the mismatch clock. Even b waiting between excursions contributes no mismatch.

Let C_t be the number of actually taken excursions of length >t, including the initial τ_d if d>0. By predictability,
  E C_t = P(τ_d>t) + E[N] P(D>t).
To show P(C_t≥1)∼E C_t, truncate on N≤K_t=ceil(A log t) with A sufficiently large that E[N;N>K_t]=o(t^(−1/2)) by the exponential moment. On this event multiple long excursions have total pair expectation bounded by O(K_t²/t), by independence of the first K_t potential lengths and the initial length. Thus the probability of at least one long excursion has exactly the above leading constant. This is a lower bound on P(M>t).

For the matching upper bound fix ε∈(0,1). Outside N>K_t (probability o(t^(−1/2))), if M>t yet every actually taken length ≤(1−ε)t, then some pair of lengths must exceed respectively t/(K_t+1) and εt/K_t. Indeed the largest is at least the average, and the remaining sum exceeds εt. The probability of any such pair among the initial and the first K_t potential excursions is O_ε(K_t³/t)=o(t^(−1/2)), by independence and first-passage tail bounds. Therefore
  P(M>t) ≤ P(C_((1−ε)t)≥1) + o(t^(−1/2)).
Use the asymptotic for the long-excursion count and let ε→0. This proves the exact constant without falsely treating N as independent of excursion durations.

## 3. A harmonic coefficient and the measurable time distinction

The named coefficient h(d,b)=d+E N is a positive harmonic function for the actual physical-time pair chain off absorption. At d>0 the up/down slope increment is mean zero, and no new excursion is launched. At d=0 even b the slope does not change, and no excursion starts. At d=0 odd b the next slope is one and precisely one excursion starts, lowering the remaining expected number by one. Thus E[h(next)|state]=h(state), h(0,0)=0.

What remains for an exact physical-time leading constant is the accumulated holding-time law under a conditioned large slope excursion. Merely multiplying by a uniform average over d would be unjustified: the valuation of the offset depends on the entering state and the history. The Green occupation bound proves the sharp order, not the physical constant. In particular a finite physical cutoff yields joining guarantees for most integers; it cannot decide any specified exception.

## Replay of the base slope tail

Deterministic forward probability DP at initial d=1,2,3,5,10 through 4096 mismatch steps gives sqrt(4096)P(τ_d>4096)=0.7978358633,1.5952823484,2.3927288335,3.9852878140,7.9453797175, approaching d sqrt(2/π). Code (floating-point diagnostic only; proof above uses the reflection identity):
```js
let results=[];for(let d of [1,2,3,5,10]){let dist=new Float64Array(4096+11);dist[d]=1;let hist={};for(let t=1;t<=4096;t++){let next=new Float64Array(dist.length),sum=0;for(let h=1;h<=d+t;h++){let x=dist[h]*0.5;if(h>1)next[h-1]+=x;next[h+1]+=x}dist=next;if([64,256,1024,4096].includes(t)){for(let x of dist)sum+=x;hist[t]=sum*Math.sqrt(t)}}results.push({d,target:d*Math.sqrt(2/Math.PI),hist})}text(results)
```

Three fresh archive lenses: [nine-clock partner return conditioned on excursion duration](https://github.com/eliottcassidy2000/math/commit/f03d960be8f102ba4824e4b5216936c41bc34be7) retains a named return variable, [Cantor excursion scale above return cost](https://github.com/eliottcassidy2000/math/commit/8533b13f6c20902f2ab7d1b7bcdbdfb05bcc2bad) distinguishes true higher scales, [signed two-step Green kernel](https://github.com/eliottcassidy2000/math/commit/c868d89f4dc70e5be4368eacebce0e188a62cebc) retains actual run defects. The present leading amplitude is a marked harmonic read, not a claim that all Collatz trajectories reach 1.
