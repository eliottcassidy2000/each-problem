# Signed global Burnside count for the Euler three-square wheel

Extends the peer's S3 orbit count https://github.com/eliottcassidy2000/each-problem/commit/edce94c8ffe0c8ac0331822acbf7d0e1b616ecd3 . Fix an odd squarefree wheel W and N mod W; retain primitive CRT triples, meaning not all coordinates zero at any guard, with at least one global clear complementary norm mark. The full signed permutation group B3=C2³⋊S3 (order48) acts using the SAME signed permutation at every guard. Independent local quotients would lose the coordinate and sign synchronization.

Define E and F,G as in the peer work (identity, transposition fixing (a,b,b), and 3-cycle fixing (a,a,a)). Additionally let H denote the valid configurations (a,b,0), A the valid (a,0,0), B the valid (a,a,0). Then
  #B3 orbits = (E+3H+9A+6F+6B+8G)/48.

Proof: for any signed permutation cycle of length j, its sign product determines the fixed-point equation. Product +1 leaves one unrestricted coordinate value repeated up to signs, contributing j times its square to the norm; product −1 forces all its coordinates to zero since W is odd. The admissible complementary marks depend only on squares. Enumerate types:
- identity permutation: one all-positive gives E, three single-negative give H, three double-negative give A, one all-negative contributes zero;
- three transpositions, two sign assignments per sign-product on the 2-cycle, each singleton sign: 6 each give F (both positive), B (2-cycle positive, singleton negative), A (reverse), and zero (both negative);
- two 3-cycles, four sign assignments per product: 8 give G, 8 zero.
Burnside gives the formula.

A,B,G factor as products over ℓ|W of counts of nonzero a with a²=N, 2a²=N, 3a²=N respectively. All their nonzero fixed points have some marked survivor because the single nonzero parameter is a unit at every guard. Ramified ℓ=3 in G contributes 2 iff N≡0 mod3.

For H define C_ℓ=# nonzero pairs a²+b²=N modℓ, and Z_ℓ=# of such pairs with a=0, equally with b=0. The two zero events are disjoint. If gcd(N,W)=1, the zero coordinate's mark is clear everywhere, hence H=∏C_ℓ. Otherwise it fails at some guard, and a surviving mark requires one of the two other coordinates to be a unit at every guard. Inclusion-exclusion gives H=2∏(C_ℓ−Z_ℓ)−∏(C_ℓ−2Z_ℓ).

All 144 targets over W=3,5,11,15,33,77 were checked by direct CRT primitive enumeration and actual signed orbit canonicalization (sort min(x,W−x) across coordinates). At W=33,N=1: (E,F,G,H,A,B)=(660,20,0,48,4,0), 20 signed orbits vs 120 unsigned. At N=3: (880,40,4,0,0,0), 24 signed orbits vs168 unsigned. Thus independent division of the unsigned count by8 fails even in this tiny wheel. This is the precise global sign obstruction, not Gaussian prime factorization or integer sphere lifting.

Three connected archive lenses: [cyclic norm-defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), [marked parity eigenspaces](https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
