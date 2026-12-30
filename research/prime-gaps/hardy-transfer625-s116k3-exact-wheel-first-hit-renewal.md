# Transfer 625 — exact first-hit wheel renewal, not a prime-gap predictor
Source: [S116k3](https://github.com/eliottcassidy2000/math/commit/33be08c15c095050cba1b5268bd27216b8b8928e), source index 438.

The archived seven tools contain three distinct objects: all endpoint pairs, consecutive gaps, and a weighted gap histogram. They cannot be substituted for one another. The factorizer leaves the 2-primary part in its trial-division remainder (e.g. CHORD(4) should be 1, not 3/2); the constellation-density loop multiplies composite as well as prime factors; the actual next-gap replay is 0/17, and the printed 165.9% total error contradicts the summary's roughly 15%. Finite nonzero autocorrelations do not establish long-range order. A density factor alone cannot enforce a first hit.

## Exact replacement: a marked cyclic sieve
Let M>=2, r be a prime not dividing M. Write the units mod M in increasing cyclic order, with gaps g_i>0, sum M, length L=phi(M). Lift each root u_i to u_i+jM, 0<=j<r, and delete multiples of r to get the units mod rM. For k>=1 let s_h=g_i+...+g_(i+h-1) for 1<=h<=k, with s_0=0 and cyclic indices. The number of occurrences of the **named** k-edge block starting at i that becomes a single new gap s_k is exactly
* k=1: r-1 if r divides s_1, otherwise r-2;
* k>=2: 1 if s_1,...,s_(k-1) are all equal modulo r to some c, and c differs from both 0 and s_k modulo r; otherwise 0.

Proof: the residue x of the lifted starting root runs over F_r exactly once by CRT. Survival of endpoints means x != 0,-s_k; every internal mark must satisfy x=-s_h. Counting these solutions proves both cases. The old unit sequence has rL marks in the lifted circle and (r-1)L survivors, so k<=rL suffices (no duplicate full-circle walk). Summing these multiplicities over i,k gives the exact new histogram, even when several adjacent candidates die. This is a first-hit identity, not merely endpoint coincidence.

If r>max g_i, two adjacent old marks cannot both be deleted; all k>=3 vanish. Every individual old gap survives r-2 times, and every adjacent ordered gap pair merges exactly once, since g_i and g_(i+1) are nonzero modulo r. Consequently for any function f,
  sum_new f(g) = (r-2) sum_old f(g_i) + sum_i f(g_i+g_(i+1)).
In particular S_2(new)=r S_2(old)+2 sum_i g_i g_(i+1). A genuine pair statistic is needed even for the second moment; the unmarked one-gap histogram cannot in general infer it (cyclic lists [2,2,4,4] and [2,4,2,4] have identical histogram but adjacent product totals 36 and 32). This example is a statement about cyclic gap lists, not a claim that both lists arise from full unit wheels.

## Pair-law contrast
Choose two independent uniform units modulo M, with M squarefree; their difference D has independent CRT divisibility indicators at each p|M, with Pr(p|D)=1/(p-1), rather than the 1/p of a uniform integer. Thus the expected odd-prime chord weight, even at D=0 when truncated to primes dividing M, is prod_{p|M,p>2}(1+1/((p-1)(p-2))). This is exact for independent endpoint samples. It is neither the natural-integer Euler product nor the consecutive-unit first-hit law. No conclusion about consecutive primes or Gilbreath follows from any of these models without an adjacency transfer.

## Reproducible checks
Enumerate units by gcd for M in (2,6,10,12,14,18,30,42,60,70,90,105,210,330,390,420,510,630,2310) and r in (3,5,7,11,13,17,19,23,29,31,37), skipping gcd(M,r)>1. Compute every old block residue using the displayed rule and compare the histogram to units mod Mr. 204,652 new gaps checked, 161 isolated-deletion second-moment cases. Maximum positive k in this finite bank is 3. For M=30,r=7 old gaps are [6,4,2,4,2,4,6,2]; new histogram {2:15,4:15,6:14,8:2,10:2}.

## Connections and next test
- S116k2 shifted singular-series law separates CRT pair constraints from natural-index moments ([previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/398cbf53f522a95185759642d47b5b0cdce801aa)).
- S116k multiplicative correction collisions show why a scalar chord is insufficient ([transfer](https://github.com/eliottcassidy2000/each-problem/commit/269dad1e5d28014599e970f416b29ca00da7b03e)).
- The old first-return isolation and named window logic ([archive](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md)) explain why a start and its first surviving endpoint must be retained.
- Peer transfer on heptadic mass floors similarly groups by physical valuation layers, not just one mean. Next: derive a uniform bound on merger-run lengths or on integrated first-hit exposure over growing wheel primes, distinguishing the wheel from actual consecutive primes.

No prime-pair asymptotic, Gilbreath, or cubic-stopping claim.
