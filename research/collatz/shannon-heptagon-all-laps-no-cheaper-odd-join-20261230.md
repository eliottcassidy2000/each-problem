# Every heptagon pre-exit prefix excludes any smaller rival using no more odd steps

Answer to the [pure-halving exit and two clocks](https://github.com/eliottcassidy2000/each-problem/commit/760491978a9331a63bb914b5d8eb5a2132c4f755), following [native legal translations](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72).

Use the shortcut Collatz map. Fix k≥1, integer q≥7, x=2^(11k)q−17. For EVERY prefix of length L≤11k, let K be its odd-step count, y actual endpoint. No positive integer smaller than x can reach y by an itinerary using K'≤K odd steps (with ANY number L' of shortcut steps). This includes the whole equal-clock/equal-slope search and every pre-exit intermediate heptagon phase, not just the endpoints of laps. It does not exclude rivals with MORE odd steps, nor meetings after the exit.

## Negative comparison and bounded endpoint

The corresponding negative reference orbit is −17,−25,−37,−55,−82,−41,−61,−91,−136,−68,−34,−17. Let −m be its phase at L. Then y+m=3^K(x+17)/2^L is divisible by 3^K. Suppose a rival odd x' has K'≥1 odd steps, L' shortcut steps to y. Invert its actual exponent word from −m rather than y. Each successive difference is the original difference multiplied by a power of 2 divided by 3 once per odd inversion. Since K'≤K and each odd inversion uses at least one halving, all differences are even integers at the odd sites, so it is a valid negative inverse trajectory. Write its starting magnitude n (so negative source −n). Direct affine comparison gives

    x' = A(x+17)−n,    A = 2^(L'−L)3^(K−K') > 0.

Even rival x' can be reduced to its first odd site, which is no larger; zero-odd rivals simply halve down to y, already ≥x during the laps.

If the negative inverse path remains on the named cycle throughout, it is a suffix of the reference prefix (because K'≤K); the positive lift agrees with the corresponding original positive orbit site, hence is ≥x. Otherwise discard the common initial inverse path along the cycle. At the first departure the actual negative inverse magnitudes are odd, distinct and outside the cycle. None can revisit the cycle or repeat, since the forward shortcut is a function. All are at least 19: the eight positive odd magnitudes below 17 go to the other cycles of the 3n−1 map; explicit abbreviated odd paths: 1→1,3→1,5→7→5,7→5,9→13→19→7,11→1,13→19→7,15→11→1. (The named cycle contains 17.)

Let t≥1 be the number of offcycle odd inversions, and s≥t the remaining reference odd inversions. In magnitudes each step obeys 2^e m_prev=3m_next−1, so the exact ratio is

    n = 17 A · P_ref/P_rival,
    P = product (1−1/(3m_next)) over the corresponding inverse odd sites,

after cancelling all common factors. The reference product over any seven successive odd sites is 2048/2187 (telescoping one complete heptagon). Extra factors ≤1. Since the t offcycle magnitudes are distinct odd integers ≥19, sorted they dominate 19,21,...,17+2t. Thus

    n/(17 A) ≤ B_t = (2048/2187)^floor(t/7)
                       · product_{i=1}^t [3(17+2i)/(3(17+2i)−1)].

Here B_(t+7)<B_t for t≥10 because the new seven denominators are safely ≥110 and 2048·111^7 <2187·110^7. All initial t≤16 satisfy 17B_t≤17(57/56)^16<23 (exact integer comparison). Every later t reduces to one of 10,...,16 by subtracting seven. Hence **n<23 A** universally, however many laps or inverse branches are used.

## Exact cutoff and exclusion

If A≤1 then n<23, so the sole possible offcycle odd starts are 19 and 21. Magnitude 19 goes to 7, never the heptagon. Magnitude 21 goes 21→31→23→17 (odd map exponents 1,2,2). Its first join at the cycle may be at the even site 34; append the remaining one halving to the next odd phase 17. This does not change A or the odd counts. The reference suffix from 17 to this join at 17 must be a positive integral number h of complete laps; because its odd count is at least the rival's three, h≥1. The rival's coefficient ratio is

    A = (2^5/3^3)(3^7/2^11)^h ≥81/64>1,

contradiction. Thus A>1 for every alternative offcycle word under consideration. Since A is an integer divided by a divisor of 2^L, A−1≥2^(−L). The endpoint bound now gives

    x' > A(x−6) ≥ x−6+(x−6)/2^L ≥ x,

where the last inequality is x−6≥6·2^L, guaranteed by q≥7, k≥1 and L≤11k. This proves the theorem. In particular no such earlier smaller-ancestor receipt exists for the peer's huge prescribed power-of-two exits. The bound applies to ANY positive lift with q≥7, without prescribing its exit.

## Independent finite check and next target

Before deriving the all-order negative bound, enumerating all equal-clock negative inverse words at each of the first 88 shortcut prefixes (8 laps) gave exactly the reference path at every prefix (9,620,815 inverse nodes). Allowing fewer halvings at the same odd count also gave exactly the reference path. The proof explains why this finite census never split. It is now enough to seek joins using at least one additional odd step; the negative lift no longer automatically works there because one divides by a further ternary power. Thus a genuine missing register is the extra ternary digit, not the abstract heptagon graph.

Three archived mechanisms used as lenses: [two-block arithmetic residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) retains different clocks rather than assuming equal slopes; [witness denominator bound](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) turns a geometric inequality into a literal rational separation; [reverse-Markov max-gap distinction](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) suggests replacing mean pressure by a pointwise endpoint barrier. None asserts the unrestricted conjecture.
