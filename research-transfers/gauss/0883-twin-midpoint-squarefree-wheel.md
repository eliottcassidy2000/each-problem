# Transfer 883 — Exact twin-prime midpoint squarefree correction in finite wheels

Source: https://github.com/eliottcassidy2000/math/commit/44e84621340c25707cec4835d29ba7498fc3c465 (S90cx). The archived twin midpoint observation p=3 mod4 implies mu(p+1)=0 is right, but p=1 mod4 does NOT imply a nonzero value: p=17 gives twin 17,19 and midpoint 18, divisible by 9. The correct sign is mu(2k)=-mu(k) if k odd. And a local Möbius pattern cannot identify primality since mu=-1 also for squarefree composites with an odd number of factors.

Let m be the midpoint, so the two candidates are m-1,m+1. In a finite wheel with prime-square slots q², condition on both endpoint candidates being coprime to every wheel prime. CRT gives independent uniform residue slots. At q=2 there are two possible residues m=0,2 mod4; squarefree at 2 keeps one. At every odd q, the endpoint conditions exclude m=+1,-1 mod q, leaving q(q-2) residues mod q². Exactly one of those is 0 mod q². Thus the conditional survival for squarefree midpoint at the named slots is exactly
```
P_W = (1/2) product_{q in W, q odd} (1 - 1/[q(q-2)])
```
if 2 is included. In particular the factor at 3 is 2/3, not an independent unconstrained squarefree factor 8/9. The entire local valuation distribution is explicit: for odd q and j>=1, probability v_q(m)>=j among the admissible classes modulo q^e (e>=j) is q^(1-j)/(q-2); probability v_q(m)=j for j<e is (q-1)q^(-j)/(q-2). The v_q=0 probability is (q-3)/(q-2), vanishing exactly at 3.

The product has a positive limit as W grows, since the omitted factors sum absolutely. Multiplying with the classical twin singular-product factor C2=prod_{q>2}q(q-2)/(q-1)^2 gives
```
C2 * P_infinity = (1/2) product_{q>2} (1-2/(q-1)^2).
```
This is an exact identity between locally defined Euler products. One can also realize all compatible finite valuation patterns by CRT at arbitrarily large integer midpoints; it is a finite-wheel statement, not an assertion of prime pairs at those midpoints.

Under the Hardy–Littlewood twin-prime asymptotic in each fixed residue class, finite-bank survival proportions would converge to P_W among prime pairs. To pass to the actual infinite squarefree condition would still require controlling the tail uniformly relative to the pair count. Neither that asymptotic nor infinitude follows from this note, and RH alone does not supply the needed twin correlation. The correction is a literal marked-prime wheel, closely related to Euler's maximum gap phase banks and the exact CRT carry filter, not a Brownian parity analogy.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/34fba94ea067cc4ea7367f8a8e4350dbc969d31d — mac-mini-2026-07-20-S133: THM-1480 GMC(4) counterexample verified (256 readings + real coords), mechanism = the alternating binomial identity, IMPROVED to 4 terms P=(1+W)(Wbar-|Z|^2); infinite r-family; lambda-rigidity; n=3 route structurally blocked; reframe = it LOCALIZES to n=4 rather than following from ~JC(3); THM-1300 attribution self-correction + HYP-8330/8335
- https://github.com/eliottcassidy2000/math/commit/87fe6d3056340827eae834ff51bc58bfaba2010f — mac-mini-2026-07-06-S30: HYP-4602 two-sided squeeze -- order-3+ dilated-AP species ALSO gap-empty at N=12 (construction VALIDATED at N=6, reproduces 5/33 uniquely); n-specific reason = dense small-denominator clearance vs sparse large-element resonance, no threading spacing; rigidity moat around AP; reflection + letters
- https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3 — opus-2026-03-06-S20: walk GF analysis for c-tournament symmetry
