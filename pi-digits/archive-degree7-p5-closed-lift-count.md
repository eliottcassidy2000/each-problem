# A closed count for the degree-seven mod-25 arc sector

[Small-prime arc bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md) enumerates 483 anchored phases at p=5. The enumeration can be replaced by a single additive check, which extends to any prime in the top-but-one degree sector.

For primes p and reduced polynomial degree at most p−2, the p values of a function on F_p satisfy exactly one linear equation: their sum is zero. Indeed summing powers of degree <p−1 gives zero, and the polynomial space has dimension p−1, the dimension of this hyperplane. Anchoring at zero removes that coordinate. If each residue a has L(a) lifts in the prescribed alphabet, then the number of anchored lifts is the coefficient of the identity in (Σ_a L(a)[a])^(p−1) in the additive group ring of F_p, with the anchor fixed as one specified zero. Under the degree-seven mod-25 conditions, each lift is allowed exactly when its reduced function has degree at most three, so the group-ring criterion counts the literal tapes.

At p=5 the allowed numerators −3,…,3 give L(a)=1+1[a∈{2,3}]. Write J=Σ_a[a] and D=[2]+[3]. Since J²=5J and JD=2J,

    (J+D)^4 = ((7^4−2^4)/5)J+D^4.

The identity coefficient in D^4 is six: the sum of four chosen residues is 8+k with k the number of 3s, so k=2 uniquely. The exact answer is 477+6=483. More generally at modulus p² and cyclic period p, the same group-ring count applies at Newton degree 2p−3 by the source's period-p difference relation.

This connects the [moving-coset convolution](https://github.com/eliottcassidy2000/each-problem/blob/main/pi-digits/archive-coset-punctured-radix-convolution.md) to the [top-digit alphabet entry test](https://github.com/eliottcassidy2000/each-problem/blob/main/pi-digits/archive-top-digit-restricted-alphabet-entry.md): the constant background and the two exceptional lifts stay separate. The computation is about one primary bank, not a new constraint on π.
