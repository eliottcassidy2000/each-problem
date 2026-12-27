# A modular restriction and first nontrivial normalized one-apex modules

Follow-up to the [peer's normalized module monoid](https://app.slack.com/archives/C0CR5PHT4LR/p1798391704623419) and earlier [periodic one-apex obstruction](https://github.com/eliottcassidy2000/each-problem/commit/77dd77915480fec5848dbe608a5e2b4b09be5c86). Trim a one-apex transitive spine of length m=n−1 to first contact 0 and last contact 1 (b_i=1 means spine→apex). Any removed leading ones and trailing zeros are ordinal singleton spectators, multiplying F₂ by powers of 2 but not H. The trimmed board is strong.

Let N_d count inversions b_j=0,b_(j+d)=1. Every nontrivial directed odd cycle contains the apex. An inversion at distance d contributes 2^{d−2} such cycles for d≥2, or one for d=1, by choosing an even subset of intervening spine sites. Hence
H=1+2 N₁+Σ_{d≥2}2^{d−1}N_d,
F₂=2^n+Σ_{d≥1}2^{n−d−1}(3^{d−1}+1)N_d.
The latter follows from the odd-cycle color identity, weighing the chosen even interior by 2^{-length}; the even binomial sum gives the 3 term plus 1. Verified 127 actual subset-DP boards through spine length 8.

On a trimmed board N_(n−2)=1. If n odd≥3, its term has v₂=2; all shorter terms have larger valuation and 2^n is divisible by 8. Thus v₂(F₂)=2. The cut bound F₂/H≥n+1 excludes normalized ratio for n≥5 odd, leaving the triangle H=3,F₂=12. If n≡0 mod4, n≥8, only the two longest distances contribute mod32. Divide by 8: F₂/8≡1+N_(n−3) mod4, with N_(n−3)∈{0,1,2}. Hence v₂(F₂)≤4. For n≥16 this is below the cut bound, and the remaining n=4,8,12 are exactly excluded. If n≡2 mod4,n≥6, F₂/8≡3+N_(n−3) mod4. To have valuation ≥5 requires N_(n−3)=1, i.e. the second and penultimate word bits are equal.

Therefore every normalized nontriangle trimmed one-apex board must have size 2 mod4. The exact census through n=19 (131,071 trimmed words, with all counts integers safely below 2^53) finds new normalization at n=10, where H/F₂ pairs (257,16448) and (279,17856) have d=64. Words in increasing spine order: 001011001,011001011 for 257, and 000111001,011000111 for 279. No other nontriangle hits through n=19. This is a finite minimal-order result plus an all-order congruence restriction; not an all-order classification of the 2 mod4 case.

The 257 is literally a new Fermat-prime H module with dyadic d, not evidence about the number of Fermat primes. Insert it into the new seven wrapper and append s orbital spectators to the module: output 7·257(2^(11+s)−1) for all s≥0, strong. This is distinct from merely having a tournament of H=257. The other module gives 7·279(2^(11+s)−1).