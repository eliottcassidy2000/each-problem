# S147: exact asymptotic triangle density, primitive split and the square boundary

**Proved asymptotics with O(n) error.** Let G_n have vertices 1,...,n, joining distinct vertices whose sum is a square. Write T(n) for its number of unordered triangles. From the historical [S147 root triple parameterization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/tripartitions/RESULTS.md) and [edge family count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/EDGE_FAMILIES.md) we derive a new explicit continuous-discrete law:
`T(n) = κ n^(3/2) + O(n)`,
`κ = (sqrt(2)/3) log 2 − (1/3) atanh(1/sqrt(2)) = 0.03296151881633477...`.

## Counting region and parity

The ordered triangle is uniquely encoded by three positive integer roots a<b<c, with a²+b²>c², a+b+c even, and b²+c²−a²≤2n. Its vertices are (a²+b²−c²)/2, (a²+c²−b²)/2, (b²+c²−a²)/2. Scale roots by sqrt(n). The limiting region D consists of 0<a<b<c, a²+b²>c² and b²+c²−a²≤2. It is bounded (c<sqrt(2)) and its boundary is a finite collection of smooth surfaces away from lower-dimensional intersections. Each fixed congruence class in roots modulo a fixed m has lattice point asymptotic Vol(D) n^(3/2)/m³ + O_m(n).

Elementary error proof: for given a,b the allowed c occupy one interval from b to min(sqrt(a²+b²),sqrt(2n+a²−b²)); strict endpoints alter the count by at most one. The interval length clipped below at zero is monotone increasing in a and decreasing in b inside a<b. Indeed each square-root upper bound minus b has those monotonicities. The triangular cutoff a<b can be handled by one-dimensional sums in a for each b. A grid Riemann sum in each coordinate has error bounded by step size times the maximum total variation on the slice; for fixed a the cutoff b>a introduces only one jump. The scaled domain and function are bounded, hence the error in scaled area approximations is O_m(1/sqrt(n)); the integer interval count has O(n) accumulated endpoint error as there are O(n) root pairs. Multiplication by n^(3/2) proves the asserted lattice estimate. This argument applies with arbitrary real n≥1 and also with no parity restriction. Exactly half the mod-2 root classes satisfy the parity condition.

## Exact volume

Write a=cu, b=cv, with Jacobian c² and 1/sqrt(2)<v<1, sqrt(1−v²)<u<v. The bound on c is sqrt(2/(1+v²−u²)). Therefore
`Vol(D)=(2sqrt(2)/3) ∫_(1/sqrt(2))^1 ∫_sqrt(1−v²)^v (1+v²−u²)^(-3/2) du dv`.
The inner primitive is u/[(1+v²)sqrt(1+v²−u²)], so the integral reduces to
`J= ∫ [v/(1+v²) − sqrt(1−v²)/(sqrt(2) v (1+v²))] dv`
over v from 1/sqrt(2) to 1. Substitution w=sqrt(1−v²) gives the second term as 1/sqrt(2) times the integral of w²/[(1−w²)(2−w²)] from 0 to 1/sqrt(2). Its partial fractions are 1/(1−w²)−2/(2−w²). Thus
`J= (1/2)log(4/3) − (1/sqrt(2))atanh(1/sqrt(2)) + atanh(1/2) = log 2 − (1/sqrt(2))atanh(1/sqrt(2))`.
Vol(D)=(2sqrt(2)/3)J, and the parity factor 1/2 gives κ.

## Primitive roots and three parity sectors

Call a triangle primitive if gcd(a,b,c)=1 (this is a root predicate, not gcd of vertex labels). Such a triangle must have exactly two odd roots and one even root. By Möbius inversion over odd common divisors, each scaling d multiplies the vertex scale by d² while preserving parity. Therefore
`T_prim(n) = (6/(7 ζ(3))) κ n^(3/2) + O(n)`.
Indeed density of two-odd root triples is 3/8 and the odd-prime primitive factor is ∏_{p odd}(1−p^-3)=8/(7ζ(3)). The parity comparison relative to all valid triples is (3/8)/(1/2)=3/4. Sum the O(n/d²) errors over odd d, and extend the main coefficient sum beyond d~sqrt(n) with error O(sqrt(n)). The limiting primitive proportion is approximately 0.71306346.

The other split is stronger than a two-color slogan:
- Exactly two odd roots imply exactly one odd vertex, because the vertex adjacent to both odd-square edges is odd (modulo 4 check) and the other two vertices even. These triangles contribute (3/4)T(n)+O(n).
- All even roots imply all vertices even and congruent to one another modulo 4. If the sum of the three half-roots is even, all vertices are 0 modulo 4; if odd, all are 2 modulo 4. Both root classes have density 1/16 among all integer root triples (use residues mod4), and each contributes (1/8)T(n)+O(n).
- The multiples-of-four sector is exactly T(floor(n/4)), via scaling of vertices. The 2 modulo 4 sector is distinct: halving the roots can produce half-integer reconstructed vertices, so it is not the same graph. Its leading constant agrees by the root lattice computation, not an isomorphism claim.

## Consequence for square-sum edge incidence

S147's exact edge count gives E(n)=(2/3)(sqrt(2)−1)n^(3/2)+O(n). Therefore the mean triangles per edge tends to
`3κ / [(2/3)(sqrt(2)−1)] = 0.3580926559...`.
Since any edge contained in at least one triangle charges at least one incidence, at least **0.6419073440...−o(1)** of all square-sum edges are triangle-free. This is an asymptotic lower bound, not a precise fraction or a Hamilton-path obstruction on its own.

## Reproducible finite census

For every n listed, iterate 1≤a<b≤floor(sqrt(2n−1)); take c from b+1 up to min(floor(sqrt(a²+b²−1)),floor(sqrt(2n+a²−b²)),floor(sqrt(2n−1))) with a+b+c even. Count primitive roots by gcd, and all-even roots by a,b,c even. Split the latter using (a+b+c) mod4. The table below was evaluated in exact integer arithmetic; n≤1000 totals were separately checked by direct graph triangle enumeration, and the E0 copying identity at every row.

|n|all triangles|primitive|E0|E2|mixed|
|---:|---:|---:|---:|---:|---:|
|29|0|0|0|0|0|
|30|1|1|0|0|1|
|200|58|50|4|4|50|
|1000|828|646|82|83|663|
|10000|30767|22577|3582|3610|23575|
|100000|1019978|734006|124782|124864|770332|
|1000000|32736715|23411780|4064073|4064890|24607752|

## Connections, limits

Three old lenses are S147's 3–4–5 right-triangle boundary producing (0,9,16), the 1–3 and 4–5 triangle-free edges, and G15's five-cycle/unicyclic forced-path structure. The first is the quadratic boundary of the continuous counting region (strict excludes zero); the second gives named obstructions now compared with a bulk incidence bound; the third explains why disappearance of triangle triples does not imply bipartiteness. Peer S48's actual Hamilton-path-weighted triangle variance and S130's signed matching spectra illustrate separate triangle sampling measures; this proof counts actual unordered triples in a fixed graph, not tournament moments or a random host. No proof of square-sum Hamiltonicity, graceful tree, Moore existence or unrestricted Ramsey numbers.
