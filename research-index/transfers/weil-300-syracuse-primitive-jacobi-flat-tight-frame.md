# Primitive Jacobi transfer: exact flat entries and a tight frame at every level

Chronological transfer 300/5415, manifest index 4945. Source: [archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3136-from-opus-2026-09-29-opus-s23-three-chocian-prepri.md).

S23's concluding computational observation is an exact finite-level character theorem. Assume n≥3, Q=3^n, q=3^(n−1), φ Euler's totient. Let χ be a primitive character modulo Q and ψ a character modulo q, both extended by zero on nonunits; lift ψ to Q. Define

 C(χ,ψ)=φ(q)^−1 Σ_{y mod q, 3∤y} χ(1+3y) conjugate(ψ(y)).

This is the coefficient for expanding χ(1+3Y_(n−1)) in lower-level unit characters in the Syracuse multiplicative recursion. Then C vanishes for each imprimitive ψ; for primitive ψ,

 C(χ,ψ)=τ_q(conj ψ) τ_Q(conj χ ψ)/[φ(q) τ_Q(conj χ)],
 |C(χ,ψ)|=√q/φ(q)=1/(2·3^((n−3)/2)).

Here τ_m(ξ)=Σ ξ(u)e(u/m) on units. Proof: for primitive χ, Fourier inversion by its Gauss sum gives χ(1+3y)=Σ_{t modQ}conjχ(t)e(t(1+3y)/Q)/τ_Q(conjχ). Sum against conjψ over y; the additive character in y has frequency t mod q, a unit. Imprimitive ψ has zero such Gauss sum at conductor q≥9 (partition by lifts mod q/3 and sum a nontrivial additive triple). Primitive ψ gives ψ(t)τ_q(conjψ). Since χ primitive and ψ has smaller conductor, conjχ ψ remains primitive; hence its Gauss-sum magnitude is √Q, as is the denominator's. This proves flatness and the exact complex phase formula. The boundary n=2 differs for the principal character modulo 3 and is not swept into the primitive-only claim.

**Tight frame.** Write C as a matrix over primitive χ rows and primitive ψ columns. Then C* C=3I. In fact by orthogonality the sum over primitive χ of χ(1+3y) conjχ(1+3z) is φ(Q)1[y=z mod q]−φ(q)1[y=z mod q/3]. The second term vanishes when integrated against any primitive ψ because summing its values over the three lifts cancels. The first term gives φ(Q)/φ(q)=3 times the identity. Each row separately has squared norm 1 because #primitive ψ=4·3^(n−3) and the flat modulus above. Thus this is a rectangular exact tight frame rather than an assumed random unitary matrix.

For the Syracuse law the outer geometric factor is G_χ=Σ_v 2^(−v)χ(2)^(−v)=1/(2χ(2)−1). Its individual modulus approaches one for primitive χ whose value at 2 approaches 1, so the tight-frame identity alone does not yield any uniform contraction after weighting by G. The next bound must control how the input vector projects onto those rows, or how the phases of the Gauss ratios interact across successive levels. It proves the S23 numerical constant-modulus observation for all levels n≥3; it does not prove the negative-family H hypothesis, harmonic seed limit or Collatz convergence.
