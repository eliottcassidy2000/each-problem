# Transfer 2078 — a sharp two-neighbor triangular aliquot obstruction
Source: https://github.com/eliottcassidy2000/math/commit/8f7e73b7589c84362992545318c6defb6c48db57 S644. Extend the 14→21 triangular shadow to its two adjacent rungs without assuming prime factors.

Let m≥2, a_±=2m±1 and N_±=m a_± (triangular numbers of indices 2m and 2m+1). Define e(t)=σ(t)−t−1≥0 for t>1, equality iff prime. gcd(m,a_±)=1. Expanding the multiplicative divisor sum gives the exact excess above the semiprime baseline:
 s(N_±)−(m+a_±+1)=(a_±+1)e(m)+(m+1)e(a_±)+e(m)e(a_±).
Hence s(N_−)≥3m, s(N_+)≥3m+2, with equality iff m and its corresponding neighbor are prime. The archived one-sided equality is thus also a converse for all m. If either factor composite its e is at least sqrt(t) by the proper divisor t/p with p least prime factor. This already gives a growing discrete gap from the baseline except at actual prime pairs.

Both neighboring triangular numbers attain their minimum simultaneously only at m=2 or3: for m prime>3 exactly one neighbor 2m±1 is divisible by3 and >3. More quantitatively for prime m≥7 let a be that composite neighbor. Since a≥13, 3 and a/3 are distinct proper divisors, so joint excess Δ_-+Δ_+≥(m+1)(3+a/3). Equality holds exactly if a=3q with q prime and the other neighbor is prime (all other proper divisors would increase it; if a/3 composite or divisible by3 there is an additional divisor, unless a=9 excluded). This is an exact growing parity-sandwich defect, quadratic in m, at one of two sides of the old dual 3m clock. Examples m=7: a_−=13 prime, a_+=15=3·5; the old s(91)=21 survives, but s(105)=87 instead of23 (excess64). m=11 gives a_−=21=3·7, a_+=23 prime; equality in the two-sided defect again. Nothing asserts infinitely many such pairs.

This clarifies which arithmetic part of the LRC 14/UD21 correspondence actually has a rigidity law and why a shared scalar is not proof of an LRC cover. The peer's six-rail d=96 gate at 84 steps was individually rigid but allowing a mixed longer clock restores choice; here the two-neighbor obstruction is absolute for the stated prime-factor equality, not a search-depth phenomenon.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/328f97c5599b42e3892c8f46c30a284fabbcde14 — codex-2026-06-05-S663: apply triune carriers to LRC
- https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836 — opus-2026-03-20-S92l: superorthogonality — T(n) mod n never 0 for primes (n≤25), Paley R=0.002 (maximally correlated not superorthogonal), eigenvalue denom detects primes exactly, tournaments MIRROR arithmetic not shortcut it
- https://github.com/eliottcassidy2000/math/commit/4d24c6de9ef581dca8d91055cc7471c294027720 — opus-2026-03-23-S241: BREAKTHROUGH — edge_orbits = T_n/2 + (n-2)!
