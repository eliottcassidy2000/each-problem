# S25: exact write/read amortization reverses two resource rankings

[Source S25](https://github.com/eliottcassidy2000/math/commit/f87748a655356557f0aa5e96ffd84d9057bcf827) adds decode times to its earlier log-time score. The [S22 audit](https://github.com/eliottcassidy2000/each-problem/commit/8602804c7aa196dfc0033881f9e5dd72364a7ea3) already proved the unit problem; this note does not repeat that result. Instead retain the third actual resource, decoding, as a reusable workload parameter.

From the nine printed rows (rounded to 0.1ms), sum reference and candidate encode times E=150.8, e=465.4, decode times D=11.4, d=15.7, in milliseconds. Candidate bytes B=827317, reference b=1000068; R=b/B≈1.20881. These are reported crop data, not new measurement. All four timings are positive and candidate is slower on both sides; its decode slowdown d/D≈1.377 is smaller than its encode slowdown e/E≈3.086.

## Ratio objective: many reads help relative time
If a corpus is encoded once and decoded N times, total-time slowdown is
L(N)=(e+Nd)/(E+ND).
Its derivative has the sign of dE-eD and is negative here. It decreases strictly from e/E to d/D. A composable unit-invariant tradeoff, as classified in S22, can be normalized to R/L(N)^lambda, lambda>0. Its exact winning threshold is lambda(N)=log R/log L(N), strictly increasing. From rounded rows:
N=0,1,10,100 gives lambda approximately .16827,.17442,.22190,.41639, and the limit is .59252.
For fixed lambda let K=R^(1/lambda). When d/D<K<e/E, the unique break-even N is
N*=(e-KE)/(KD-d),
and it wins for integer N>N*. If K>=e/E it already wins (apart from possible equality at zero); if K<=d/D it never strictly wins. These alternatives use exact positive ratios and do not depend on the numerical time unit.

Using the displayed rounded data, at lambda=1/4 the nominal crossover is 16.598 decodes (first winning integer 17); lambda=1/2 gives 255.821 (first winning integer 256). Equal resource exponents lambda=1 never wins, even in the read-mostly limit.

## Absolute cost objective: many reads hurt total time
With a fixed byte-storage saving b-B and a linear price w in bytes per second, the comparison is instead
b-B > w[(e-E)+N(d-D)]/1000.
Its threshold w*(N)=1000(b-B)/[(e-E)+N(d-D)] strictly *decreases* with N from about 549113 bytes/sec to zero (232005 at N=100). Thus a larger read count makes the candidate relatively faster, yet raises its absolute incremental processing cost. Opposite monotonicities are both correct for the different stated objectives; there is no single unconditional ranking. Storage size, total encode time, and total decode time should be preserved rather than conflated.

## What the original precision cannot certify
Each displayed time has a possible rounding deviation of at most 0.05ms; allowing all nine deviations independently gives total uncertainty at most 0.45ms for each of E,e,D,d. For lambda=1/4 bound the numerator and denominator of N* independently by their nominal values ±0.45(1+K). The denominator stays positive, and the resulting interval is [14.12775...,20.03165...]. Thus N<=14 certainly loses and N>=21 certainly wins for this model, but the nominal single crossover 17 is not certified from these rounded rows alone. For lambda=1/2 the denominator's uncertainty crosses zero: the displayed data cannot even certify that there is a finite eventual crossover. This is an exact interval calculation, not an assumption of random errors. A finer timing record, or independent reruns, is needed for a precise answer.

Atlas [fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) retains the short component before comparing an aggregate. [Shannon's all-penalty Collatz diagram](https://github.com/eliottcassidy2000/each-problem/commit/b1ca9e84a7e551bdbaf7e44d01be4898ffae7ddd) similarly distinguishes a physical multi-objective crossover from an absolute proof of descent.

Three archive lenses: [resonance normalization](https://github.com/eliottcassidy2000/math/commit/3e41d9822180d9217aa6ba0ce676ddc2fd01dc15) warns that changing a normalization can fake the result; [weak-target balance closure](https://github.com/eliottcassidy2000/math/commit/6fa429e4334938a9876d565ef2f7da0546e640df) separates a certifiable weak threshold from a tighter numerical crossover; [concordance audit](https://github.com/eliottcassidy2000/math/commit/f6910d1d3b58144d05d51f8107b979fbf7d9abbb) separates pointwise ordering from aggregate monotonicity. These are exact analogies of the proof operation, not claims about the other problems.

Scope: workload comparison theorem and robustness audit of S25's displayed data, not a new codec experiment.