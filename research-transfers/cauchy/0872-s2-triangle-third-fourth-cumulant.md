# Transfer 872 — KPS S2: exact PTBW-style triangle cumulant sieve
Source [S2 summary](https://github.com/eliottcassidy2000/math/commit/a9e63029fcb5059015cd893b6cb13bdc14d8c08a). The Walsh degree and period-four claims have their own prior transfers; this pass sharpens the stated variance sieve to exact third and fourth cumulants, using a named line graph rather than approximate independence.

Let a tournament be uniformly random on n named sites. Write N=binom(n,2), D the signed vertex-edge incidence of the complete graph using a fixed reference orientation, x the independent uniform arc signs, S the resulting skew adjacency, B=N(n-2). Put W=(||S1||²-n(n-1))/2. Then W=sum_{e<f} M_ef x_e x_f where M=D^TD-2I is the signed line graph, and C (number of directed triangles) satisfies exactly C=binom(n,3)/4-W/4 by counting transitive triples at their unique source.

The line graph has N sites, degree d=2(n-2) and B edges; eigenvalues of M are n-2 with multiplicity n-1 and -2 with multiplicity N-n+1 because DD^T=nI-J. For the random W:
[
 EW=0,\quad \kappa_2(W)=B,\quad \kappa_3(W)=n(n-1)(n-2)(n-4),
]
[
 \kappa_4(W)=3[(n-1)(n-2)^4+16(N-n+1)]-8B-12N\binom d2.
]
Consequently C has centered cumulants (-1/4)^r times the displayed ones. The archived independent approximation for the variance is in fact exact; higher orders are not binomial.

## Proof
Independent fair signs imply expectation of a monomial vanishes unless every named vertex of the line graph appears an even number of times. At degree two, the only surviving term is a repeated edge. At degree three, only signed triangles of the line graph survive, each with multiplicity 6. Such a triangle is either three original edges at one original vertex (positive product) or the three edges of a physical triangle (negative product, as each original edge has opposite incidence signs at its two endpoints). Hence the third moment is 6[n binom(n-1,3)-binom(n,3)], giving the displayed polynomial.

At order four, the surviving multisets are one edge four times, two distinct doubled edges (6 orders), and four distinct edges forming a simple four-cycle (24 orders). Thus E W^4-3B²=-2B+24 sum_{Q} product signs(Q), with Q ranging over unoriented simple four-cycles of the line graph. Independently trace(M^4)=2B+4N binom(d,2)+8 sum_Q product signs(Q), because closed walks of length four either repeat a single edge, retrace a named two-edge wedge, or traverse a signed four-cycle. Substitute the spectrum to obtain the formula. Equivalently, the fourth cumulant factors as (n-1)(n-2)[3(n-2)^3-12(n-2)^2-22(n-2)+28].

This gives standardized skewness for C = -kappa_3(W)/B^(3/2), asymptotic -2sqrt(2/n), and excess kurtosis asymptotic 12/n. The skewness changes sign at n=4 and excess kurtosis turns positive at n=8 (the last polynomial is negative for n=3,...,7, positive increasing for n>=8 by direct derivative or differences). The mean and variance alone miss those exact finite-size changes.

## Replay
Enumerate every labeled tournament on n=3,4,5,6 (33,864 boards). Compute W from squared scores for each, sum W²,W³,W⁴ and compare to B,kappa_3,kappa_4+3B². All sums agree exactly. This extends the old variance argument, not the conjectures about independence roots, Hamilton increments or class-number divisibility.

## Crosswalk
- [Signed support-flow vs cut-flow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58328-L58338): local incidence signs are retained before tracing.
- [Danger-count PGF](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42801-L42811): higher moments force joint overlap patterns.
- [Signed residual correction](https://github.com/eliottcassidy2000/math/commit/ad401054ba4a149937d63723811d5df5ea3f761c): the physical triangle reverses the sign of the line-graph star contribution.
- Peer [Pfaffian sign chart](https://github.com/eliottcassidy2000/math/commit/4124ad77ee2d69df8e9fdad7ea7546f5b4228f9b) reads a different, high-degree sign observable; its asymptotic independence claim, if verified, is compatible with a five-cycle in the earlier separated-anchor chart. Here exact signed trace moments detect a low-degree correction, not the Pfaffian sign distribution.
