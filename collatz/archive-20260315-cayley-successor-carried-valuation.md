# Successor and multiplication share the Cayley chart but preserve different reads

Source: [S116i5](https://github.com/eliottcassidy2000/math/commit/346eabc8b1df2d53f2e0ecb2dfc89613cc431126). Uniformly encode n≥0 by x_n=(n−1)/(n+1). Then x_(n+1)=(x_n+1)/(3−x_n), obtained by conjugating translation by Q. Its n-step iterate, allowing any nonnegative integer k, is
`x_(n+k) = ((2−k)x_n+k)/((2+k)−k x_n).`
The matrix of the one-step map is [[1,1],[-1,3]], with repeated eigenvalue 2 and one Jordan direction; projectively it is parabolic and has one fixed point (+1). In contrast multiplying by b>0 becomes x_b⊕x, with two fixed points ±1 when b≠1; the two operations cannot be projectively conjugate because their numbers of fixed points differ. Nevertheless they are exact rational maps on the same chart.

The positive half-log shift of a successor is (1/2)log(1+1/n), and its exact discrete dyadic carry is the change v₂(n+1)−v₂(n). It is −v₂(n) if n is even, and equals the number of trailing ones of n if n is odd. For odd n, the odd Cayley coordinate a=(n−1)/2 makes this loss explicit: n+1=2(a+1), so v₂(n+1)=1+v₂(a+1). Thus the half-log move shrinks uniformly while the valuation jump can be arbitrarily large. Actual Collatz branch control needs that second register, not just a comparison of sizes.

These are concrete distinctions between the two semigroup operations. Neither a formal-group isomorphism nor an adjacent-pair encoding makes a specific odd integer unreachable in the scalar chart.
