# Corpus circular reading — Nemenyi, lines 38699–39023 of convo.md (47,917 lines)
Random start 38699 (one-based). Read consecutive 325 lines; next 39024. Separate coverage ledger from the math sessions. Earlier topic searches are not counted.

The passage develops elementary-divisor recovery through Fourier overlap, root-pinned forest gluing, and the Zeckendorf matching interpretation of forest determinant as a finite analogy to the Christmas Day synthetic arithmetic preprints (claims not independently audited here). In particular P₆⊔P₄⊔Y₅ versus P₆⊔S₄⊔Y₅ has determinant difference χ(P₆)χ(Y₅), equal 28 at t=2.

## Exact first-cycle correction
Let F be a weighted forest, μ_F(t)=det(tI−A_F). Add edge uv of signed weight w joining two distinct nonadjacent vertices in the same tree, with unique path P. Write W for the product of the signed path weights. Then
**det(tI−A_{F+uv}) = μ_F(t)−w² μ_{F−{u,v}}(t)−2wW μ_{F−V(P)}(t).**
The first correction sums matchings using uv, whose transposition contributes −w². Any longer permutation cycle must be the unique graph cycle P+uv; its two orientations each contribute −wW, and remaining vertices form a forest. Every other permutation is an old forest matching. The identity holds over the polynomial ring in weights, including singular t.

The two signs of w have identical matching/Zeckendorf coefficients, but symmetric-adjacency determinants differ by −4wW μ_{F−V(P)}. For nonzero weights this is not the zero polynomial: the forest factor is monic. On a forest, sign changes are diagonal conjugations, invisible to spectrum; the first extra edge has a gauge-invariant signed holonomy.

The unweighted root-pinned incidence behaves differently. Adding this chord appends an integral linear combination of path-edge rows. Elementary row operations isolate one zero row: H⁰ unchanged, H¹ gains one free Z summand, no new torsion. Thus signed adjacency determinants distinguish objects with identical root-pinned cohomology ranks. For F=P₃ with unit edges, μ=t³−2t; w=±1 gives t³−3t∓2. At t=2 determinants are 0 and4, while incidence obstruction ranks agree. This is a finite graph identity, not synthetic arithmetic cohomology or BSD. The first-cycle correction complements the named connected-overlap trace corrections in the existing tournament archive.