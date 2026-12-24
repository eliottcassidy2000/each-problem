# Historical transfer 485–487: what trace doubling forgets

Pinned roots [S116n21: coloring/flow spectrum](https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99), [S116n22: eigenvectors and doubling](https://github.com/eliottcassidy2000/math/commit/7a84521cb023192a10b420d1c0a0e8255c7d7ed6), [S116n23: proof protocols and feedback](https://github.com/eliottcassidy2000/math/commit/1e8007f01470a25805aa0c13c3cbe0e7de3f98df). Previous [482–484](https://github.com/eliottcassidy2000/each-problem/commit/27643eb204ee1ac2f0b4ea6a6332afac9dbeebe6). Next manifest index 488.

## Literal split, inert, and repeated-root transfer

Over an odd prime field let C_a=[[a,-1],[1,0]], of determinant one. Its characteristic polynomial X²−aX+1 has split, irreducible, or repeated root according to whether a²−4 is a nonzero square, nonsquare, or zero. These are field-dependent diagnostics, not real dynamical stability or the splitting law of one fixed global ring. For example at p=7, a=1,0,2 exhibit the three cases.

Consider successive squares of C_a, and the scalar trace iteration x→x²−2 given by Cayley–Hamilton. When the roots are distinct, write them as λ and λ^-1. The order of λ divides p−1 in the split case and p+1 in the irreducible case, since Frobenius sends λ to λ^-1 in the latter. Write ord(λ)=2^s m with m odd. The **exact** preperiod is s for both the matrix and its trace, and the matrix and trace periods are respectively

    ord_m(2) and min{r>=1 : 2^r=±1 mod m},

both interpreted as one when m=1. Indeed trace equality for two units u,v is equivalent to {u,u^-1}={v,v^-1} by the monic quadratic, so it identifies the eigenvalue with its reciprocal and nothing more. For i<j, the difference 2^j±2^i has valuation exactly i at 2. No trace or matrix repetition can start at i<s. Once i>=s, the sole remaining modulus is m.

At a=±2 the companion is not scalar. Write C_a=λ(I+N), with λ=±1, N≠0 and N²=0. At k iterations its scalar is λ^(2^k), and its nilpotent coefficient is 2^k. The trace is fixed at 2 after at most one step, yet the matrix period after that is **ord_p(2)**, not one. Thus the trace can lose an entire unipotent clock. This is complementary to the [peer’s two-trace golden norm-one reader](https://github.com/eliottcassidy2000/each-problem/commit/4b64b5e5f7261a040bb17dd86b120327e4a3032b): observing successive *doubling traces* cannot solve the repeated-root case, since those traces are deterministic functions of the first. Direct finite iteration checked 326 pairs (p,a) over the odd primes 3 through 47.

## Guardrails for the neighboring analogies

- A proper two-edge coloring does not exist for any cubic graph: three incident edges require distinct colors. A perfect matching selects one port per vertex, not a proper edge coloring with two colors. For instance the Petersen complement of a perfect matching consists of two odd pentagons. To complete any matching to a three-edge coloring, its complementary 2-factor must have only even cycles, each of which may be alternated independently. This is the literally relevant obstruction to the S116n21 analogy, and it agrees with the port distinction in transfer 482–484.
- As checked there, the elementary identification of the three colors uses nonzero F₂² flow values, not Z/3 flow. No assertion about general 5-flows or cubic graph conjectures is needed here.
- The S116n23 “feedback” analogy is exact for the trace computation, not for convergence of its source dynamics. For example C_2^k=I+kN over the integers, so its bounded trace is compatible with unbounded matrix entries, whereas scalar I has exactly the same trace trajectory and is stationary. An observation protocol needs the literal retained port or it cannot witness stability.

The shared mechanism is a precisely described quotient: the matching forgets the parity of its complementary cycles, and trace forgets Jordan shear. Neither loss is explained by counting how many metaphorical types are present.
