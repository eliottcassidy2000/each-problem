# Ordered nonabelian voltages are visible at the actual mod-9 cycle-pack coefficient

Source: [Frattini cutoff and noncommutative voltage evaluator](https://app.slack.com/archives/C0CR5PHT4LR/p1798877082131309), [subgroup dimensions and fixed-pack filtration](https://app.slack.com/archives/C0CR5PHT4LR/p1798876988836259). The example tests an actual aggregate low digit, not just two different marked words.

Let G=Heis(F_3) times C_3, order 81. Coordinates (x,y,z,w) in F_3, product (x+x',y+y',z+z'+xy',w+w'). Every nonidentity element has order 3, and the commutator group is the central z-line. Define a Cayley tournament by g->g s for nonzero s whose first nonzero coordinate in order (w,x,y,z) is 1. Negation of the first nonzero coordinate under inversion guarantees a skew connection set, so this is a genuine tournament.

The thirteen index-three subgroups H are kernels of ax+by+cw, with first nonzero coefficient 1. Four (c=0) are abelian and nine (c!=0) are nonabelian isomorphic to Heis(F_3). Their fixed-polynomial evaluator has just three quotient vertices. Because the quotient is odd and the group is odd, an odd-cycle pack there can only be a bank of loops or a single directed triangle. For each quotient arrow i->j retain all h in H with r_i^(-1) h r_j in the connection set (r_i chosen in the coset indexed i). On a quotient cycle the voltage is the ORDERED product of h's and gives exponent |H|/ord(product). This is exact: a fixed pack is an equivariant partial permutation of physical vertices, and orbit lengths follow the order of the right translation along its lifted cycle.

For comparison define the deliberately incorrect "abelianized" evaluator that keeps the marked edge bank and original fiber size but replaces the order of product by its order in H/[H,H]. For nonabelian H this erroneously treats the nonzero central voltages as identities. We do not interpret the extra monomials as actual packs.

The index-three fixed-polynomial inclusion-exclusion is exact modulo 9: all orbits of size >=9 vanish, any two distinct index-three subgroups generate G, and hence
I(z) = sum_H F_H(z) - 12 F_G(z) (mod 9).
For the full group F_G=1+40 z^27; the abelianized bank instead gives 1+39 z^27+z^81. Thus the latter changes the full-group z^27 coefficient by -1.

## Exact replay on all thirteen subgroups

Coefficient [z^27] of each bank:

H | actual subgroup type | ordered | abelianized
---|---|---:|---:
001 | nonabelian | 2926 | 3918
010 | abelian | 2386 | 2386
011 | nonabelian | 2386 | 2298
012 | nonabelian | 2386 | 2298
100 | abelian | 2440 | 2440
101 | nonabelian | 2440 | 2460
102 | nonabelian | 2440 | 2460
110 | abelian | 2386 | 2386
111 | nonabelian | 2386 | 2298
112 | nonabelian | 2386 | 2298
120 | abelian | 2386 | 2386
121 | nonabelian | 2386 | 2298
122 | nonabelian | 2386 | 2298

The aggregate ordered coefficient is 31240 = 1 mod 9, whereas the abelianized evaluator gives 31756 = 4 mod 9. In particular the z^27 coefficient is in the genuine feasible range (27 disjoint directed triangles on 81 vertices); the wrong low digit is not just an illegal out-of-range monomial.

Details of the check: enumerate all 81 elements by four ternary digits; inverse is g^2; for each H select the lexicographically first representative of each of its three fibers, and build each of nine voltage lists by the formula above. Multiply the three loop polynomials (including option to skip a vertex), then add the ordered products from each of the two rooted quotient triangles 0->1->2->0 and 0->2->1->0 (the starting vertex is fixed, so no rotational overcount). This requires only subgroup banks of size 27 and no enormous 81-site pack enumeration. Correct orders are 1 for identity and 3 otherwise; incorrect orders also assign 1 to the two nonzero central elements for the nine nonabelian banks. Abelian H banks are unchanged.

The marked obstruction is visible already at H=ker(w): all positive quotient edges allow all voltages. Choose x=(1,0,0,0), y=(0,1,0,0), t=(xy)^(-1). One triangle word x,y,t multiplies to e; the reordered word y,x,t multiplies to a nontrivial central commutator. The first lift has 27 cycles, the second only 9, whereas the abelianized words both predict 27. The aggregate test above demonstrates that the defect survives the actual mod-9 inclusion-exclusion.

## Archive lenses
- [Paley27 phase budgets](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c): identical coarse phase registers can fail under composition.
- [Kummer proper-face gluing](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): locally equal reads miss a central joint datum.
- [Dyadic carry budget](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d): the missing correction must be checked on literal marked products, not an averaged valuation.

This is an exact finite nonabelian tournament voltage example; no unrestricted Chan-Pak, Collatz, or spectral result follows.
