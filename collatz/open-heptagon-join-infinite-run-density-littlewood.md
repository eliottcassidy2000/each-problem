# From the open heptagon join to an infinite family of fresh Collatz seams

Inspired by the [heptagon ternary isometry](https://github.com/eliottcassidy2000/each-problem/commit/f230c86a5fbefe1a63b238d39f2cc890927e6f62), [actual height barcode](https://github.com/eliottcassidy2000/proven-conjectures/commit/6252f5eafa71879e010bffcead6bb2298d7e3fe4), and Fermat's [shortest open-heptagon classification](https://github.com/eliottcassidy2000/each-problem/commit/99dac9bb67e32149e06ba25420389c4ea58a23d2), where 79→119→179→269→404→202→101←67. This exact one-reverse-edge join is not a global descent theorem.

Let r≥1 and s≥3 odd. Start at x=2^(r+1)m−1, with m>0 and
[
v_2(3^{r+1}m-1)=s-1.
]
This is one odd residue class m modulo 2^s, so x is one class modulo 2^(r+s+1). The next r accelerated odd steps all have exponent1; their values are x_j=3^j 2^(r+1−j)m−1. At y=x_r the next exact exponent is s, and the odd terminal value is z=(3^(r+1)m−1)/2^(s−1). The last forward block consists of one odd shortcut step followed by s−1 halvings.

Since s is odd, z≡2 mod3, and there is a legal inverse exponent-one ancestor u=(2z−1)/3. It is distinct from the previous odd y because s≥3. Put λ=3^r/2^(r+s−1). Then
[
z=(3/2)λ(x+1)-2^{1-s},\qquad
u=λ(x+1)-(1+2^{2-s})/3.
]
Consequently **2/3<λ<1** is the exact asymptotic interval where this is an open fresh join to a smaller start: all forward shortcut heights through z are above x, but u<x for sufficiently large x in the residue class (explicitly x+1>(2−2^{2-s})/[3(1−λ)]). The first r forward steps ascend strictly; the remaining halving run never goes below z. Conversely if λ<2/3 the terminal height drops below x for all sufficiently large x; if λ>1 then u>x for all sufficiently large x. The endpoints are impossible by unique factorization for r≥1. Thus no asymptotic equality cases were suppressed.

Here z mod9 is −2^{−(s−1)}, since r+1≥2. It equals 8,2,5 for s≡1,3,5 mod6 respectively. Hence u is a unit modulo3 exactly when s≢5 mod6. The nonunit case still gives an actual positive predecessor but is outside the unit-only cursor. Independently, m modulo9 may be chosen so x is any desired class mod9 by CRT. That includes x≡1,4,5,7 mod9, the actual local cursor births (unit, no smaller unit k1 child). These join witnesses therefore delete concrete candidates for immortal labels, not just a uniform random phase.

## Infinite length law, including the heptagon voltage

Write α=log₂(3/2), irrational. The λ interval is precisely rα<s−1<(r+1)α. Its width α<1 allows at most one s for each r. Irrational rotation equidistribution modulo6 shows the admissible run lengths r for which s−1 has residue0 or2 mod6 have natural density 2α/6=α/3 among positive integers. (Discarding finitely many small s makes no difference.) With nonunit ancestors allowed, just odd s, the density is α/2. For each accepted r there are infinitely many actual starts and all four birth residue classes occur.

In the signed heptagon lift assigning voltage 7−4k to an accelerated forward edge of exponent k (equivalently the modulo-seven physical shortcut clock with step voltage −4), followed by the reversed exponent-one edge, the total voltage is 7r−4(r+s−1), which is 0 modulo7 iff r+s−1≡0 mod7. This condition is distinct from unsigned path length r+s+1≡0 mod7 or a uniform +1 per cursor edge clock. Fix r mod7. The simultaneous unit conditions give two residues for s−1 mod42 by CRT, so equidistribution of rα modulo42 on each residue class of r mod7 gives density 2α/42=α/21 for actual unit fresh joins closing the signed phase. It is a density of *run lengths*, not of all starting integers, and does not claim the corresponding joins themselves are closed cycles.

The smallest unsigned seven-edge example is Fermat's r=s=3, x=79 (x class79 mod128, m=5). This theorem extends that exact geometry across unbounded lengths. Branches not of this form, even terminal exponents, and negative-cycle shadows requiring much longer fresh witnesses remain outside it.

Independent Fermat audit confirmed the formulae, residue and threshold, and both equidistribution densities; his short-word classification is a separate stronger finite result.