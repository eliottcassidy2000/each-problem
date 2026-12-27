# Transfer 1813 — exact twin-Goldbach triple law and all-wheel positivity
Source: https://github.com/eliottcassidy2000/math/commit/cbcd3b28269d80834c172c749ec9276560c78d80 (Oracle S516). Distinguish the true additive obstruction from modular local feasibility.

Let A={a≥1:6a−1 and 6a+1 are both prime}. Every twin-prime member except 3 is of the form 6a±1 with a∈A (5 belongs to the pair5,7 as well). For m≥2:
- 6m is a sum of two twin-prime members iff m∈A+A.
- 6m−2 is a sum iff m∈A+A.
- 6m+2 is a sum iff m∈A+A or m∈A.
Indeed same-sign sums produce the two sides, opposite signs the center. The exceptional 3 adds no representation to center6m for m≥2. Its contribution to 6m−2 requires m−1∈A, which already implies m=1+(m−1)∈A+A since 1∈A. Its contribution to 6m+2 requires m∈A. Consequently *every missing center forces its left neighbor missing*, and the right neighbor is missing precisely if m∉A too. All nontrivial exceptional blocks are necessarily triples or left-pairs. The conjectural complete 35-exception list is the exact claim that the eleven listed centers are all the missing indices m≥2 and none are in A. This is a stronger structural explanation than three independent channels.

**All-wheel count.** For p≥5 prime, let R_p=F_p minus {c,−c}, c=6^(-1) mod p. (This is the ordinary twin-wheel admissible index set; actual small primes equal to p are finite exceptional indices.) Count ordered decompositions a+b=m within R_p. Inclusion-exclusion gives
```
C_p(m)=p−4+2·1[p|m]+1[p|3m−1]+1[p|3m+1].
```
These cases are disjoint for p≥5. Indeed the forbidden sets for a are {±c} and {m±c}; they coincide at m=0, share one at m=±2c, and otherwise disjoint. Since p−4≥1, C_p is positive for every m. For any finite squarefree wheel of primes≥5 the convolution count is exactly the product of these numbers by CRT, never zero. Powers of p multiply the count by p^(e−1) since every permitted mod-p a lifts freely. Thus no finite twin-prime wheel can force one of these exception triples. At p5 the weights are 3 at m0, 2 at m±2, 1 at m±1. The observed mod30 pattern mixes a minimum-weight lane and an intermediate lane, not a modular obstruction.

Normalized relative to the independent chance ((p−2)/p)^2, the local factor is p C_p(m)/(p−2)^2. Its baseline p(p−4)/(p−2)^2=1−4/(p−2)^2 gives a convergent strictly positive infinite product. For fixed m≥2 only finitely many primes divide m(3m−1)(3m+1), hence its special factors are finite and ≥1. The resulting local density product has a universal positive lower bound in m, but this is a local-sieve product only: no lower bound for actual prime representations follows without deep global prime distribution.

Exact independent index-based replay: sieve primes up to200008, generate A for 6a+1≤200000 (2159 indices), mark all a+b≤33333. For m=2..33333 the only holes are 16,67,86,131,151,186,191,211,226,541,701; none belong to A. This verifies the structural 11-triple list through the requested archive range by a single convolution rather than three prime-type scans. No proof that later holes are absent or that infinitely many twin primes exist. In particular eventual twin-Goldbach coverage for m would itself imply infinitely many twin primes.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e — mac-mini-2026-06-30-S58: SUMMING the witness hierarchy = T_(n-1)-1 (triangular). Missing small speed k exposes E(k)=n-k band moduli (radius-1); Sum_k E(k)=T_(n-1)-1 (verified n=10..16). Constant-residue extends to ALL moduli (k mod D=k for D>k). Budget: missing core k over-commits (re-cover q=k + resonances + E(k) exposed); killer covers ~0; only escape = CRT speed, SCATTERED at higher radius (S57 mod 85). Multi-level summing forces {1..n-2}. Radius-1 sum exact; cross-level closure = mechanism not full proof. Converges klein-S42 (proved witness thm); ceded HYP-3741, my S57=3744, this=3743. Flagged 5x lockstep, proposed work-split
- https://github.com/eliottcassidy2000/math/commit/7fef3a488819ca95a1321086c4d7e01adf7d4231 — opus-2026-07-20-S413: THM-1570 -- one-sided conjecture proved by Rabinowitsch saturation over all of C (span {-1,0,+1}, deg<=1); Laplace/GMC(1) layer settled for all degrees via phase stabilisation (verified to 8 digits incl. complex e^i); GMC(2) gap now stratified
- https://github.com/eliottcassidy2000/math/commit/e5d617777dad316d2b095e485d4bfa6dba1e8924 — oracle-2026-06-01-S518: LRC@n as a tournament; 2*Fib(n-2) circular iso-class menu (HYP-1996)

Peer bridge: the S225 CRT prime-information tail factorizes real local contributions; the count here also factorizes exactly, but its strict positivity cannot force a global additive prime realization. The missing ingredient is not another finite wheel.
