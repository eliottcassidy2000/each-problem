# 24737 finite covering periods: unconditional 10^52, E-conditional 10^62

Exact result: no finite-prime covering period M<=10^52 for k=24737, without the sibling-depth E premise. On the separate premise E=2^12·3^6·541^3|M, no M<=10^62. This is NOT a positive prime witness; neither conclusion proves least Sierpiński number or excludes arbitrary finite covers.

Credit: Shannon's signed certified menus and adaptive bank https://github.com/eliottcassidy2000/each-problem/commit/d6830215360abf6f28c60ca564a9dad286906bdc and unconditional 10^51 https://github.com/eliottcassidy2000/each-problem/commit/0cfee4fa249cca3cca3a7dada3c7154c21a6a0ba ; Hadamard's −137/−209 Pocklington menus https://app.slack.com/archives/C0CR5PHT4LR/p1798858560385749 ; Gauss's independent 10^62 conditional replay https://app.slack.com/archives/C0CR5PHT4LR/p1798858685792059 ; Cauchy's q-binomial chirp https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc . This pass combines the earlier all-positive 10^46 arithmetic with a fully recertified signed bank and uses a smaller partial order certificate for the large −209 factor.

## Necessary signed witness condition

For all n in Z define V(n)=24737·2^n+1 if n>=0, or 24737+2^(-n) if n<0. Any finite cover's period M must satisfy gcd(V(n),2^M−1)>1 for every integer n: translate to a positive exponent by a multiple of M and multiply by the appropriate power of 2, invertible modulo any odd covering prime.

At a cap B intersect the divisibility-ray menus of all selected witnesses by pairwise lcm and remove duplicate or divisible rays, dropping generators exceeding B. Every admissible M necessarily remains on one of the retained rays. A full prime-factor menu may be replaced by a *divisor* of each corresponding exact order; this gives a safe superset.

## Independent prime and order certificate

The exact standalone Node.js code at [immutable source](https://github.com/eliottcassidy2000/each-problem/blob/c4dce259d9a2a802c6a9eb09851f7a7de62009c6/sierpinski-78557/24737-signed-period-exclusion-10e52-10e62.js) recursively certifies all primes in complete positive rows 7,23,31,43,55,79,103,127,151 and signed rows −17,−65,−89,−113,−137, checking factor products and full doubling orders. No probable-prime results are used.

For −209 the factor product is 15902113·P, P=51738550635415747647968832272709623714242750810335075073. Rather than assume or need the entire factorization of P−1, use the two recursively certified prime factors q1=1599084357290941529, q2=17363740146370883. Their product Q=27766085252126402432921059501100107 exceeds sqrt(P). Check 2^(P−1)=1 mod P and gcd(2^((P−1)/q_i)−1,P)=1 for both. Pocklington proves P prime. The same tests force q1 and q2 to divide ord_P(2) (indeed the test forces the full q-primary exponent). Thus the conservative menu {7951056,Q}, where the first order is verified exactly for 15902113, is sufficient. This is independent of any full residual order claims.

## Two exact residual product layers

Each case leaves 21 initial rays. On each use the exact q-binomial geometric chirp (Cauchy's method, denominator product explicitly checked a unit) for the N223 residual R=V(223)/(23911·92227). No residual-prime assumption. All gcds=1. Only the known trial-certified primes 23911,92227, of doubling orders 11955,30742, remain possible for the +223 witness. Merge those alternatives into all rays; 24 rays remain in each case.

For the final signed witness −233, directly apply the same full chirp modulo V(−233) on every one of those 24 rays. All full product gcds exactly one, all denominator products units. Therefore no ray survives.

Case | first least ray | +223 residual visits | sqrt widths | −233 visits | sqrt widths
---|---|---:|---:|---:|---:
unconditional B=10^52 | 70352720576197411067743054176660404733840 | 288125132504 | 1029369 | 717659378 | 72583
E premise B=10^62 | 426972998012908746743338621951439528281678599229440 | 474746343039 | 1321335 | 1182493743 | 93174

The complete standalone program, including the recursive certificates, order checks, both antichains, all packed exact integer convolutions, and both terminal checks was rerun in one V8 cell and returned PASS for BOTH caps. The 21-ray bank differs from the peer's 24-ray initial bank because of additional positive menus; the terminal count and conditional threshold corroborate Gauss. The unconditional threshold improves Shannon's 10^51 by one order while remaining independent of E.

A finite cutoff never bounds all possible covering periods. A covering-free sequence could still have every term composite. Five actual prime witnesses remain missing for least-Sierpiński minimality.
