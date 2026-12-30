# The second unshadowed heptagon digit: first genuinely fresh earlier join
2026-12-30 — Kaczynski. Following [first unshadowed classification](https://github.com/eliottcassidy2000/each-problem/commit/5e13745b0025c2fe9b214c645496ef1d5afa4dc8), keep x=2^(11k)q−17, k≥1,q≥7,h=v3(q)≤6. Let y be any prefix L≤11k with K odd steps.

At the exact second unshadowed budget K+h+2, the full list of smaller odd rivals is below (retain only integral entries; arithmetic automatically gives odd positive values). Apart from one fresh branch, all are actual ancestors of x.
* h=0: (4x−5)/9, (8x−7)/9. And **(8x−1)/9**, only at prefixes L≥6.
* h=1: (16x−19)/27.
* h=2: none.
* h=3: (128x−227)/243.
* h=4,5,6: none.
This lists the seeds realizing that exact odd budget; a seed may also reach a designated vertex earlier if it later loops. Add the previous theorem's smaller-budget seeds for the at-most budget statement.

Proof: remove the rival's first two odd departures (full odd-to-odd steps; if the last reaches a designated even endpoint mid-run use its actual partial exponent, which does not alter the algebra). With reverse exponents e₁,e₂≥1 and X reached after the two departures, the remaining K+h odd steps lift negatively. The previous theorem gives n/A₀<20 for that lift, with X=A₀(x+17)−n and A₀=2^(E−L)/3^h≥1 (offcycle A₀>21/20; oncycle the explicit six slopes all >1, or h=0 gives 1). Now
x'=[2^(e₁+e₂)X−(2^e₂+3)]/9 = A(x+17)−N, A=2^(e₁+e₂)A₀/9,
and N/A = n/A₀ + [2^e₂+3]/[2^(e₁+e₂)A₀] <20+1/2+3/4=21.25.
If A>1, A≥1+3^(−h−2); x≥2048·3^h−17 gives x'>A(x−4.25)>x. So A≤1, hence A₀≤9/4 and n<45.

Negative offcycle starts in the range are the odd numbers 19,21,23,27,29,31,33,35,39,43. Direct 3n−1 odd trajectories:
19→7; 27→5; 29→43→1; 35→13→19→7; 39→29; 43→1. Only four join the heptagon:
23→17: 1 odd, 2 halvings (h=1,A₀=4/3);
31→23→17: 2 odd, 4 halvings (h=2,A₀=16/9);
21→31→23→17: 3 odd, 5 halvings (h=3,A₀=32/27);
33→49→73→109→163→61: 5 odd, 7 halvings, as opposed to 5 odd, 6 halvings from 17 to 61. Thus h=0,A₀=2 and the join is not available before L=6. Relative full laps add seven to h; h≤6 selects the stated values uniquely. All four slopes permit only e₁=e₂=1. Corresponding X are (4x−1)/3, (16x−7)/9, (32x−23)/27, 2x+1. Applying two inverse exponent-one steps yields (16x−19)/27, (64x−73)/81, (128x−227)/243, (8x−1)/9, respectively. The second formula is impossible at exact h2: its numerator subtracts 1161=9·129 and the unit coefficient of q/9 cannot vanish mod3. The first and third, when integral, are real ancestors of x, by their inverse construction.

If the shadow stays on the cycle, h=0 has X=x and e₁+e₂≤3; possible pairs (1,1),(1,2),(2,1) give (4x−5)/9,(8x−7)/9,(8x−5)/9. The third needs x≡1 mod3, which is impossible for h0. For h>0, only h5,6 among the six oncycle slopes are ≤9/4, and e₁=e₂=1 in either case. They yield (2048x−2363)/2187 and (4096x−6913)/6561. The constants are 2048·17+2363=3^7·17 and 4096·17+6913=729·105; both fail at exact respective valuations 5,6 by reducing after dividing by 3^h. All omitted cases have slope >1 and cannot be smaller.

## Fresh branch and physical join
For h0 and x≡8 mod9, z=(8x−1)/9 is positive smaller than x. It advances in two odd steps (valuations 1,1) to X=2x+1. Here X+33=2(x+17), with sufficient dyadic divisibility to follow the negative 33 word (5 odd departures, 7 halvings); its actual endpoint is exactly the reference positive 61-phase after L=6, K=5. From then on both follow the same orbit, so z has exactly K+2 odd departures to the corresponding designated y. It has not visited x earlier: z<x, its next odd site (4x+1)/3>x, then X=2x+1, and the next five-odd path to the positive 61-phase stays strictly above x. For example k=1,q=14,x=28655,z=25471. This is a new *fresh* branch, not just a preimage of the starting seed.

All other listed macros carry to x (then along the reference), with exponents guaranteed by divisibility and odd endpoints; every seed has slope below one. The classification is exact for this odd budget, not a proof of convergence. In particular the fresh branch's class already has the first-budget smaller ancestor (2x−1)/3; it does not resolve the protected classes h=2,4,5,6.
