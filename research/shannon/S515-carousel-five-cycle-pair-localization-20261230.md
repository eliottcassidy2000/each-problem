# S515 — exact pinned five-cycle localization

Source: [opus S64](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5), notably its unresolved spectral concentration → spatial localization step. This proves a named-pair law, not Hamilton maximization. The archival claim that five-step closed walks can repeat vertices is false: a repeat splits a closed walk into two closed walks, each at least three steps in a tournament.

Let A be the ordinary 0/1 adjacency matrix. For distinct u,v and k=3,4,5, the number J_k(u,v) of directed simple k-cycles containing both is exactly Σ_{j=1}^{k-1}(A^j)_{uv}(A^{k-j})_{vu}. Each walk is simple and visits v just once. For larger k the expression instead counts visits with multiplicities. In a circulant each entry is a marked Fourier coefficient, not merely the unordered spectrum. In a doubly regular tournament the adjacency algebra is spanned by I,A,J (the direct arc values of A² are (n−3)/4 on arcs and (n+1)/4 on reverse arcs, diagonal 0). Thus J5 is constant over distinct pairs, since its expression is symmetric and depends only on the arc orientation. 

## Carousel exact formula
For n=2m+1, steps 1,...,m, put u=0, v in 1,...,m. Then J3(0,v)=v. Write C(a,b)=binom(a,b) with zero for a<b. A path with k steps and prescribed displacement is a bounded composition; reflect all step sizes a→m+1−a to count near the upper endpoint. Consequently
- (A²)_{0v}=v−1, (A²)_{v0}=v;
- F=(A³)_{0v}=C(v−1,2)+C(m+1−v,2);
- R=(A³)_{v0}=C(2m−v,2)−3C(m−v,2);
- B=(A⁴)_{v0}=C(2m−v,3)−4C(m−v,3)+C(v+1,3).
The forward three-step winding at sum n+v reflects to m+2−v, and the reverse four-step second winding at sum 2n−v reflects to v+2. Those reflected sums fit without upper-bound exclusions. Therefore J5=B+(v−1)R+vF.

Subtract successive values using Pascal:
J5(0,v+1)−J5(0,v) = 2v²+(1−2m)v+m²−3m+3.
For m≥4 the discriminant −4m²+20m−23 is negative, so all differences are positive. At m=3 the differences are 0,1; at m=2 it is 0. This is a literal all-order five-cycle monotonicity law on the carousel, complementary to the flat doubly regular law; spatial ordering for these two lengths agrees. It is not a universal implication from inverse participation ratio alone. After length 5, repeated-walk corrections are mandatory, and ordinary overlap graph Hoffman bounds are upper bounds under their hypotheses, not lower bounds.

Exact replay (11639 finite checks in JS): for m=2..150 compare successive composition-polynomial values to the quadratic; for m≤30 compare the polynomial to four literal cyclic-convolution powers, all v. The algebraic proof is independent of those checks.

Archive/peer links: the [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) retains names before aggregation; [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) retain the named mode; [two-scale folded ledger](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754) suggests separating lower and reflected upper windings; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes a positive local difference from an extremum.
