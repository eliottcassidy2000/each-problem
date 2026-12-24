# Transfer 504 — Baer-subplane substitution has an exact collinear triangle deficit

Source [S100 broadcast](https://github.com/eliottcassidy2000/math/commit/43a4a6c876e0687d570125c7302d87beda08dcdb), [actual projective-geometry script](https://github.com/eliottcassidy2000/math/commit/5bf996ed956d37058abeb59d2ac946b5b76bc702). The Baer partition of PG(2,4) really is three Fano planes, but combining the planes with uniform tournament contacts is not the same operation as multiplying Hamilton counts. We obtain a sharp quantitative obstruction for this physical partition, even allowing irregular constituents.

## The partition and its unique thick line contact

Let q=2^k, a=q²+q+1, b=q²−q+1, N=ab=q⁴+q²+1. Work in PG(2,q²) with the Singer carrier F_(q⁶)^*/F_(q²)^*. The subfield F_(q³) maps to a subgroup of order a since its intersection with F_(q²) is F_q. Its projective image is the Baer subplane PG(2,q), because an F_q-basis of F_(q³) is also independent over F_(q²) (the two finite fields have coprime degrees 3,2). Its b multiplicative cosets are a partition into Baer subplanes. This gives the actual [archived cyclotomic factorization](https://github.com/eliottcassidy2000/math/commit/30df586b1bb75216a2d2f6136524faba4b356c16), with marks.

Each ambient line has q²+1 points. Restrict its F_(q²)-linear equation to the F_q-coordinate copy of a Baer subplane; the nonzero restriction has rank one or two over F_q. Its projective zero set has q+1 or one points. By the partition, exactly one subplane has q+1 points on any ambient line, all b−1 others have one point, since b+q=q²+1. Every internal projective line extends to a unique ambient line; each subplane is the thick subplane on precisely a ambient lines.

## Exact deficit identity

Choose any tournament A on the b named subplanes and any tournaments B_i on their a points. Make the physical tournament via complete uniform contacts according to A, without assuming A or the B_i are regular. Let d_i be the outdegree in A and s_i=d_i−(b−1)/2. For each internal line K in B_i, write δ_K(v)=outdeg_(B_i[K])(v)−q/2. For any ambient line L, let c3(L) count directed cyclic triples in its induced tournament; define the total deficit from the per-line regular maximum by

    Δ = Σ_L [(q²+1)q²(q²+2)/24 − c3(L)].

Since every ambient line has odd size, the score identity c3=binom(l,3)−Σ_v binom(outdeg(v),2) proves each summand equals half the squared deviation from regular score q²/2.

Focus on a line whose thick subplane is j. A point v in that thick subplane has score deviation s_j+δ_K(v). Summing its square over q+1 points gives (q+1)s_j²+Σ_v δ_K(v)², because δ_K sums to zero. A singleton in any i≠j has score deviation s_i+q(1[i→j]−1/2), since every quotient vertex contributes one point except that the thick vertex represents q additional points.

For fixed i, sum that singleton square over j≠i. The result is (b−1+2q)s_i²+(b−1)q²/4, using Σ_(j≠i)(1[i→j]−1/2)=s_i. Each thick j arises on a lines, and every internal K occurs once. Combining gives the exact formula

    Δ = ab(b−1)q²/8
        + a(b+3q)/2 · Σ_i s_i²
        + 1/2 · Σ_i Σ_(K internal line) Σ_(v∈K) δ_K(v)².

All terms after the first are nonnegative. Hence the minimum total deficit is N(b−1)q²/8, attained exactly when A is regular and every B_i induces a regular tournament on every internal line. Such boards exist: choose any regular quotient, and choose arbitrary regular orientations independently on each internal line, since the lines of a projective plane partition unordered edges. Each B_i and the whole substitution are then regular as well. Thus the sharp collinear loss can be nonzero while the global score and triangle count are at their regular optimum.

If R_l denotes the number of labeled regular l-site tournaments, the number of extremizers in the fixed named partition and block-uniform family is exactly

    R_b · (R_(q+1))^N.

There is no isomorphism quotient in this count. The within-subplane orientations reconstruct directly from their line restrictions; the between-subplane contacts reconstruct A.

## PG(2,4): exact 21-site example

q=2,a=7,b=3,N=21. A cyclic quotient and seven cyclic Fano line orientations in each module give exactly four cyclic triangles on each of the 21 ambient lines, rather than its unconstrained regular maximum five. Thus Δ=21, 84 versus 105 collinear cycles, while the global board remains regular. There are 2^22 extremizers (one quotient bit and 21 Fano line bits) in the 2^66 block-uniform orientation family. These are counts of actual arc assignments, not Hamilton counts.

Exact replay uses the Singer difference set {0,1,4,14,16} in Z/21, its 21 translates as lines, and the three congruence classes modulo 3 as subplanes. All 20 nonzero differences occur once. The formula agreed on 1,024 actual board tests (all eight quotient orientations, 128 independently chosen deterministic samples of the three internal boards). A separate board with C3 quotient and three Paley7 modules realizes all 21 minimum line deficits simultaneously. These checks are illustrations; the identity above proves the result for every q=2^k.

## Connections and limitations

- [Baer cyclotomic factorization](https://github.com/eliottcassidy2000/math/commit/30df586b1bb75216a2d2f6136524faba4b356c16): the two cardinal factors are actual disjoint point blocks, but the thick line contact shows why their geometric product is not the same as a product of unrelated Hamilton numbers.
- [Earlier exact Baer census](https://github.com/eliottcassidy2000/math/commit/fced6d308c931220502c9d95ad89383e403a5b24): the partition is only one chosen system of Baer planes; this theorem is relative to that fixed marked partition, not a sum over every embedding.
- [Odd-square verifier Baer counterexample](https://github.com/eliottcassidy2000/math/commit/da094fda7233d3c44d62089cbf06158caf8226a4): its rank-one/rank-two line restriction likewise creates an exact one-versus-thick intersection count; here that disparity prices cyclic triangle loss.
- [Peer's uniform substitution primary-decomposition law](https://github.com/eliottcassidy2000/each-problem/commit/bf570381d9de2a491a1cbbde349c028d89dddfad) separates constant cross-module channels from internal vectors. Here the collinear degree defect has a literal sum-of-squares split with an unavoidable mixed-block baseline.

The original Fano line orientation is realizable (see transfer 501), so the geometric obstacle/optimizer slogan needs qualification. The three Baer subplanes account for 21 physical *sites*, not H=21. No unrestricted theorem about forbidden Hamilton counts follows. A next step is to quantify the minimum number of nonuniform contacts needed to erase the Baer deficit while keeping global regularity.
