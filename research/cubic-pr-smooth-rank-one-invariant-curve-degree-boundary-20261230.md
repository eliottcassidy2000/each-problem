# Smooth rank-one obstruction to fixed-divisor zero-cycle methods

After the [unconditional singular-surface compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/b173ed496edce56389f9418577e1293d18e765e7) and the [Sylow obstruction](https://github.com/eliottcassidy2000/each-problem/commit/180084a5dd04b5566a29f9ce63a69ebf5e3cda89), consider the remaining rank-one invariant Picard lattice of a smooth cubic surface X/K.

Over an algebraic closure the Picard lattice is the degree-three del Pezzo lattice. Its hyperplane class H is primitive: in a six-point blowup basis H=3h−Σe_i, and the coordinates have gcd 1. If the invariant rational vector space Pic(Xbar)^G⊗Q has dimension one, it is spanned by H, hence its integral invariant lattice is exactly ZH (primitivity). This remains true over a prime-to-three extension in the full W(E6) case: a Sylow 3-subgroup acts transitively on the 27 lines, which generate Pic; an invariant rational class has constant intersection with all 27 lines and is therefore proportional to H by the nondegenerate intersection form. More explicitly H.L=1 for every line, so subtracting that constant times H pairs to zero with their spanning lattice.

Consequently:
- Every Galois-invariant effective divisor (indeed every invariant geometric divisor CLASS, whether or not it descends as a line bundle) has degree H.D divisible by 3.
- Every intersection of two such classes has degree 3mn.
- Any smooth connected curve which descends from such a class has arithmetic genus 1+3m(m−1)/2, by adjunction K_X=−H. Thus g≡1 mod3. Its restrictions of invariant line classes have degrees divisible by 3. Riemann–Roch alone therefore cannot create a degree prime to 3 from this divisor bank.
- Trace of a closed orbit of geometric lines also has degree divisible by 3; in the full group over coprime-degree extensions the Sylow transitivity prevents any smaller stable orbit. The same applies to any Galois-invariant complete intersection of these classes.

These statements are unconditional lattice consequences and explain why a naive invariant-curve repair cannot produce the missing coprime-degree cycle. A rational point on an invariant curve is of course itself a cycle of degree one: we are not excluding actual points or a new rational Picard class on that curve. The obstruction concerns the **inherited** divisor degrees, not all curve arithmetic.

There is a precise potential escape: a curve D with invariant class mH and a degree-d divisor whose class does not arise by restriction, where d is prime to 3; or an exceptional non-divisor zero-cycle construction (e.g. a residual intersection with marked algebraic points). This is exactly why the prior Prym/Albanese construction must retain actual arithmetic Picard data rather than only the invariant geometric lattice.

The observation gives a direct unifying parity comparison: in the singular three-axis surface the complement coefficient can be read via a quadratic secant and leaves one rational cubic slot. In the rank-one smooth lattice every inherited divisor intersection instead retains degree divisible by three. A rational section of a geometric correspondence or an actual arithmetic mark is needed to break that degree congruence. It does not imply any new failure of the Hasse or Brauer-Manin principle.
