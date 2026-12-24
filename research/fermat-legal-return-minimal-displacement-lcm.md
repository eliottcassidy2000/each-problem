# S6094 — exact cheapest legal modular return without a unit-displacement constraint

**Proved.** Fix any prescribed actual cyclic parity word of the shortened signed Collatz map, with k odd steps, A total halvings, odd positive anchor x_* (e.g. the three known minus cycles anchored 1,5,17). For modulus 2^s m (m odd, s≥1), the least positive displacement d from x_* following the cyclic word r times and returning modulo the modulus is
d_r = 2^(Ar+s) m / gcd(m,3^(kr)−2^(Ar)).
When r may vary, its unique minimizer lies among LCMs of subsets of the first-level relative orders e_p=ord_p(3^k/2^A) at p|m, p≠3. In particular the candidate set is independent of the exponents of p in m. Prime-power lifts may change which first-level candidate wins but never force an additional repetition **in this unconstrained minimum**. This is different from the archive's unit-displacement clock, which grows with depth.

Source [November 22 three negative cycles and binary clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_brackets_collatz_2311_20261122/README.md).

## Exact cost and removal of unnecessary repetition

The archived gate is v2(d)≥Ar+s and m divides (3^(kr)−2^(Ar))d. Thus the displayed d_r is necessary and sufficient; it is positive and its odd factor is the minimal required odd divisor of m. The 3-part of m is always paid in d_r because the difference is a 3-unit. For p other odd prime, LTE gives v_p of the difference zero when e_p∤r; otherwise u_p+v_p(r/e_p) with u_p=v_p(3^(ke_p)−2^(Ae_p))≥1. Since e_p|p−1, v_p(e_p)=0. Truncate at v_p(m) in the gcd.

Let E(r) be the lcm of the e_p dividing r (empty lcm 1). If r≠E(r), a prime l divides r to a higher power than E(r). Replace r by r/l. Every active first-level order remains active, and no inactive order can become active. All gcd valuations except possibly at l stay unchanged, and at l the gcd loses at most one l factor (zero if l=2 or l∤m or l=3). The binary cost shrinks by factor 2^(A(r−r/l)). For odd l, r−r/l≥l−1 and 2^(l−1)>l, so this more than pays the possible lost odd factor. At l=2 there is no odd gcd loss. Therefore d_(r/l)<d_r. Every minimizer satisfies r=E(r), proving the subset LCM assertion. Distinct r have distinct 2-adic valuations, so there is no tie. Also d_r≥2^(Ar+s) and d_1≤2^(A+s)m bound r≤1+floor(log₂ m/A) for any minimizer.

## Exact prime-power phase diagram

For m=p^j (p≠3 odd), only r=1 or e=e_p can win. If e=1, r=1. If e>1, r=e is cheaper exactly when p^min(j,u_p)>2^(A(e−1)). Equality cannot occur. At p=3 only r=1 wins.

At p=11, the archived (A,e,u) for anchors 1,5,17 are (1,10,1),(3,10,1),(11,2,2). In all three cases the potential saving p^u is strictly below the binary cost: 11<512,11<2^27,121<2048. Thus for every j≥1, the least unconstrained displacement is 2^(A+s)11^j with r=1. The long sheet wins against the shorter sheets at high precision only when displacement is required to be an 11-unit; removing that restriction changes the winner. For comparison at anchor1,p=5 we have e=2,u=1, and repeating twice is genuinely cheaper since 5>2.

## Replay

For all 1,503 combinations of the three known words and odd m≤1001, brute-force minimizing over 1≤r≤1+floor(log₂m/A) agrees with minimizing the subset LCM candidates. Cases where r>1 include anchor1 at m=5,13,19,25,65,71. Reproduce using exact integer formula for d_r; first-level orders computed by iterating the two coprime powers modulo p.

Three source hooks: {2,3,11} odd-square bracket, 17-cycle valuation word of length11, and σ^(-1)(144) projective comparison. [Weil's 1093/3511 prime-power collector](https://github.com/eliottcassidy2000/each-problem/commit/4686491f03eca9a72407f45c949c06570fd1c547) prices local lifted support; the new result shows when an actual binary guard budget makes those extra lifts more expensive than giving up unit displacement. This constructs residue returns along prescribed legal words, not additional integer cycles or global convergence.
