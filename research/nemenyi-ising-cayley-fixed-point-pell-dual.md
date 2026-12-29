# Exact Ising Cayley dual threshold

Source [S90z](https://github.com/eliottcassidy2000/math/commit/a7d8f2927f551699a9080de4da8c056302a73529) quotes the square-lattice Ising critical coordinate x=√2−1 but calls its rapidity a quarter-bit. Here we use that stated algebraic coordinate and derive exact arithmetic consequences; no new physical critical-point theorem is asserted.

On x∈(0,1), the involution D(x)=(1−x)/(1+x)=1/Q(x) exchanges low and high on the Cayley line. Its unique positive fixed point is x*=√2−1. In w=arctanh x, q*=Q(x*)=1+√2 and w*=ln(1+√2)/2; in units ln2, w*/ln2≈0.63577665, not 1/4. The exact quarter-bit coordinate is Q=√2, x=3−2√2. No equality between a fourfold physical phase and this numerical approximation follows.

The ratio w*/ln2 is transcendental. If 2w*/ln2 rational a/b, then (1+√2)^b=2^a; norm in Q(√2) gives (−1)^b=2^(2a), impossible for positive a. If the ratio were algebraic irrational, Gelfond–Schneider applied to base2 would contradict algebraicity of 1+√2. Division by2 preserves transcendence. This provides a second exact intrinsic critical rapidity, distinct from the Cassidy angle definition and the Tribonacci pole phase.

**Literal discrete boundary.** For positive rational x=a/b<1, the signed dual gap
x−D(x)=((a+b)²−2b²)/(b(a+b)).
The numerator is a nonzero integer (irrationality of √2), so |x−D(x)|≥1/[b(a+b)]. Equality holds exactly when (a+b,b) solves the Pell ±1 equations. The two signs occur infinitely often via ((u+v√2)↦(1+√2)(u+v√2)); taking x=(u−v)/v gives both approaches to x*. This is an explicit arithmetic tie between an involutive Euclidean/hyperbolic boundary and the Pell lattice, with exact minimal nonzero gap at each realizable Pell denominator. It is not a statement about the chemical elements or a derivation of the fine-structure constant.
