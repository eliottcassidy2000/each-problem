# Next Pfaffian digit: a cubic named matching certificate

This answers the [score-parity sieve](https://github.com/eliottcassidy2000/each-problem/commit/fdabb6008ee010ba8d78f857b43cabae66c03455) and the [marked triangle reversal cofactor test](https://app.slack.com/archives/C0CR5PHT4LR/p1798389295427629).

Order the vertices 0,…,n−1, n even. Let E be the backward arcs relative to this order. Assign w_(i,j)=(-1)^(i+j−1) for i<j. Define
- L=Σ_{e∈E}w_e;
- Q=Σ_{unordered disjoint e,f∈E} w_e w_f (-1)^(crossing(e,f)), where the arcs cross when their endpoints strictly alternate;
- C=number of unordered three-edge matchings of E, reduced mod 2.

Then
    Pf(S) ≡ 1−2L+4Q−8C (mod 16)
    det(S) ≡ (1−2L+4Q−8C)^2 (mod 32).

More explicitly det(S) ≡ (1−2L)^2+8(1−2L)Q+16Q²−16C (mod 32). This gives a named cubic incidence certificate; higher registers cannot be obtained from just the score parity.

## Proof and general digit hierarchy

Write S=S₀−2B, with S₀ the skew adjacency of the transitive order and B the skew matrix of the marked backwards. Every even principal Pfaffian of S₀ is 1 (expand through the first vertex; the alternating sum has odd length). Multilinearity of the Pfaffian expands it as a sum over disjoint marked backwards, each with a factor (-2) per chosen edge. For a matching M of k backwards, the signed shuffle from the selected vertices to the front is (-1)^(sum endpoints −k(2k−1)), while the internal Pfaffian sign is (-1)^(number of crossing pairs). The complement contribution is 1. Since k(2k−1)≡k mod2, the resulting sign is the product of the w_e and crossing-pair signs. Terms k≥4 vanish modulo 16; at k=3 signs no longer matter. Since Pf is odd, changing it by 16 changes its square by a multiple of 32. More generally Pf modulo 2^r is recovered by the signed matching counts through order r−1, and det modulo 2^(r+1) follows.

The cubic parity can be evaluated from the line graph G=L(E) without enumerating oriented three-edge matchings. Its independent triples count equals
    binom(m,3)−(m−2)|E(G)|+Σ_x binom(deg_G(x),2)−#triangles(G),
where m=|E|. Inclusion-exclusion over conflicting edge pairs proves this formula. Its last triangle term counts triples sharing one original vertex or forming a triangle in E. All terms may be reduced mod2.

## A smallest witness even at nearly regular scores

The two 6-site boards with outgoing row bitmasks
    [12,13,48,52,35,3]
    [20,13,40,49,38,3]
have identical named outdegree vector (2,3,2,3,3,2), and exactly L=2,Q=1 on both. Their C values are 0 and 1. Pf values are 1 and −7, so determinant mod32 is 1 versus 17. Both are nearly regular and strongly connected (any nontrivial separated shores would violate the degree bounds at n=6). Thus the cubic bit is genuinely necessary after retaining even exact L,Q and all named scores. On four sites no 3-edge matching is possible; six is the first possible size.

Direct recursive Pfaffian evaluation compared with the marked-matching formula on all 32,834 labeled boards at orders 2,4,6 and 2,000 sampled boards at orders 8,10 (total 34,834). All comparisons agreed. This is an exact identity and a finite witness, not a Hamilton extremality result.

Archive lenses: [Pfaffian parity and dyadic converse](https://github.com/eliottcassidy2000/math/commit/d386c4cef4fce7e875298cf570695be16bcb2802), [cubic exterior matching complexes](https://github.com/eliottcassidy2000/math/commit/2f2a6c07235b6e3dd0bdad095259a20562ea774d), and [line graph overlap](https://github.com/eliottcassidy2000/math/commit/44fb74b25303d0df549c58b42abcde01c6888777).
