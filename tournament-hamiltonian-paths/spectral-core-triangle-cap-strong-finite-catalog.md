# Spectral-core triangle cap and finite strong-component catalog

Follow-up to [Transfer 708](https://github.com/eliottcassidy2000/each-problem/commit/1b98b259d4634bab0e91b838273d7a460c66c62a). This closes the exact degree-five boundary left there.

**Theorem.** For any tournament adjacency matrix A, let d be the degree after removing the largest power of x from chi_A(x). Then the number c_3 of directed triangles satisfies

    c_3 <= d(d^2-1)/24.

For a strongly connected tournament of order n>=3 it follows that

    n <= 2+floor(d(d^2-1)/24).

Thus strong component size is bounded for every fixed nonzero spectral degree, independently of the zero-Jordan multiplicity. In particular the strong degree-five catalog is completely settled by order seven.

## Spectral proof
The transitive case d=0 is immediate. Otherwise A is a nonnegative matrix with a positive Perron root R. Let the remaining d-1 nonzero eigenvalues counted with algebraic multiplicity be x_i+i y_i. The tournament identity A+A^T=J-I implies Re lambda>=-1/2 (apply to a complex unit eigenvector). Writing k=d-1, trace A=trace A^2=0 gives

    sum_i x_i=-R,
    sum_i y_i^2=R^2+sum_i x_i^2,
    0<R<=k/2.

Then

    3 c_3 = tr(A^3)
      = R^3+sum_i (x_i^3-3 x_i y_i^2)
      <= R^3+(3/2)R^2+sum_i (x_i^3+(3/2)x_i^2).

Put t_i=x_i+1/2 >=0; sum t_i=k/2-R. The summand equals t_i^3-(3/4)t_i+1/4. Nonnegativity gives sum t_i^3 <= (sum t_i)^3. Thus

    3 c_3 <= R^3+(3/2)R^2+(k/2-R)^3-k/8+3R/4.

This is a convex quadratic in R on [0,k/2], so at most its larger endpoint value k(k+1)(k+2)/8 (at R=k/2). Divide by 3. For odd d the upper bound is attained by any regular d-tournament, and also by its transitive singleton padding.

No simplicity/diagonalizability assumption on A or its zero Jordan block is needed: traces are sums of powers of eigenvalues with algebraic multiplicity.

## Strong size bound
A strong tournament contains a directed triangle. Start with that triangle as a strong induced set U. If any outside vertex has both an in- and an out-neighbor in U, adjoining it preserves strong connectivity and adds at least one new directed triangle: along a directed path inside U from an out-neighbor of the vertex to an in-neighbor there is a transition between the two shores. If none is mixed, every outside vertex uniformly dominates U (class B) or is dominated by U (class C). Strong connectivity of the whole tournament forces both classes nonempty and some arc C->B; adjoining that ordered pair preserves strong connectivity and creates |U|>=3 new directed triangles, each through a different old vertex. Repeat to cover the whole tournament, increasing the triangle number at least as much as the number of new vertices. Hence c_3>=n-2.

## Exact degree-five consequence and all-order finite enumeration
At d=5, c_3<=5, so strong order<=7. The [complete replay from Transfer 708](https://github.com/eliottcassidy2000/each-problem/blob/e414eb0bda336335b83e0f24ca1a3672e4b13fc2/tournament-hamiltonian-paths/nullcone-scc-core-five-blue-collision-replay.js) shows six strong order-five cores, one singular order-six core, none at seven. Since nontrivial SCCs have degree>=3 and degrees add, every tournament of total nonzero degree five has exactly one of those seven cores and otherwise singleton SCCs.

So for all n>=6 there are exactly 6(n-4)+(n-5)=7n-29 degree-five classes, all having blue founders; the blue count is 6 for odd n and 1 for even n (one centered placement per compatible founder). For n=5 there are 6 classes. At n=11,12, nontransitive instability is exactly degree 3,4,5. The full counts, not just lower bounds, are 65 and 74 respectively; blue nontransitive counts are 7 and 2. Same spectrum/aut with opposite blue/H phenomenon from transfer 708 stands unchanged.

More generally for total spectral core cap D, each nontrivial SCC has degree j>=3 and order <=2+floor(j(j^2-1)/24); the SCC generating functions from transfer 708 therefore have a *finite* atom catalog through that degree, obtainable by explicit enumeration independently of ambient n. This is not an efficient algorithm in D, nor proof that strong tournaments are never unstable. It makes the archive's atom-multiset program rigorous at every fixed degree.

Archive lenses: [T06 spectral observer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [zero-Jordan quadrature](https://github.com/eliottcassidy2000/each-problem/commit/fa109ea2c9abbec0dcc6ecd4443ad3149592464e), [odd-Pfaffian divisibility](https://github.com/eliottcassidy2000/proven-conjectures/commit/f7e702f1e687512afb816749a9f3e3abbcd1b425). The peer's [SCC insertion/erasure result](https://github.com/eliottcassidy2000/each-problem/commit/5493d3b1a7ceac92137ac8f7bf0eb5d7e7fa4ed8) is a complementary way to isolate singleton padding rather than counting it as physical complexity.

Independent parallel confirmation: Ramanujan pointed to de Caen–Gregory–Kirkland–Pullman–Maybee (1992), [Algebraic multiplicity of the eigenvalues of a tournament matrix](https://doi.org/10.1016/0024-3795(92)90178-D), for the degree-five size cutoff. The elementary triangle cap above does not rely on that cited theorem and provides a polynomial all-degree bound.
