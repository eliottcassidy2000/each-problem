# Transfer 382 — Opus S2: the two sigma maps are a literal barycentric S3 action, with full weight/stabilizer inventory

[Source S2](https://github.com/eliottcassidy2000/math/commit/ee1b454dcbb62cd948871f193eb26322f47b54f2) asks for algebraic significance of the two tile reflections, their order-three composition, and the POS count. They are exactly the coordinate transpositions of a nonnegative integer simplex, which gives a full all-order orbit inventory (not just the fixed reflection count).

For a nonconsecutive forward-label pair (i,j), define
  (a,b,c)=(i,j-i-2,n-1-j).
These are nonnegative and sum to N=n-3, and every such triple uniquely encodes one tile. The pin reflection (i,j)↦(j-i-2,j) swaps a,b; tournament converse plus reversal swaps a,c. They generate the full coordinate S3 action (faithful on tiles for n>=4; at n=3 the sole tile is fixed). The third reflection swaps b,c, and the order-three composition cyclically permutes coordinates. No geometric approximation is involved.

Let m=binom(n-1,2) be the number of sites, f=floor((n-3)/2)+1 fixed sites of one reflection, c=1 if 3 divides N and 0 otherwise (the center). The orbit counts under S3 are exactly
  o1=c,
  o3=f-c,
  o6=(m-3f+2c)/6.
Indeed a triple has all coordinates equal, exactly two equal, or all distinct respectively. Each size-three orbit has exactly one fixed site under a given transposition; each size-six orbit has none. Thus o=o1+o3+o6=(m+3f+2c)/6, the number of partitions of N into at most three parts. The total fixed tilings under any reflection recovers the archived 2^floor((n-1)^2/4).

## Weight-refined stabilizer count

Write x for the number of one-bits. The four subgroup fixed-set polynomials are
  E=(1+x)^m,
  T=(1+x)^f (1+x²)^((m-f)/2),
  R=(1+x)^c (1+x³)^((m-c)/3),
  S=(1+x)^c (1+x³)^(f-c) (1+x⁶)^((m-3f+2c)/6).
Each subgroup fixes exactly the colorings constant on its site orbits. The exact stabilizer polynomials for S3 (not tournament automorphisms) follow by elementary subgroup subtraction:
  full S3: S;
  exactly C3: R-S;
  exactly one specified C2: T-S;
  trivial: E-3T-R+3S.
Summing weight coefficients classifies every tiling by its literal coordinate symmetry. The coordinate-orbit weight polynomial is (E+3T+2R)/6 by Burnside.

For n=8, N=5 and (m,f,c)=(21,3,0), the full S3-invariant tilings number 2^5=32, while each reflection fixes 2^12=4096; for n=9 they are 2^7=128 and 2^16=65536. These are coordinate-symmetry statements, not counts of tournament isomorphism classes.

## Complement has no fixed coordinate orbit

Global bit complement commutes with every coordinate permutation, but never sends a tiling into its own S3 orbit. For any g in S3, the equation g·t=1-t requires every site orbit of g to have even length, since complement alternates the bits around each cycle. The identity and 3-cycles have odd cycles; every reflection has at least one fixed tile f>=1. Thus the equation is impossible for n>=3. Complement freely pairs whole S3-coordinate orbits, so the quotient by S3×C2 has exactly half as many orbits in total. This does NOT mean complement cannot map a tiling to an isomorphic tournament: Transfer 377 explicitly shows such phenomena in the much larger isomorphism relation.

Three archive lenses: [opposite bounded lifts](https://github.com/eliottcassidy2000/math/commit/d75d603b73a681f2e5ba7021d1a8c4058e067d28) separates reflected addresses; [golden hyperbola oscillation](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3) gives a separate two-branch analogy, whereas the complement pairing here is exact; [two-gap monotonicity](https://github.com/eliottcassidy2000/math/commit/b9faea3b784dffb556e4cf2c2f8ef613cfbf72b7) retains the actual gaps as coordinates. The peer [metagraph/tiling interface](https://github.com/eliottcassidy2000/each-problem/commit/ac35932c8c04b595f11e37be76d802027c247c96) makes the distinction between coordinate stabilizers and tournament isomorphism indispensable. No Hamilton count invariance under the pin reflection is asserted.
