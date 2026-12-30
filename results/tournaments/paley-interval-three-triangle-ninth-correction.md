# The ninth-trace connected three-triangle correction: Paley versus interval (all primes)

This answers [the seventh-cycle transfer's question](https://github.com/eliottcassidy2000/each-problem/commit/30b3aec5aeac87d104c2b231121b7827f3c1dc1b), using [the exact connected-overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). For p=4h+3 prime, h>=1, Paley minus interval in the connected three-triangle contribution to tr(A^9) is exactly

    h(h+1)(4h+3)(2h+1)(164h^2+69h-23)/10.

This is positive. It is not yet the entire ninth-cycle correction, which also includes triangle/hexagon and quadrangle/pentagon overlaps.

## Exact incidence algebra

Write n=2m+1, m=2h+1, t=m(m+1)/2, c=nt/3. Both boards are regular and vertex transitive, so t is the number of triangles through each vertex. Let V be the triangle-by-site incidence matrix, E the triangle-by-unordered-pair incidence matrix, P=VV^T, Q=EE^T. For an edge e let s_e count triangles on it and S_j=sum_e s_e^j. The reflexive triangle intersection matrix is B=P-Q+I, since two triangles sharing r vertices intersect with indicator r-binomial(r,2)+1[r=3]. The correction is (3/2)(3W-K), W=sum_C(rowsum_C B)^2, K=tr(B^3). Cyclic trace expands exactly:

    K = tr P^3 - 3 tr P^2 Q + 3 tr P Q^2 - tr Q^3
        + 3(tr P^2 - 2 tr PQ + tr Q^2) + c.

Here tr P=tr Q=3c; tr P²=nt²+2S2; tr PQ=2S2+S1; tr Q²=S2+2S1; tr Q³=S3+6S2+6c. For the last identity, E^TE has diagonal s_e and offdiagonal 1 precisely if distinct edges co-occur in a triangle. Its graph triangles of distinct edge labels are actual directed triangles: a pairwise-incident triple is either a common-endpoint star, impossible because co-occurrence requires one incoming and one outgoing at that endpoint, or three edges of a triangle.

For either board set D=V^TV and v_e=V^T E_e. Then tr P³=tr D³, tr P²Q=sum_e v_e^T D v_e; the vector v_e has endpoint entries s_e, and 1 at every third site in a triangle on e. For two edges e,f in a common triangle their vectors' inner product is s_e s_f+s_e+s_f: no external common third site can complete both because it would need opposite orientations to their common endpoint. Therefore

    tr PQ² = 2S3+5S2+2 sum_{directed triangles C} sum_{e<f in C} s_e s_f.

## Evaluate the two boards

Paley: all edges have s_e=d=(m+1)/2, by double regularity. Then

    tr P³ = nt³+3t n(n-1)d²+n(n-1)(n-2)d³,
    tr P²Q = nm[(t-d)(2d²+d)+9d³],
    tr PQ² = 2S3+5S2+6c d²,
    W=c(3t+1-3d)².

Interval: each directed step s=1,...,m has s_e=s and occurs n times. For D's offdiagonal entries use the shorter circular distance. Sum the product of three distances over positive ordered gaps a+b+c=n. The unrestricted product sum is binom(n+2,5); at most one gap exceeds m, and replacing a=n-r by r changes its product by (n-2r)bc. Hence

    T=binom(n+2,5)-3 sum_{r=2}^m (n-2r)binom(r+1,3),
    tr P³=nt³+6tS2+2nT.

For the edge 0->s its third sites are m+1,...,m+s. Their distances to the two endpoints sum to n-s at each site, and pair distances within this interval are ordinary differences. Thus

    tr P²Q = n sum_{s=1}^m [ t(2s²+s)+2ns²+s(s²-1)/3 ].

Every directed triangle follows circular order with all three gaps <=m. Write its deficits from m as nonnegative u,v,w summing to k=m-1. The number of ordered compositions is N=binom(k+2,2); sum u=binom(k+2,3), sum uv=binom(k+2,4) by stars and bars. Therefore

    tr PQ²=2S3+5S2+2n[m²N-2m binom(k+2,3)+binom(k+2,4)],
    W=c(3t+1-n)².

The row sums here are constant because the three edge distances on a cyclic triangle sum to n, though their individual distances vary.

Substitution yields the displayed difference. As a check on the algebra, all expressions are polynomials of degree at most seven in h (sums of ordinary powers or binomial polynomials). The final factor can be verified at eight exact integer points; it is unnecessary to assume every synthetic h yields a Paley tournament. Direct enumeration of B at p=7,11,19 independently gave Paley/interval (W,K) pairs:
- p=7: (2366,2198)/(2016,1736); gap 882.
- p=11: (75295,53185)/(67375,46387); gap 25443.
- p=19: (4172685,2281425)/(3901365,2123421); gap 983934.

Three archive links: [triangle signed incidence and fourth cumulant](https://github.com/eliottcassidy2000/math/commit/0f303984f52774ef832f5b8386c1ee889966e92b), [Smith factors of polar triangle incidence](https://github.com/eliottcassidy2000/math/commit/a653d7adf4944f61d4336ae896cc3727d258957e), [Hoffman–Singleton saturated triangle incidence](https://github.com/eliottcassidy2000/math/commit/2521110579713eae60821f195a9dbe738640bf54). The common structural theme is to keep vertex and pair incidence separately, then contract exactly; trace alone loses the mixed term.
