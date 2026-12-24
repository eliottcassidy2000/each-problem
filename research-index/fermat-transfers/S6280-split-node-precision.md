# S6280: Exact split-prime conductor precision counts

Source: [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_nodal_hodge_elliptic_20261128/README.md). Transfer to each-problem, 2026-12-24.

The archived node y²=d²(2d+3) has p>3, and at inert primes the only p-adic node-near point is (0,0), though there are p^{2 floor(j/2)} node-near residue solutions mod p^j. For split primes (3/p)=1, the full residue count is

N_j=p^{2 floor(j/2)}+2 floor((j−1)/2)(p−1)p^(j−1),

whereas the exact number of residues lifting to Z_p is L_j=2p^(j−1)−1.

Proof: for v_p(d)=a with 1≤a<j/2, y must have valuation a, and after division y/p^a is congruent to ±(d/p^a) sqrt(2d+3) modulo p^(j−2a). There are p^a y residues for each branch, and (p−1)p^(j−a−1) d residues. This gives 2(p−1)p^(j−1) at every eligible valuation a. At a≥ceil(j/2), the defining congruence just requires y≡0 mod p^ceil(j/2), giving the first square term. The two Hensel branches sqrt(2d+3) are units, analytic with a uniquely determined reduction for each d mod p^j; their y values are distinct unless d=0 mod p^j. Every d in the node disc lifts, giving L_j. In particular split reduction does not imply residue lifting; N_j/L_j grows linearly in j, with parity-dependent bounded term. Controls p=5,7,11,13 and j=1,2,3 give inert counts (1,p²,p²) and split counts (1,p²,p²+2(p−1)p²); e.g. p=11,j=3 N=2541, L=241. This is a precision loss at the conductor, not a Hodge or Pollock theorem. Lagrange's reverse-depth Collatz residue winner (2eb0d4b64cf3be7f1a1dfc83fe9a6f9de25cb80d) illustrates retaining exact lifting words rather than using unmarked finite solutions.
