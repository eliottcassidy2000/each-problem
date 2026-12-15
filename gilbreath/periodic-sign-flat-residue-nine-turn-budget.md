# Mixed periodic signs: a one-third square-root saving in the residue packet

Assume an odd prime q, consecutive prime labels beyond q, a constant nonzero residue for the absolute first difference of successive half-gaps, and strict first-fold signs that follow a mixed period of length q. Then the packet contains at most
```
q² − (1/3 + o(1)) q^(3/2)
```
input primes. More explicitly, with t the first zero index of the extended normalized residue recurrence and n=q−1−floor(t/q), we get **q−5≤9n²+3n**. This sharpens the [phase-turn estimate](https://github.com/eliottcassidy2000/math/blob/6ed2c81f7364de9b8feb41f52bd8106b99be0246/research/gilbreath-mixed-periodic-sign-phase-turn-bound.md), in the same highly restricted sign class. It does not give a sign constraint for the prime array.

## Geometry of turns

Keep Tate's notation A_j=B_q+Cj and k_j in an interval of n+1 integer zero blocks at the nonexceptional phases, with C nonzero. For successive increments a,b at a legal triple,
```
A_j (b−a) + 2Cb = −σ_j,   σ_j∈{−1,1}.
```
Assume 2n<q; otherwise the bound is immediate. Every nonstraight pair (a,b), with sign specified, determines at most one phase. But not every pair in the increment square is possible. The diameter of {0,a,a+b} must be at most n. In the same-sign quadrants this means |a|+|b|≤n, whereas the two strictly opposite-sign quadrants contribute n² each. Including axes exactly once, the number of geometrically possible pairs is
```
(n+1)(n+2)−1+2n² = 3n²+3n+1.
```
Exactly 2floor(n/2)+1 of these are equal pairs. The number of nonstraight triples is at most 6n²+6n−4floor(n/2).

## A turn entering a straight run has only one available sign

There are at most two straight increments s, satisfying 2Cs=±1 mod q. Each is nonzero. If a turn (a,s) uses the very same sign as a straight triple with step s, the identity forces A_j(s−a)=0. This is impossible at a legal turn since A_j≠0 and 0<|s−a|≤2n<q. Thus only the opposite sign can enter the straight run. For each specified a and s, there is at most **one** such entry phase.

Bound the length of a straight run by also keeping its entry position. Reflect the block-index interval if necessary, so the straight increment s is positive and the incoming increment a has been reflected with it. If the run has L consecutive s increments, they start after the a increment, at height at least max(a,0) above the bottom of the available interval. Hence Ls≤n−max(a,0), and the run contributes at most max(0,n−max(a,0)−1) straight triples. Summing over a=−n,…,n gives at most (3n²−3n)/2 per choice of signed straight increment when n≥1. This upper bound even allows a=s, so it does not rely on exclusions at the ends of runs. At most two straight runs can start without an incoming turn, one per contiguous phase segment; they contribute at most 2(n−1) in total.

Thus straight triples contribute at most 3n²−n−2 for n≥1. Adding the turn bound gives at most 9n²+3n (using parity to bound the floor term). For n=0 all legal increments are zero, so no legal triple is possible. At least q−5 triples are legal, hence the claimed inequality. Finally t≤q²−qn−1 gives the asymptotic saving. The old [periodic discriminant reduction](https://github.com/eliottcassidy2000/math/blob/38822fed9d8858ff752229e6019fd49965111af2/research/gilbreath_periodic_sign_flat_residue_discriminant_test.md) supplies the residue model; the [ternary sign atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-mod3-majority-sign-wheel.md) explains why signs cannot be discarded in passing back to primes.

The new count uses compatibility of adjacent increments and the forced sign of a turn entering a straight run. It still does not use global ordering of the turn phases.

## Negation quotient: improved constant √2/3

The previous count overcounts by an additional factor two **at the very same phase**. For the turn identity, (a,b,σ) and (−a,−b,−σ) give the same A_j: both numerator and denominator in A_j=(−σ−2Cb)/(b−a) change sign. Consequently at most one representative of each paired orbit can occur as a turn. This cuts the nonstraight bound to 3n²+3n−2floor(n/2).

The same involution pairs incoming (a,s) for a positive straight increment with (−a,−s) for the negative one. The forced opposite entry sign is also reversed, so the two possible entries lie at the same phase; at most one can occur. Their available-height length bounds are identical after reflection. Thus the weighted sum over all straight runs with an incoming turn is at most (3n²−3n)/2, counted once rather than twice. The at most two initially straight segments are unchanged and still cost at most 2(n−1).

Adding the two bounds, and keeping the n=0 observation, proves the stronger finite statement
```
q−5 ≤ (9n²+5n)/2.
```
The resulting loss is at least (√2/3+o(1))q^(3/2). Negation here identifies *potential entries into one named phase*, not prime sequences or their full comparison words. The proof still does not exploit the global order among different phases. Independent concurrent work by [Neményi](https://github.com/eliottcassidy2000/math/blob/02b3a89f49ebda32e597b2949908087a223270c6/research/nemenyi_gilbreath_mixed_periodic_sign_one_third_and_q23_ceilings.md) reaches the one-third constant above and adds the finite residue and prime checks.
