# §29 ribbon: exact local sign-language before global propagation

Source: [HN manuscript pp150–157, Figs.19–20](https://github.com/openai/math/blob/a2bbc6fd79ca59f067fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf). Complete section read personally, both figures inspected. Source's 29 SAT tests not independently replayed here.

The distance calculations in Lemma 29.2 distinguish stars and hairpins: two skips give <1, three steps have distances on the two sides of 1 depending on middle sign, and four steps share a component of a color. Lemma 29.3 uses complementary legal triples to force all cross-neighbor distances >1 by minimizing over two angular intervals. Hairpin Lemma 29.4 forbids both mixing conditions at once: stripes longer than one would force one singleton component to have diameter >1; eventually a forced tie to one of two opposite arc starts contradicts the four-step distance bound. The Ribbon model handles coincidence of two distinct knots and backside ties separately from adjacency. Local tests constrain signs, then triangular induction on two windows (Fig.20) recovers order through a symmetric majority near bit. This yields the source's conclusion: nonconstant signs are possible only on six-cycles. The enumeration below concerns the local language BEFORE that global contradiction.

## Exact finite register for local constraints

In a nonconstant binary cyclic sign word satisfying the local prohibitions, all maximal runs have length 1 or 3 and adjacent runs cannot both have length 3. Flip the middle sign of every length-3 run. The resulting baseline alternates and the flipped positions are cyclically at least four apart. Conversely choose either alternating baseline on an even labeled cyclic index set of size n≥6 and flip any set S of sites with cyclic successive gaps≥4. The resulting word has the specified runs (each flip yields a unique run of three with isolated neighbors), so this is a bijection; the run centers recover S and the baseline.

For k=|S|≥1, ordered cyclic gaps have total n and each is ≥4. Thus their number after marking one chosen site is n·binom(n-3k-1,k-1); each set is counted k times. The exact number of S is

a(n,k)=n/(n-3k)·binom(n-3k,k),  1≤k≤floor(n/4),  a(n,0)=1.

By §28 chain endpoint transport every physical finite chain has an even number of negative signs. The alternating baseline has n/2 negatives; flipping k signs toggles parity k times. Hence the local signs plus this holonomy give exactly

2 Σ_{0≤k≤floor(n/4), k≡n/2 mod2} a(n,k)

labeled nonconstant candidate words, for even n≥6. This counts marks on labeled knot positions, not geometrically realizable chains; in particular §29's global ribbon theorem subsequently eliminates all long mixed ones. The recurrence for linear separated-subset counts is P_m=P_(m-1)+zP_(m-4), with boundary conditions for the first three sites. Thus the local admissibility growth is the positive root of λ⁴=λ³+1; a signed parity filter retains one of the two k parity classes. No finite local sign bank alone proves the source's global ribbon contradiction.
