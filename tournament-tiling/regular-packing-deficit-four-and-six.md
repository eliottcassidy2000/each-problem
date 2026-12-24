# The regular deficit-four row is constant, but the next row can reverse sign

This follows [the exact fifth-trace calculation](archive-mar12-kind-pasteur-s57-fifth-trace-exact-margin.md), [the full order-19 polynomial](archive-mar12-opus-s58-complete-nineteen-cycle-polynomial.md), and archived THM-155 in [Kind-Pasteur S60](archive-mar12-kind-pasteur-s60-trace-degree-defect.md). Write C_j for simple directed cycles up to cyclic shift and P_{ij} for disjoint pairs (unordered when lengths coincide). A collection of cycles incurs deficit equal to its total covered vertices minus the number of cycles.

## Exact cancellation at deficit four

For any regular tournament of order n=2m+1, put g=m(m+1)/2 and C₃=ng/3. The weighted deficit-four row is 2C₅+4P₃₃. It depends only on n, because

    P₃₃−C₄ = binom(C₃,2)−n binom(g,2),
    C₅+2C₄ = n m(m²−1)(m+2)/10.

For the first identity, write a_e for the number of triangles containing the arc e. Its endpoints have a_e directed two-step paths against e and a_e−1 with e. Each four-cycle has two opposite vertex pairs, so C₄=Σ_e binom(a_e,2). Independently, the regular outneighborhood has m(m−1)/2 internal arcs from which exactly g arcs go from outneighbors of a vertex to its inneighbors, giving g triangles through that vertex; inclusion-exclusion over shared vertices gives the same Σ_e binom(a_e,2) term for P₃₃. For the second identity divide the regular trace combination 2 tr A^5+5 tr A^4 by ten and simplify. Closed walks of lengths four and five are all simple in a tournament. Thus the first two eligible row types vary but cancel exactly at the weight relevant to Hamilton paths.

## Small-packet Paley minus carousel margins

For a Paley prime p≡3 mod4 put m=(p−1)/2 and D=p m(m²−1)/12. Then
```
ΔC₄=ΔP₃₃=−D/2,  ΔC₅=D,
ΔC₆=D(4m²+10m−51)/30,
ΔC₇=D(m−2)(6m−13)/10,
ΔP₃₄=D(2m²−3m+3−C₃)/2.
```

Here P₃₄ is a mixed diagnostic, **not** a term in the odd-cycle expansion. One way to prove the formulas uses Q_i, the squared moduli of nontrivial adjacency eigenvalues, one per conjugate pair. Paley has constant Q=(m+1)/2, and the carousel's [mixed-boundary path transfer](archive-mar12-kind-pasteur-s59c-fibonacci-mixed-path.md) gives e_j=binom(m+j,2j). Newton's identities give ΣQ_C²−ΣQ_P²=D and ΣQ_C³−ΣQ_P³=D(4m²+10m+9)/10. The paired eigenvalue power recurrence is S_j=−S_(j−1)−Q S_(j−2). At degrees six and seven, the coefficients of det(I−zA) are −C₆+P₃₃ and −C₇+P₃₄ by the permutation expansion. From the logarithmic trace expression, the correction to −tr(A⁶)/6 is +C₃²/2, and the correction to −tr(A⁷)/7 is +C₃C₄.

For the needed mixed term, put b_e=#four-cycles containing both endpoints of e. Then C₃C₄−P₃₄=(4g+2)C₄−Σ_e a_e b_e, by inclusion-exclusion on the common vertices. Each four-cycle contains exactly two cyclic triangles on its support. Paley has a_e=(m+1)/2=q, hence Σ a_e b_e=6qC₄. A carousel arc of gap j has a_e=j and b_e=g+(m−2)j: from the initial endpoint, reach the other after one or two steps in the rooted four-cycle, giving binom(2m−j,2)−3binom(m−j,2) and j(j−1) possibilities respectively. Their sum is the stated b_e. Summing j·b_e over p arcs of each gap yields an excess of (m−2)D over 6qC₄ for the carousel. These identities give ΔP₃₄ and then all the listed margins. Direct simple-cycle enumeration at 7,11,19,23 verifies the C₄–C₇ formulas.

## The next row

At deficit six the weighted row is 2C₇+4P₃₅+8P₃₃₃, with P₃₃₃ the number of disjoint triangle triples. Exact finite Paley-minus-carousel margins at p=7,11,19,23 are +14,+154,−4788,−25806. At 19 the separate count differences are +32718,+88692,−53124. Thus even at one fixed deficit, two apparent leads are reversed by the named three-triangle term. This is not an all-order row-six sign law or a Hamiltonian extremum claim.