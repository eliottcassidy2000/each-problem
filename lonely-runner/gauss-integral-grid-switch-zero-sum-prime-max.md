# Integral grid threshold: simultaneous-switch zero-sum and prime-max charge

Addendum to [S61 saturated capacity](https://github.com/eliottcassidy2000/each-problem/commit/736faf3a20486f2d2c247568afce629ac1948cff). Let S=cU ∪ W with exactly c individually coprime outliers, and set h=1/(2c). Let I be any open component of R={t:g_U(ct)>h}, length L. Assume M(S)≤h. At a generic t, each w∈W forbids exactly one of the c labeled lifts, so the labels are a permutation.

A switch of w occurs precisely at t=(2k+1)/(2cw), since crossing a boundary of the interval [-1/(2c),1/(2c)] changes the selected residue j by -w^{-1} mod c. At any interior switch time, the set A of switching outliers must therefore satisfy

    Σ_{w∈A} w^{-1} = 0 mod c.

This follows by comparing the sum of all c labels on the immediate left/right, where both assignments must be permutations. In particular |A|≥2; if |A|=2 their velocities are negatives modulo c. The zero-sum condition is necessary, not sufficient for a valid permutation.

Two switch trains of w,z meet iff both w/g and z/g are odd, g=gcd(w,z). In that case their common times are exactly (2j+1)/(2cg); otherwise there are no common times. Every switch of w in I must be shared with some z. Counting lattice points in I gives

    c w L−1 ≤ Σ_{z≠w : w/g,z/g odd}(c g L+1),
    w ≤ Σ_{eligible z} gcd(w,z) + (1+#eligible z)/(c L).

A unique maximal prime exponent gives a stronger local obstruction: suppose v_p(w)>v_p(z) for every other z. For odd p, any switch (2k+1)/(2cw) whose numerator is not divisible by p is unshareable, and these unshareable switches have successive spacing at most 2/(cw), because removed numerators never occur consecutively. For p=2 all switches of w are unshareable by the odd-quotient rule. Thus

    w ≤ 2/(cL) for odd p,
    w ≤ 1/(cL) for p=2.

Use L≥2(M(U)−h)/(c Umax) at a core maximizer. For c=7 and six core speeds, the known 6-speed theorem M(U)≥1/7 gives L≥1/(49 Umax). Every outlier with a unique maximal odd-prime exponent must then satisfy w≤14 Umax; a unique maximal 2-adic exponent forces w≤7 Umax. This covers the integral-length case excluded from the earlier no-switch lemma. It does not claim confinement of the residual families where each prime maximum is repeated, or prove LRC14.

The [S61 source](https://github.com/eliottcassidy2000/math/commit/7cf5d30516658a164c23c2597de7a514867af42c) priced switching in parity. The [marked Paley rectangle bank](https://github.com/eliottcassidy2000/math/commit/0665ed1b4b0c8729ea87737ff163bcfb59b313c3) keeps slot identity; the [smooth-period barrier](https://github.com/eliottcassidy2000/math/commit/c157ae2f97832b14dcc0569491255e29fbe41e76) highlights unique high-order marks. The [peer metric gap](https://github.com/eliottcassidy2000/each-problem/commit/6d85ccccb541aeb5d61ff302dc361fd688f04550) gives a quantitative margin once this tight cover is excluded.
