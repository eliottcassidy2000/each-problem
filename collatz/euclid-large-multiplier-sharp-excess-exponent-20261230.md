# Large odd multipliers: asymptotically optimal excess decay exponent

This improves [Euler's half-exponent large p estimate](https://github.com/eliottcassidy2000/each-problem/commit/f2cac982bc2a30d1eeb59eeb8dcb2f862c806c18) using Hadamard's self-improving induction and [the restricted suffix jump itinerary](https://github.com/eliottcassidy2000/each-problem/commit/128a0593f796ccc844e2dc61938709ca3419641b), independently obtained by Shannon. All statements concern the stationary accelerated terminal law, not individual Collatz trajectories.

**Theorem.** For every 0<η<1 there is P(η) and absolute C(η) such that for every odd integer p>=P(η), either sign, all depths r and named terminal residues y mod p^r,

sum_{j>=J} 2^-j B_j(r,y) <= C(η) 2^{- (1−η) J}.

In fact it suffices to require log_2(p/2) >= 16/η² and d=ord_p(2)>=2/η. The exponent 1 is optimal as a limiting universal exponent: already at depth one, for each j there is a named terminal residue hit by k=1+j, so sup_y 2^-j B_j(1,y)>=2^-j.

**Proof.** Define b_j as the supremum of the normalized fixed-excess count over these p, signs, y and r. The exact physical window gives b_j<=1. Induct on j, aiming at b_j<=C 2^{-c j}, c=1−η. Take a=η²/8, b=1−η/2, h=floor(a j) and L=floor(b j). For r>h, the high-excess-prefix case contributes at most O((2/p)^h+2^-L+2^-j), using Shannon's fixed-cost endpoint window. To keep the implied constant uniform in p despite flooring h, use h>=aj−1 and (2/p)^h <=2^{-(16/η²) h}<= 2^{16/η²}2^{-2j}. This and b>c decay strictly faster than 2^{-cj}.

For e<L use b_e<=C 2^{-c e}; the suffix order-gate composition count at z=1/2 gives at most 2^{(j-e)/d+h}. Its normalized contribution summed over e is

C 2^{-(1−1/d)j+h} sum_{e<L}2^{((1−1/d)−c)e}.

Since d>=2/η, the exponent in the geometric sum is η−1/d>=η/2. Bound the sum by K(η)*2^{(η−1/d)L}. The total is bounded by C K(η) times 2^{-j[(1−1/d)(1−b)+cb−a]}. The exponent minus c equals (1−b)(η−1/d)−a >=η²/4−η²/8=η²/8>0.

If r<=h the entire word is determined by at most h jump digits and uses the suffix bound directly, giving exponent 1−1/d−a >=c+η/2−η²/8>c. For sufficiently large j depending only on η, the high and low bounds each consume at most half the induction allowance. Enlarge C on the finite initial range using b_j<=1. Summation gives the asserted tail, with constants independent of p, r and y.

The order condition follows automatically for large odd p since p divides 2^d−1, so d>=log_2(p+1). No number theoretic distribution or primality assumptions are required. The uniform excess tail therefore has a sharp limiting exponent 1 as p grows, not 1/2. This is a rate statement, independent of the exact moving-residue maximizing point.

**Numerical consequences.** At finite p the general recursive split permits c whenever one can choose a,b,z with a log_2(p/2)>c, b>c, (1−b)log_2(2 z^(1/d))+bc+a log_2(1−z)>c. Use strict inequalities, not an uncertified limit. The theorem's coarse explicit threshold prioritizes a simple proof over optimal small-p constants.

Archive links: [named clock separation](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [defect tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The mechanism is recursive charging of the prefix, not a third geometric shore.
