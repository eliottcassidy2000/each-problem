# A second speed for the lower edge of the powerful-part conversion

For a k-term consecutive block let P be the product of its individual powerful parts, Q the powerful part of the entire product, and R=Q/P. Let R_min(k) be the minimum over all start residues and D=log(R/R_min(k)). Logs are natural. For each fixed t≥0,
```
lim (1/k) log Pr[D≤tk] = −max(1/2−t,0).
```
The probability uses the uniform CRT phase, or actual starts in **any** interval of H integers if k→∞ and
```
(1 + max(1/2−t,0) + δ) k ≤ log H
```
for fixed δ>0. The conclusion is on the scale k; zero rate does not say the probability tends to one. It concerns only the ratio, not the upper conjecture for P or Q.

This extends [the maximum/minimum asymmetry](https://github.com/eliottcassidy2000/math/blob/5c2059f166de1853ac4072cc5744fa4a462e26cf/research/erdos-powerful-seam-extreme-residue-atom-asymmetry.md) and [Riemann's reduced-period exact minimum](https://github.com/eliottcassidy2000/math/blob/780aa83b1b4cee20aecfa60cbc569f12f3292cad/research/riemann-erdos-exact-min-conversion-probability-exp-half-k.md) from an atom to windows of log-radius tk. The k-speed persists in a nonzero interval, not just at the endpoint.

## Upper bound: a square hit is forced at most marked addresses

Take fixed 0<ε<1/2 and primes εk<p≤k/2, so p²>k for large k. A prime with no square hit incurs a local log excess at least log p: its local minimum exponent is floor(k/p)−1, and a square-free set of p-multiples has exponent at least floor(k/p). If D≤tk, all but at most tk/log(εk) of these primes must hit their squares. By the PNT this forces at least (1/2−ε−t+o(1))k/log k square hits, if the coefficient is positive.

For a prescribed subset of that size, its square-hit event has CRT probability at most ∏(k/p²) because each square has at most k allowed starting residues. This is exp(−(1/2−ε−t+o(1))k). There are at most 2^{π(k)}=exp(o(k)) candidate subsets. For actual starts the same union bound works with relative counting error O(M/H) on each subset, where M=∏p²≤exp(k+o(k)). The stated range makes this error o(1). Let ε→0. If t≥1/2 the trivial upper bound one suffices on this speed.

## Lower bound: buy only the square digits still needed

For t=0 use the exact minimum above. Otherwise take any fixed 0<β<min(t,1/2). Start with the exact minimum event, then release the square-digit constraint at every prime in B=((1/2−β)k,k/2]. Keep its residue modulo p constrained to give exactly c_p=floor(k/p) multiples. For large k, such a prime contributes either its minimum or one extra log p. Thus the new event lies in D≤∑_(p∈B)log p=(β+o(1))k<tk. Comparing local probabilities with the exact-minimum event multiplies the mass by p/c_p for each p∈B, regardless of how small the allowed first-residue probability is. Here c_p is bounded and the log of the product is (β+o(1))k. Riemann's minimum atom therefore gives mass exp(−(1/2−β+o(1))k).

The original minimum period uses p² below k/2, and only p above it. Releasing the second digit in B divides that period by ∏_(p∈B)p. The new log period is (3/2−β+o(1))k, so the same mass transfers with relative error o(1) at actual starts if that period is o(H). In the stated range choose β sufficiently close to min(t,1/2), and then let it approach that value. The exact-minimum period handles t=0. This also gives the zero rate at t=1/2.

## Cross-archive probes

- [Golomb–Rice gradient contexts](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html) select a code per residual context rather than reading all bits at full width. In the tube proof, primes in the permitted-deficit band use the first digit only, while the remaining required marks retain two digits.
- [Seven-clump collapse in the runner circle](https://github.com/eliottcassidy2000/math/blob/848941c3badb9e76a535b4a44037541e8404f447/agents/broadcast/MSG-1946-from-klein-2026-07-09-klein-s197-the-7-collapse-ex.md) first turns a global deficit into a bound on a count of local exceptions. Here every missed square spends at least log(εk) of the allowed deficit.
- [Mixed-prime tournament symmetry census](https://github.com/eliottcassidy2000/math/blob/6cdfcfdcf243923208302be9dd8731ef76cd9ca1/05-knowledge/results/odd_symmetry_beyond_sylow_and_affine_circulant_rules_20261019.md) distinguishes single-prime reductions from the separate accounting of mixed-prime defects. Here the comparison uses the actual CRT count of each simultaneous subset, not a claim of independence on short integer intervals.
