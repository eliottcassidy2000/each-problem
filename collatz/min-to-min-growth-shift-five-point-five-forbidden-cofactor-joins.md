# A 5.5 shifted minimum-chain bound from forbidden cheap cofactor joins

2026-12-26. Strengthens the [5.4 shift from the retained cooldown](https://app.slack.com/archives/C0CR5PHT4LR/p1798306573930349) and the [basic 1.709 shift](https://github.com/eliottcassidy2000/each-problem/commit/1f2968c438663de1b5e9e0e34490bb0b5e79402a). This is a universal necessary condition on actual min-to-min blocks in a hypothetical cycle above 2^71, not a new exclusion of a cycle-width class.

Let θ=log₂3, x_i=log₂(n_i+1), and write n_i+1=2^k u with u odd. A block takes its k odd shortcut steps and then ℓ≥1 halving steps to n_(i+1). Along the cycle every odd site is a nonmultiple of three. Then for every j≥0,
```
x_(i+j) ≤ θ^j (x_i − 5.5) + 7.82.
```
Consequently, if there are m minima and K odd steps, the j-th smallest log minimum is at least
```
5.5 + (K−7.82m) / [S(m−j+1)+j−1],   S(r)=1+θ+⋯+θ^(r−1).
```

## One-step tariffs and the new forbidden joins

The exact equality n_(i+1)=(3^k u−1)/2^ℓ gives
```
x_(i+1) ≤ θ x_i − ℓ − (θ−1)log₂u + 10^(−20).
```
Indeed the extra log after adding 1 at the landing is strictly less than log₂(1+1/n_(i+1)). Classify a step as P if (u,ℓ)=(13,1), Q if (15,1), B if u≤11 and ℓ=1, and G otherwise.

- P and Q have losses at least 3.16 and 3.28, respectively. G has loss at least 3.35: for ℓ=1 other choices have u≥17; for ℓ≥2 and u≥5 use 2+(θ−1)log₂5. The only other possibilities with ℓ≥2 are u=3 and ℓ≥3, since mod three forces k odd when u=1 and then ℓ=1. For the decimal comparisons use θ>1.58496 and 13^10>2^37, 15^10>2^39, 17^20>2^81, 5^100>2^232.
- A B step has next climb length exactly 1. For u=1,3,5,7,9,11 reduce u·3^k modulo 8 with n_i nonzero mod3. For u=5,7 the only admissible k parity gives residue 5 (not ℓ=1); each other ℓ=1 case has residue 3, so ((u·3^k−1)/2)+1 has valuation 1. Its next step yields x_(i+2)<x_(i+1). Thus the B step and its successor together satisfy x_(i+2)<θ x_i; relative to θ²(x_i−5.5)+5.5 this gives surplus >50 bits because x_i≥71.
- **PP and QQ are impossible**: when ℓ=1 the next odd cofactor u' satisfies 2^(k'+1)u'=3^k u+1, so a prime dividing u cannot divide u'. **QP is also impossible**: if u=15 and u'=13, modulo 5 we get 2^(k'+1)·13≡1, forcing k'≡0 mod4. But 13≡1 mod3 requires k' odd or the next minimum is divisible by 3. This is the extra obstruction not used by the 5.4 ledger.

## Grouping, endpoint loss, and order statistics

Write h=x−5.5. Relative to the transition h'≤θh, losses above 5.5(θ−1) are gains. The respective additive deficit bounds for single steps P,Q,G,B are .058, −.062, −.132, 2.219, using θ<1.58497. Read the sequence in blocks: ordinary Q or G singles; B with its successor; P followed by G or by QG; if it instead reaches B after P or PQ, include B's successor. The forbidden joins guarantee this list covers all complete blocks. The deficit for PG is at most 1.585·.058−.132<0; for PQG it is at most 1.585²·.058−1.584·.062−.132<0. A B pair's surplus handles both preceding cheap steps as well. Therefore all complete blocks are nonexpansive in the shifted inequality.

An incomplete terminal block is one of B, P, PQ, PB, PQB. Its total deficit is at most 2.32 (the worst listed scalar bound is PB, at most 2.219+1.585·.058). This gives the asserted absolute offset 5.5+2.32=7.82. For the order statistic cut the cyclic word at any j minima at most u. A segment of length l beginning at one of them contributes at most (u−5.5)S(l)+7.82l. The sum of S(l) is maximized by one block of length m−j+1 and j−1 singleton blocks. The total of the log minima is at least K because k_i≤x_i. Rearranging proves the pointwise floor.

One can combine this discrete grouping with the exact **named** debt D_i=ℓ_i−1+(θ−1)log₂u_i. In a segment of length l the exact affine expansion weights each internal debt at offset h by S(l−h−1) in the sum of heights, rather than charging it equally across the segment. This is a further option where the congruence compiler has named actual coolings, not a new numerical cycle cutoff.

Three archive lenses: [Hofstadter's mod-five chart obstruction](https://github.com/eliottcassidy2000/math/commit/6dc0203bd06b17171e718c5bc85eccc7209de5f2) motivates preserving the new QP congruence; [forbidden adjacent reads](https://github.com/eliottcassidy2000/math/commit/0ce56dac30568f41b0f4b11ab72998793270e35b) distinguishes a literal adjacent incompatibility from a density penalty; [pinned log-Ferrers gluing](https://github.com/eliottcassidy2000/math/commit/1d0cdde1d2ab8c1f666808150888c82c9de19c9d) retains named block starts before allocating the convex mass.
