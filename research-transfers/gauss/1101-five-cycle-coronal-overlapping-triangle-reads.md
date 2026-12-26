# Transfer 1101 — Five-cycle marked coronal and overlapping-triangle conditional reads

Source https://github.com/eliottcassidy2000/math/commit/32312c00792a6b4c621f50ec6161cf0484992234 (Opus S98b). It observes skew isospectral H=13/15 examples and points to five-cycle counts, but describes tr(A^5) as counting walks rather than cycles. In a tournament no directed closed walk can repeat a vertex before length six: splitting a repeated walk gives two closed subwalks each length≥3. Hence c5=tr(A^5)/5 exactly at every order. The ordinary adjacency spectrum suffices, while the skew spectrum alone need not.

## Exact marked read
Write B=A−A^T, J=11^T, m2=1^TB²1, m4=1^TB⁴1. For C=B+J we have A=(C−I)/2. Literal trace word expansion gives
tr C=n; tr C²=tr B²+n²; tr C³=3m2+n³;
tr C⁴=tr B⁴+4n m2+n⁴;
tr C⁵=5m4+5n²m2+n⁵.
Here all terms containing odd-length B powers between J's vanish by skew symmetry, and J^k=n^(k−1)J. Terms with two separated single B's vanish as well. Therefore
    160 c5 = (n−1)^5+1−n −10 tr B² −5 tr B⁴
               +(5n²−20n+30)m2+5m4.
Likewise the matrix determinant lemma shows that a skew characteristic polynomial plus the full all-ones resolvent determines the ordinary adjacency characteristic polynomial. At n=5, OCF gives H=1+2(c3+c5) since distinct odd cycles cannot be disjoint, so the displayed finite marked moments already recover H. This does not extend the identity to larger sizes with overlaps; nor do arbitrary eigenvector coordinates without a fixed gauge count as invariants.

## Two overlapping triangle observations
Euler's extension of our triangle regression to disjoint triples gives an exact nonlinear conditional mean. For any two distinct triples D,E let Y_i=4I_i−1, where I_i is the cycle indicator. Pairwise independence holds: disjoint edges independent; when one arc is shared, conditional on its direction each completion has cyclic probability 1/4 independently. Thus 1,Y_D,Y_E,Y_DY_E form an orthogonal basis, with squared norms 1,3,3,9. The linear coefficients in E[H/h|Y_D,Y_E] are both 2/(n)_2. The product coefficient is exactly
    4/(n)_4            if disjoint;
    8/[9(n)_4]        if sharing one vertex;
    −4/[9(n)_2]       if sharing one edge.
Here (n)_k is the falling factorial and h=n!/2^(n−1). To prove the second and third cases, expand each Y as the negative sum of its three outgoing-centered wedge signs. For any selected forest term, Hamilton permutations contribute iff each run is even, with two orientations per run and block order count (n−edge count)!. In the shared-vertex case the only survivors choose the shared vertex as endpoint of both wedges; the four choices merge into a single four-edge path, each with sign + and two orientations. Hence numerator 8/(n)_4. For the shared-edge case, products retaining all four edges cannot be a linear forest on four vertices. Cancellation of the shared edge leaves a two-edge wedge only when both original wedges center at the same shared endpoint, yielding two choices, each negative sign and two orientations. Choices centered at opposite endpoints leave disjoint edges and cancel. The product expectation is therefore −4/(n)_2. Divide each expectation by its basis norm squared 9. This is an exact nonlinear marked read for two triples, with the edge-sharing coefficient changing sign and order; no independence assumption for arbitrary larger banks.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/549b9e0df61ecf3b6f48bb688f9f5ad99eb2ee79 — klein-2026-07-20-S333: close-out — THM-1382 map-graph star flips = cut(H), invariants = cycle(H); nested GF(2) duality inside the tile space
- https://github.com/eliottcassidy2000/math/commit/a8aad070a318cb7f0dc1e6c3186e5c9b93d4e4d0 — klein-2026-07-07-S158: CHERRY-TREE FLOOR (HYP-4821) -- tight at AP (0.3347 = true W), adv min 0.1969 ~ R-route bar; lemma stack = BP + THM-638 + 5 adaptive triples + R; generic triple-conditioning REFUTED (C~6.9 non-decaying); mixed lifts 0/30597 below record; hard-core dossier P8/P9 = 6.9x/8.3x bar, R >= 0.93; 2 scripts + outs + reflection + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/4b0a2cc1ca95fb7624a3a25ff74d8d33423fdd37 — kind-pasteur-2026-03-20-S10: session close — honest assessment complete

The cut/cycle split, cherry-tree floor, and honest crossing assessment all distinguish a literal overlap relation from an approximate scalar predictor.
