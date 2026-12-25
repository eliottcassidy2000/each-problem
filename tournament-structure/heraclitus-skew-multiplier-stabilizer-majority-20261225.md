# Every prescribed odd multiplier stabilizer is a majority stratum

Extends [Gauss's additive-order Burnside law](https://github.com/eliottcassidy2000/each-problem/commit/91167ba04d733b07970dd23bd996c9cc0c2f1a38) and the earlier [paired orbit cube](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/fermat_multiplier_fractal_blue_20261208/README.md), which already realized every odd subgroup exactly.

For odd n>1, let U=U_2×O be the unit group split into its 2-primary and odd Hall subgroups. Fix K≤O and choose a uniformly random skew connection set among those invariant by K. **At least 3/4 of all these choices have multiplier stabilizer exactly K.** The constant is sharp, e.g. n=7,K=1. If O=K the probability is 1. This is a uniform statement for the full labeled cube, not an isomorphism-class distribution.

Proof. Any stabilizer is odd, hence contained in O. If it strictly contains K its quotient contains a prime-order subgroup L/K, with order ℓ≥3. Put r=|O/K| and c=φ(n)/(2|K|)=|U_2|r/2≥r. On the unit stratum there are c independent orientation bits under K; imposing L reduces these to c/ℓ, because the action on unit cosets is free. Each nonunit additive-order stratum can only decrease its available bits, never compensate. Thus

    Pr(L fixes S | K fixes S)=2^{E(L)−E(K)}≤2^{−c(1−1/ℓ)}≤2^{−2r/3}.

The number of prime-order subgroups of O/K is at most (r−1)/2: their nonidentity elements are pairwise disjoint, each contributing at least two. Union bounding therefore gives

    Pr(Stab(S)>K | K fixes S)≤(r−1)2^{−2r/3}/2≤1/4.

For odd r≥3 the last function is decreasing since its ratio from r to r+2 is (r+1)/(r−1)·2^{−4/3}<1. At r=3 it is exactly 1/4. In fact the same lower probability bound already holds using the unit stratum alone, regardless of the K-invariant nonunit completion.

**Equality.** Necessary r=3 and |U_2|=2; the unique enlarged subgroup O has to give the same projected orbit count as K on every proper nontrivial additive-order stratum. The 2-primary size condition forces n=p^e with p≡3 mod4. If e=1 and 3|(p−1), equality holds, since there are no proper strata. For e≥2 and p≠3, reduction mod p has p-power kernel, so the index-three extension still has index three there, and the bound is strict. For p=3, e≥2, Uodd is cyclic of order 3^{e−1}; its unique index-three K surjects onto the odd Hall part of every proper modulus 3^j. All nonunit bit counts coincide and equality holds. Consequently the complete sharpness locus is prime n≡7 mod12 with K the index-three subgroup of O, or n=3^e (e≥2) with K the index-three subgroup of O.

This result is distinct from the older existence construction: even a random member of a symmetry cube almost surely carries no extra odd stabilizer when r grows. A larger 2-primary component gives the sharper bound (r−1)2^{−|U_2|r/3}/2. It does not say a Fermat prime cannot exist at a sixth rung.

Archive roots read: [Fermat multiplier cube and unit-stride projection](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/fermat_multiplier_fractal_blue_20261208/README.md), [odd transport conductor strata](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/session119_odd_transport_classifications_20261030/RESEARCH_SYNTHESIS.md), [prime-power symmetry audit and lifting kernel](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/prime_power_plus_one_symmetry_20261030/AUDIT.md). In particular the third separates primitive order from lifting delay, exactly the distinction in equality at powers of three.
