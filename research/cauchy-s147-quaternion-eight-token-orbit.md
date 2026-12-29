# S147 transfer: signed quaternion orbit attention and exact eight-site threshold law

Source [opus S147](https://github.com/eliottcassidy2000/math/commit/8fa31f36a6e3778842fab92452cccb1984853835): the actual library now constructs four independent quaternion projections, and its test explicitly establishes that its convention is RIGHT multiplication (input k times j-weight gives −i). Thus maps commute with simultaneous LEFT multiplication by the quaternion units. The 75% count is accurate for this revised architecture; the original tied S146 demo is a different architecture. The archived 53/53 tests are reported, not independently rerun here.

## Eight-token orbit

Fix a nonzero input vector x∈H^a and the eight tokens x_g=gx for g∈Q8={±1,±i,±j,±k}. Their labels are distinct. Use the S147 independent left-equivariant Q,K maps via right quaternion weights, with q=Q(x), k=K(x). With real Euclidean inner product and fixed head scale, the unmasked logit between tokens is
S(g,h)=f(g^−1 h), f(u)=〈q, u k〉/sqrt(d).
Because left unit multiplication is orthogonal, all eight row normalizers are equal, and f(−u)=−f(u). Write c_0=f(1), c_1=f(i), c_2=f(j), c_3=f(k). Exactly
Z=2 Σ_{r=0}^3 cosh(c_r), P(g,h)=exp(f(g^−1h))/Z.
The absolute even/odd data are separate: antipodal row-cell log odds
log[P(1,u)/P(1,−u)]=2f(u), u=1,i,j,k,
recover all four coefficients, hence the entire normalized attention matrix. The row's self/antipodal comparison supplies the real coefficient; the three other opposite-cell odds supply the three imaginary coefficients. All four coefficients are freely realizable by suitable q,k even with one quaternion feature (choose k=1 so the four components of q set them; scale q as needed), hence four independent linear log-odds coordinates are necessary in this class.

## Exact tournament threshold law

For distinct g,h, comparison of P(g,h) with P(h,g) reduces to f(g^−1h) versus f((g^−1h)^−1). If h=−g, these are equal. Otherwise g^−1h is one of the six imaginary units, and the comparison is strict precisely when the corresponding c_r is nonzero. Thus if c_1 c_2 c_3≠0, exactly four unordered antipodal pairs are ties, and all other 24 comparisons are strict. Each pair of opposite labels has identical magnitude profile and each vertex beats exactly three of the six non-antipodal tokens (one in each of three opposite pairs). Orient the four ties arbitrarily. Every completion is near-regular, with four vertices of score 3 and four of score 4. The directed-triangle count is
binom(8,3) −4 binom(3,2)−4 binom(4,2)=20.
In addition, of the 32 triples occupying three different opposite pairs, exactly eight are cyclic before tie completion: on each choice of three pair labels, changing selected sign in one pair switches both incident arcs; the eight sign choices give each of the four switch patterns twice and exactly one pattern cyclic. The other twelve cyclic triples contain a completed antipodal tie. The total is independent of the choices at all four ties and of the signs of c_1,c_2,c_3. It can thus be produced entirely by the eight-token symmetry, not learned order, and the implicit tie-breaking in the archived function must be reported as a separate register.

Finite replay: eight choices of the three coefficient signs and sixteen choices of the four antipodal tie orientations, 128 configurations; the exact integer sign rule always gives twenty triangles. This does not claim all near-regular eight-tournaments arise from the orbit.

## Four orthogonal linear sectors

The [S146 projection](https://github.com/eliottcassidy2000/each-problem/commit/a3a55bbc4e46a6c7f16da083cc96b35d9165347f) is the trivial-character projector for conjugation on Hom_R by the quaternion units. Use the actual S147 left-multiplication convention L_u, and write M_u= (1/4)Σ_g χ_u(g)L_g^−1 M L_g, summed over the four central-sign quotient representatives. Here χ_u(g)=+1 for g commuting with u and −1 if anticommuting, u∈{1,i,j,k}; χ_1 is trivial. Orthogonality of the four characters proves M=Σ M_u orthogonally. Moreover M_u L_u^−1 commutes with all L_g (interpret L_u^−1 on the input space), so M is uniquely the sum of four left-equivariant maps followed by left multiplication by u. Each sector has dimension one quarter of the real Hom space. This supplies a literal four-channel real decomposition rather than an unproved musical or architectural analogy.

Three archive roots: [even-order binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), where two antipodal resolutions cannot be collapsed; [physical flip matrix](https://github.com/eliottcassidy2000/math/commit/19e340ec76dd35faba2fd1b85918712e1425ed04), keeping the literal move; [odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), which reminds us to identify sectors using exact projectors rather than numeric ratios. Peer comparison: [matching sign mode](https://github.com/eliottcassidy2000/each-problem/commit/959c1e07e158fc99ab8dabfb6bc3b5a09b52f87f) is another case of a symmetry type surviving a quotient.

Scope: exact quaternion-unit orbit, four-log-odds read and edge-tie law for an idealized unmasked head. Not a trained-model benchmark.
