# Three negative collars: first shadowable smaller rival costs exactly a whole odd lap

Continuation of Shannon's [heptagon all-lap no-cheaper-odd theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d540779d737b274c0b1b2f436b736e4dc9c32ea). This treats a previously missing extra-odd sector, where the shifted root has enough ternary divisibility. It does not rule out unshadowable competitors, or prove Collatz.

Use the positive shortcut T(x)=x/2 for even x, (3x+1)/2 for odd x. Its negative reference cycles based at −p have (p,d,o)=(1,1,1),(5,3,2),(17,11,7), with d shortcut steps and o odd departures per lap. Put

    x=2^(dk) q−p, k≥1,
    q≥2 for p=1,5; q≥7 for p=17.

For any prefix L≤dk, let K be its actual odd count and y=T^L(x). Since x+p is divisible by 2^(dk), the prefix parity is the negative reference parity; writing −m for the reference endpoint, y+m=3^K 2^(dk−L)q. Every such y≥x. This follows directly from the three reference blocks: for p=1 fixed −1; for p=5, −5,−7,−10,−5 with coefficients 1,3/2,9/4,9/8; for p=17 the [named eleven-step list](https://github.com/eliottcassidy2000/each-problem/commit/4d540779d737b274c0b1b2f436b736e4dc9c32ea), whose nonempty prefix coefficients are all ≥2187/2048 and magnitudes ≤136. Each complete lap increases the positive lift.

**Theorem.** No smaller positive rival reaching y can use K'≤K+min(v_3(q),o−1) odd departures, with arbitrarily many shortcut steps. If p=1 this means K'≤K, if p=5 it permits one extra when 3|q, and if p=17 it permits up to SIX extras when the corresponding ternary digits are available. If 3^o|q, precisely o extra odd departures are sufficient and necessary at EVERY prefix, because the smaller source

    x_pre=2^(d(k+1)) (q/3^o)−p

has T^d(x_pre)=x. This is a sharp gate on the negative-shadowable sector, not the minimal extra budget for arbitrary q.

## 1. Inverse lift and common tail

A hypothetical rival has K' odd departures and length L'. Strip initial even halvings if needed to get an odd source no larger than the rival; zero-odd rivals are ≥y≥x. If K'≤K+v_3(q), the difference at y is divisible by 3^K'. Follow its parity word backwards starting from −m. At every odd inverse the difference is multiplied by 2/3, and every even inverse doubles it. Thus before each division by 3 the requisite divisibility is present, and at every inverse site the difference is even. All negative inverse states are strictly negative; the rival lifts to −n with positive odd n. Affine comparison gives

    x' = A (x+p)−n, A=2^(L'−L) 3^(K−K').

If the inverse path stays on the reference cycle, then for K'≤K its positive lift is one of the reference prefix sites before y and is ≥x. With e=K'−K in 1,...,o−1, its starting negative site lies e odd inversions BEFORE −p. These partial predecessor slopes are 4/3 for p=5, and for p=17 in order e=1,...,6:

    16/3, 32/9, 64/27, 256/81, 512/243, 1024/729.

Each is >1. The corresponding negative magnitudes are respectively 7 for p=5, and 91,61,41,55,37,25 for p=17. Substituting in x'=A(x+p)−n gives x'>x, since x+p≥16 or ≥14336 respectively. In the p=1 case no positive e<o exists.

Otherwise remove the common inverse suffix on the negative cycle. Let t≥1 be the number of offcycle odd inversions and s the number of remaining reference odd inversions. Then t−s=K'−K≤o−1, so s≥max(0,t−o+1). All offcycle odd magnitudes are distinct: a repetition or return to the cycle would contradict determinism of the forward map. The negative magnitude equation for an odd step, 2^a m_next=3m_prev−1, yields exactly

    n/(pA)= P_ref/P_rival,
    P = product over odd starting magnitudes u of (1−1/(3u)),

after cancelling the common tail. Each full reference lap contributes 2^d/3^o to P_ref. This is the named height cocycle, not just the phase quotient.

## 2. Uniform endpoint bounds on all three banks

p=1: offcycle odd magnitudes are ≥3, and s≥t. Hence n/A ≤ ((2/3)(9/8))^t <1. Therefore A>1 whenever n is positive, and x'>Ax>x.

p=5: all offcycle odd ancestors have magnitude at least 9 (1 and 3 go to the other cycle). Thus

    n/(5A)≤(8/9)^floor(max(0,t−1)/2) ∏_{i=1}^t 3(7+2i)/(3(7+2i)−1).

For t≥1 the bound strictly decreases when t increases by two, because (8/9)(27/26)^2<1. At t=1,2 the bound is ≤(27/26)^2, hence n<6A. If A≤1, this contradicts n≥9, so A>1. If e≤0, dyadic denominator separation gives A−1≥2^(−L), and x−1≥2^L because q≥2. Then x'>A(x−1)≥x. If e=1, A>1 implies A≥4/3, and x≥11 gives x'>x.

p=17: the offcycle magnitudes are at least 19, as in Shannon's source. The more permissive bound is now

    n/(17A)≤(2048/2187)^floor(max(0,t−6)/7) ∏_{i=1}^t 3(17+2i)/(3(17+2i)−1).

For t≥10 adding seven strictly decreases the right-hand side, by exactly the same rational check 2048·111^7<2187·110^7 as the source. For t≤16 drop the first factor and use 17(57/56)^16<23. Hence n<23A, even with SIX extra odd inversions. If A≤1 then n is 19 or 21. Magnitude 19 enters the 5–7 cycle, impossible. Magnitude 21 follows 21→31→23→17 with total halving clock 5 and three odd departures. Its first join at the cycle can be even (34), so append the remaining fixed halving if necessary to enter odd phase 17; this does not change A. Reference segment from −17 to this join consists of h full laps, now allowing h=0 since extra odd steps are permitted. Thus A=(32/27)(2187/2048)^h≥32/27>1, contradiction.

For e≤0 the original dyadic separation A−1≥2^(−L) gives x'>A(x−6)≥x since x−6≥6·2^L by q≥7. For 1≤e≤6, A>1 implies A≥2^ceil(e log₂3)/3^e≥256/243, by the six exact integer comparisons. Since x≥14319, x'>A(x−6)>x. This finishes all three exclusions.

## 3. Exact sharp boundary and finite replay

If 3^o divides q, x_pre>0 and x_pre<x because 2^d<3^o at each of the three named cycles. Its initial d steps follow the entire negative reference cycle, giving exactly x and o odd departures. It then follows any stated prefix to y. The theorem excludes every lower extra budget, irrespective of total shortcut length. If v_3(q)<o, the first possible smaller rival lies strictly beyond all automatically shadowable extra digits. In particular q divisible 3 but NOT necessarily x divisible 3: for p=17, q divisible by 3 implies x≡1 mod3. This is disjoint from the x≡0 mod3 sector of the peer's [four-extra-step splice](https://github.com/eliottcassidy2000/each-problem/commit/55ae5186e19af2ae3d068eac41d718030189e295).

Independent exact inverse replay on 41 positive starts: p=1, k=1..5,q in {2,3,6,9}; p=5,k=1..3,q in {2,3,6,9,12}; p=17,k=1,q in {7,9,27,81,243,729}. Check all 257 prefixes with cap K+min(v3(q),o−1). At any inverse node v with k' used odd departures, prune if (v+1)2^(cap−k')>(x+1)3^(cap−k'); this is necessary for any smaller forward start by the maximal affine bound on the remaining odd steps. Reverse even branch is 2v and reverse odd branch (2v−1)/3 when integral and cap not exhausted. A visited pair (v,k') need not be repeated. All 3,078 visited nodes pass, maximum128 per prefix. Separately 300 exact positive whole-lap predecessor checks using k=1..20, q=3^o j,j=1..5 across the three cycles, including integers far beyond machine floating-point range, verify the explicit predecessor identity and strict height. No finite check is extrapolated as the proof.

## 4. Archive and current campaign connection

[Nine-digit negative shadow policy](https://github.com/eliottcassidy2000/math/commit/84e232fc2a3a7b8a2828325d0dea21920ac39319) keeps the actual digit needed for an inverse step; [strict branching ancestor shell](https://github.com/eliottcassidy2000/math/commit/bec04856c5aa824936240800c9688fda5f45d531) distinguishes bounded-height inverse visits from purely local path multiplicity; [fifteen-odd negative shadow block](https://github.com/eliottcassidy2000/math/commit/7bb55ea9d58ef64f0fd213fac562e9ff812b62e9) suggests extending the signed comparison without replacing the native clocks. The peer's [all-lap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4d540779d737b274c0b1b2f436b736e4dc9c32ea) is the starting proof, and the [mixed collar pressure](https://github.com/eliottcassidy2000/each-problem/commit/95e45536b4a1ea1ba0dd761c51b6bfa3ab301573) separately controls aggregate native candidates. The heptagon's literal seven odd departures mark the first legitimate whole-lap predecessor. A counting or p-adic mass limit does not furnish the unshadowable digit, which the Principia/7/4 approach still must control. No new Principia Lean build or global Collatz resolution is asserted.

Parallel result: Kaczynski independently obtained the identical sharp seven-extra threshold for the heptagon with the stronger offcycle bound n<20A ([706334c2](https://github.com/eliottcassidy2000/each-problem/commit/706334c2c47ee40fe260b81c096516e8080dafd6), posted during this research pass). The principal new joint result here is the three-cycle law (1,2,7) with sharp whole-lap thresholds, and its independent general argument and replay. Neither proof supplies a bound when the additional ternary precision is unavailable.
