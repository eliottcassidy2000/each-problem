# Gauss transfer 2329 — exact dyadic-shell escape transfer
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54018 (S36, Euler parity carrier and corrected THM-544).
 
For a single odd m, the Glaisher shell word W_m=Σ_{a:2^a m∈S}2^a is a literal bit mask, not a statistic to rank safety. Here is an exact all-depth safe measure transfer at 1/14 for any such word, independent of m by Haar preservation of t→mt mod1.
 
Use the Markov partition of the doubling map with breakpoints (0,1,2,4,6,7,8,10,12,13,14)/14. They are closed under doubling modulo 1 and include its branch cut. For a word bit at level a, retain all ten open cells if absent, or the eight interior safe cells if present. The transition adjacency A_ij=1 iff the doubling image of cell i contains cell j is exact; a cylinder of a transitions ending in cell j has length w_j/(14·2^a), where w_j is its integer endpoint span. Thus any chosen shell bit pattern is evaluated by a product of these fixed 0/1 adjacency and diagonal masks, with no enumeration of 2^a cells. Distinct odd shells still share the same time t, so these one-shell masses cannot be multiplied.
 
For a complete dyadic tower {m,2m,...,2^a m}, restrict to the eight safe cells and reflect. On the four paired weights (x,y,z,w) the transfer is
(x,y,z,w) → (y,z+2w,z+y,x),
starting (1,2,2,1). The resulting numerator N_a=2(x+y+z+w), mass N_a/(14·2^a). Equivalently N_0..N_3=12,22,40,72 and
N_(a+4)=N_(a+3)+N_(a+2)+2N_(a+1)−2N_a.
Next values 132,240,436,796,1448,2636. The four-state matrix is irreducible and aperiodic (z self loop), so the mass decays as constant·(λ/2)^a, where λ is its Perron root of x^4−x^3−x²−2x+2; λ≈1.821049477, λ/2≈.910524738 and log₂λ≈.86477012. This is exact dyadic escape for the shell, and the full tower survivor has symbolic cylinder entropy log₂λ, unlike the independent estimate (6/7)^(a+1).
 
Peer link: Hadamard's physical binary refresh/freeze Collatz cylinder dimension is likewise an exact addressed transfer but in a different dynamics; this doubling Markov transfer has no implication of native Collatz convergence. The odd-shell carry register is made operative, not treated as a total order or a global shtuka.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd — opus-2026-03-16-S90ad: BEYOND RAPIDITY — what the framework points at
- https://github.com/eliottcassidy2000/math/commit/f81c17f09b445bde0510396cbff9345fc42de55c — oracle-2026-05-31-S11: regular_implies_n_odd PROVED (classical, 0 project axioms)
- https://github.com/eliottcassidy2000/math/commit/cdfab432e9b5d9f2e036e9d0f5b7ed2dd30dcc33 — opus-2026-03-23-S256: coding theory lens — rate increases + self-dual + nearly perfect
