# A simultaneous primitive relative class from the bad triangle

Assume a tournament T has integral H1=0 and three vertices a,b,c whose single-deletion cards have H1=Z. Use the [audited bad-triple theorem](https://github.com/eliottcassidy2000/each-problem/commit/b1ccd0723a921e7ed91ab45897f5a72ca40097a3): the triple is transitive; name it a→b→c with a→c. Its glued 1-cochain f annihilates the boundaries of all three cards, and, up to normalization, evaluates +1 on the boundary of the elementary 2-path abc.

Let C be the integral path chain complex of T and C_v that of T−v, with the same path convention throughout. Write U=C_a+C_b+C_c, the sum as chain subcomplexes (not the path chain complex of the union of digraphs). The elementary path abc and the adjusted chains y_v constructed below determine the following simultaneous classes:
```
z_v = [y_v] in H2(C/C_v), for v=a,b,c
z   = [abc] in H2(C/U).
```
All four classes split off a copy of Z. Under the connecting map for a single card, z_v maps to a generator of H1(C_v). The images of all three z_v under the quotient maps to H2(C/U) coincide with z. This is a relative statement, not absolute H2 vanishing.

**Proof.** Every boundary edge of abc lies in U, but not all lie in a single card. Thus for the joint quotient use abc literally. On one card T−v, choose a 1-cycle b_v representing its H1 generator with f(b_v)=1. The chain b_v−∂abc has zero f and lies in the ambient cycle lattice. To construct a relative class in that card, start with an integral 2-chain y_v with ∂y_v=b_v; it exists since H1(T)=0. The unadjusted abc itself is not a relative cycle for a single card.

Indeed f∘∂ is a relative 2-cocycle on every quotient: it vanishes on U_2 and on ambient 3-boundaries. Its evaluation is one on abc and on y_v. This proves primitivity. To see the simultaneous images agree, omit abc from the ambient transitive-triangle relation list. By the cited theorem the surviving cycle quotient is exactly Z, read by f. Each surviving TT lies in one of the three cards since it omits at least one of a,b,c. Hence b_v−∂abc is a boundary ∂u_v for u_v in U_2. Replace y_v by abc+u_v, which has the required boundary and maps literally to abc in C/U. Its connecting image is the selected primitive b_v class. All arguments use only the respective chain inclusions, integer boundaries, and transitive-triangle relations in H1, common to the two conventions. No comparison of their degree-three boundary spaces is needed.

In particular the exact sequence for each single card splits as abelian groups: H2(T,T−v) is Z plus the cokernel of H2(T−v)→H2(T). The explicit relative section does not make that cokernel zero.
