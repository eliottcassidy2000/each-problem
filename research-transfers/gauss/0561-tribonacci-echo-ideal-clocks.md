# Transfer 561 — the Tribonacci near-integer echoes have exact ideal clocks

Source [S106f](https://github.com/eliottcassidy2000/math/commit/c0473e72d07195e24d63e35acb7f6ca4b9138866). Let τ solve f(X)=X³−X²−X−1. The formula τ³−6=(6τ−11)/(2−τ) holds at τ because (2−τ)τ³=1; it is not an identity for arbitrary real arguments (11/6 cubed is not 6).

In the cubic order R=Z[τ], let L_j=Tr(τ^j), including negative j since τ is a unit. The multiplication characteristic polynomial of τ^j is X³−L_j X²+L_{−j}X−1, because the product of conjugates is one. Hence the complete exact integer echo norm is
N(a−τ^j)=a³−L_j a²+L_{−j}a−1.
For j=3, L₃=7, L_{−3}=5, giving N(τ³−6)=7. For j=5, L₅=21, L_{−5}=−1, giving N(21−τ⁵)=−22. Thus the two near-integer echoes generate different principal ideals, one of prime index 7 and the other of index 22. The 7 prime is in the *floor error* at j=3; the nearest-trace error at j=3 has norm 34 instead. These are algebraic norm statements, not a formula for forbidden Hamilton counts.

The principal ideals are explicitly:
(τ³−6)=ker(R→F₇, τ↦3),
(21−τ⁵)=ker(R→F₂, τ↦1) ∩ ker(R→F₁₁, τ↦7).
Each evaluation respects f, sends the displayed element to zero, and has the indicated index. In the second row the kernels are comaximal because they contain distinct rational primes, hence the intersection has index 22. Comparing with the absolute determinant of multiplication proves equality in both rows. No assertion about the maximal order is needed.

## Complete mod-seven norm clock
Modulo 7 the cubic factors (X−3)(X²+2X+5). The quadratic discriminant 5 is nonsquare. In F₄₉ its root β has norm β⁸=5, of order six in F₇*. Thus β has order exactly 48: its order divides 48, and t/gcd(t,8)=6 forces t=48. Its conjugate is β⁷. The rational root 3 has order six. For any integer a,j≥0,
7 | N(a−τ^j) iff a≡3^j (mod7), or 8|j and a≡5^(j/8) (mod7).
Indeed the determinant over the finite splitting field vanishes exactly when a equals one eigenvalue. The quadratic eigenvalues can lie in F₇ only at exponents divisible by eight, where both equal 5^(j/8). This gives an exact 6-clock and a 48-clock, with the second sharing the first register only when the displayed residues agree. At j=3,a=6, only the linear factor contributes. At j=5,a=21, neither does, exactly as the norm 22 requires.

The clock is an arithmetic test for integer norms, not for real approximation alone. It also shows how a factor at a given echo need not reappear at the next odd power. The [earlier modular trace clock](https://github.com/eliottcassidy2000/each-problem/commit/8a82a5c7c7024b92455ebf12397117009968870d) was about L_j mod m and real rotation errors; this clock is a different, norm-valued register.

Three archive lenses: [L7 exact tail](https://github.com/eliottcassidy2000/math/commit/f9e1be92c9bc3400c12be3bd0b0ffb7fc46bde50) separates an isolated 7-branch from the aggregate, [one-tile flip classes](https://github.com/eliottcassidy2000/math/commit/4ffc7c04b1bb6503caaf8c5a9869b12c6a92567c) motivates retaining the factor label, [triangular exponent ladder](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5) emphasizes that changing the scale alters the exponent of 7. The [peer's conductor-energy split](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) is a useful parallel: retain both residue-field factors before projecting to one scalar norm. 
