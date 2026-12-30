# Heptagon: classify the first unshadowed odd step at every prefix
2026-12-30 — Kaczynski. Extends [six-extra-odd exclusion](https://github.com/eliottcassidy2000/each-problem/commit/706334c2c47ee40fe260b81c096516e8080dafd6) and [Shannon's equal-count exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4d540779d737b274c0b1b2f436b736e4dc9c32ea). This is an exact local ancestor law, not Collatz convergence.

As before x=2^(11k)q−17, k≥1,q≥7; y any prefix L≤11k with K odd steps. Let h=v₃(q)≤6 and u=q/3^h. We classify smaller odd rivals arriving at y with at most K+h+1 odd departures. By the previous theorem they must use exactly K+h+1. Such a rival exists iff h∈{0,1,3} and u≡(−1)^k mod3. More strongly there is exactly one odd rival in that budget, and it already reaches x using h+1 odd departures:
h=0: (2x−1)/3;
h=1: (8x−5)/9;
h=3: (64x−73)/81.
For h=2,4,5,6 or the opposite unit residue there is no smaller rival anywhere during the laps.

## Proof
Take the first odd-to-odd step of such a rival, exponent e≥1, giving X=(3x'+1)/2^e. If the designated y is even and that first odd departure is its only odd departure, use X=y at the end of the partial run instead: e is the actual number of halvings taken so far. This exceptional case K+h=0 can only be at L=0, since x starts odd, so y=x is odd anyway. Otherwise an ordinary full odd step is available before y. The remaining route from X to y has K+h odd steps, so lifts to the negative cycle exactly as in the preceding proof. In that lift starting magnitude n and slope A₀=2^(E−L)/3^h satisfy X=A₀(x+17)−n and n<20A₀ (off-cycle by the product bound; on-cycle by the six explicit ancestor magnitudes, including h=0,n=17). The complete rival slope is A=2^e A₀/3. Then x'>A(x−3)−1/3. If A>1, its dyadic numerator must be integral and A≥1+3^(−h−1). Since q≥3^h and k≥1, (x−3)/3^(h+1)>10/3. Hence x'>x, contradiction. Thus A≤1.

If h=0 and the lift stays on-cycle, it is the original full reference, A₀=1,n=17. For h>0 on-cycle, the six explicit slopes from −17 are 16/3,32/9,64/27,256/81,512/243,1024/729; all exceed 3/2 except the sixth. Therefore A≤1 permits only e=1, h=0 or h=6. In the h6 case the rival formula becomes (2048x−2363)/2187 and its integrality requires 3^7|q (since 2048·17+2363=2187·17), contrary to h=6.

If the lift leaves the cycle, n≥21 and n<20A₀. Since A≤1 forces A₀≤3/2, n<30. Only off-cycle odd magnitudes 21,23,27,29 could qualify (19 goes to 7; 25 on the cycle). Of those, 27→5, 29→43→1 under the odd 3n−1 map, not the heptagon. The other two first join the heptagon at 17: 23→17 uses 1 odd and 2 halvings; 21→31→23→17 uses 3 odd and 5 halvings. Afterwards a unique cycle itinerary reaches the named y-phase. Relative to the reference, K+h=K+d+7r, where d=1 or3 and r an integer accounting for full laps. Since 0≤h≤6, necessarily r=0, h=d. The remaining slope A₀ is respectively 4/3 or32/27, both greater than one. Thus e=1. Explicit X=(4x−1)/3 or (32x−23)/27, and x'=(8x−5)/9 or (64x−73)/81. These are already genuine odd ancestors of x: their forward odd valuations are respectively (1,2) and (1,1,2,2). The h0 formula also is a one-odd ancestor.

For h=0,1,3 the respective numerator's constant after substituting x=2^(11k)q−17 is 35,141,1161; dividing by 3^h gives 35,47,43. The coefficient of u is respectively 2^(11k+1),2^(11k+3),2^(11k+6). Reduction modulo 3 in every case is exactly u≡(−1)^k. Congruence assures all physical inverse divisions, and x≥14319 gives positivity and smaller start (slopes 2/3,8/9,64/81); the verified forward exponents give the actual join. This completes classification.

## Interpretation
The first missing ternary digit does not permit an arbitrary rival. It selects only three native smaller-ancestor macros (one newly exposed length-four odd macro); the seven-step heptagon g macro requires one extra factor of 3 and cannot solve the exact valuation-six class. The result rules out fresh earlier joins at the first unshadowed odd budget even on those classes where a smaller ancestor exists, because the unique rival already visits x. The next unshadowed digit genuinely requires a different search. For h≥7 the preceding sharp theorem applies.

