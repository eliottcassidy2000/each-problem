# Transfer 1900 — exact gate-lift conservation including unaligned scales

Source: [Codex S562](https://github.com/eliottcassidy2000/math/commit/315f56f05dbec5b3533afe1c62cb7e88b735daab), the recursive multi-tier CRT audit with products 5/11,225/136,1. The numerical invariance follows from literal coverage of a periodic packet, and an exact rounding correction works for scales not aligned to the denominator.

**Theorem.** Let a finite base speed bank B have closed safe set S at threshold 1/n, consisting of gapped closed nondegenerate intervals and possibly isolated points, with S disjoint from 0. Let its maximum component length be g>0 and its number of distinct boundary points be b. For the anchored bank {1}∪dB with positive integer scale d, the safe set is exactly
```
S_d = (1/d) ([d/n,d−d/n] ∩ (S+Z)).
```
If the two anchor cuts have the same phase and that phase lies outside S, then h=d(1−2/n) is an integer and S_d has h exact copies of every component (including isolated points). In particular
```
g_d=g/d, b_d=h b,
(n g_d)b_d=(n−2)g b.
```
This includes odd n when d is a multiple of n, and even n when d is a multiple of n/2 provided 1/2∉S. These are both true for the middle/predecessor-skip banks above (the speeds include a positive even speed).

Proof: t must lie in [1/n,1−1/n] for the anchor and dt mod1∈S for all scaled speeds, exactly the formula. The aligned cuts span h complete periods starting and ending in an unsafe hole, so no component is split and every endpoint is copied h times. Scaling divides each length by d. The product uses the normalized time gap g_d/(1/n) as in the archive.

**Unaligned scales.** Put A=d/n, Z=d−d/n. For each distinct base boundary point e∈[0,1), include
```
N_e=max(0,floor(Z−e)−ceil(A−e)+1)
```
copies. Then b_d=Σ_e N_e plus one for each cut A or Z whose phase is in the interior of a positive component (only a genuinely new boundary is counted; for n>2 the cuts are distinct). Endpoints or isolated points at the cut already occur in N_e. Therefore if H=Z−A then b_d=H b+O(b+2), with absolute error ≤b+2. The width always obeys g_d≤g/d, and if H≥1+g, one complete translated maximal component lies in [A,Z], so equality holds. Proof: copies of its left endpoint have spacing one, and the allowed left-endpoint range has length H−g≥1. Thus even without alignment the conserved product is approached with error ≤n g(b+2)/d.

For the three archival packets, the exact base formulas from transfers 1898 and 1899 give:
```
n=14 skip6: g=5/1848, b=14, (n−2)gb=5/11.
n=17 skip8: g=1/272, b=30, (n−2)gb=225/136.
n=18 skip8: g=1/352, b=22, (n−2)gb=1.
```
These follow exactly, not by rechecking the scale audit. The integer count law also shows where nonaligned CRT tiers may introduce actual endpoint differences: the floor/ceiling residues and the two physical cuts, not a mystery change in base shape. A dyadic lift need not be an aligned replica for an arbitrary breaker or an arbitrary base. This result neither classifies all fine endpoint owners nor proves local-witness-or-descent for unrestricted LRC.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4d7b545a3e6a1271a943f874c2bb3e08924850e6 — mac-mini-2026-06-20-S3: session log + integrate codex-S51 Phi_s Stirling generalization into THM-548
- https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97 — mac-mini-2026-07-04-S38: covering-min = 2-term Ostrowski/CF ladder [0;n-1,k] (AP=rung 1, deep well=rung n); three-gap theorem = rigidity; killer's unit gap = the +1 in Phi6; unifies covering-min + three-gap + repo Fibonacci threads. HYP-4076 + reflection; ceded HYP-4075 to klein + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858 — opus-2026-06-03-S578: formalize sleeve saturation (covering foundation); deficit=Phi recursion; alignment principle (HYP-2115)
