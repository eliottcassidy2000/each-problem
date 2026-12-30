# Erdős 1111: the literal two-step gap reduces the counterexample hierarchy to any power greater than three

Source: [Liu–Meng's disproof](https://arxiv.org/abs/2611.24735), [linked four-colour proof](https://github.com/mysticflounder/erdos-1111/blob/main/proof.md) (read its main argument and the [Lean theorem](https://github.com/mysticflounder/erdos-1111/blob/main/Erdos1111/Main.lean), not a fresh kernel check). Original #1111 is resolved negatively; c=4 remains open. This is a quantitative refinement of the c≥5 construction, not an answer to c=4. The [peer fifth-power refinement](https://github.com/eliottcassidy2000/each-problem/commit/1dfeb679b179a751853700a763950d84685c8895) introduces the crucial entropy-sensitive large-set test.

## The missing literal gap

Let e=(x,y) be a pair in the source's order (increasing second index, decreasing first index). The deterministic proof's Step 3 needs to bound contacts from B_l to block y, with x≤i<j≤y<l. The pair (i,l) does not merely follow (x,y); it follows the intermediate pair (y,l), since i<y. Thus
`(x,y) ≺ (y,l) ≺ (i,l)`.
With D_next≥D_current^R, this means D_il≥D_xy^(R²). It is valid even for simultaneous or adjacent block boundaries. The independent upper part and the weak remainder in the source need only this *actual* pair inequality, not the stronger blanket inequality (2) for every consecutive pair.

Choose s_e=nD_e^(-a), t_e=nD_e^(-b), and neighborhood cap nE^(-u). The same deterministic proof works when:
- Ra>b (all strict pair comparisons for the large-set tests);
- R²u>b (for the two-step contact move only, not Ru>b);
- base large enough to absorb the factor r in the union of <r contacts.

The probabilistic inequalities remain:
- a<1 (entropy-sensitive large-set test);
- b>3 and choose θ>2/3 with b(1−θ)>1 (weak-edge sparsity);
- a−u>1/R (within-column neighborhood bound).

These strict inequalities allow *every rational R>3*, by taking a sufficiently close to 1, b sufficiently close to 3 from above, u=1/2, θ sufficiently close to 2/3 from above. Indeed Ra>b is feasible and R²/2>4.5>b, while a−1/2>1/R. Conversely within this strict global exponent architecture Ra>b, a<1,b>3 already imply R>3. This is the exact uniform-rate parameter infimum in this argument, not an impossibility result for other constructions. The independent [two-rate positional refinement](https://github.com/eliottcassidy2000/each-problem/commit/5547032fe890656b28f2a0e1253c1a157e27f638) similarly attains within/cross rates approaching (3,1.5); our uniform bound is an independent simpler specialization, not a claim to supersede that smaller unequal-rate hierarchy.

## Fully explicit R=31/10 example

Take R=31/10, a=99/100, b=61/20, u=1/2, θ=67/100. Direct rational arithmetic:
`Ra−b=19/1000, R²u−b=351/200, a−u−1/R=519/3100, b(1−θ)−1=13/2000, 3θ/2−1=1/200.`
Every slack is strictly positive.

Let r=2d+2, D0=(100r)^10000, and define the integer hierarchy by D_{j+1}=ceil(D_j^(31/10)). This is primitive recursive: compute the least integer q with q^10≥D_j^31 using bounded search up to D_j^31+1. D_{j+1}≤2D_j^(31/10)≤D_j^(311/100) by the enormous base. Thus for M pairs the final Dmax≤D0^((311/100)^(M−1)), greatly below a fifth-power hierarchy asymptotically. In the base case r=2 no adjacent scale condition is needed.

**Deterministic lemma.** Apply Steps 0–3 of the linked proof unchanged except for the contact estimate:
`sum_(l>y) n D_il^(-u) ≤ r n D_xy^(-R²u) ≤ t_xy`.
The inequality uses the intermediate pair just proved. All Step 1–2 uses of s_f<t_e still follow from Ra>b, hence the weak set is 2-degenerate by (S), and its independent complement gives a fourth colour. Thus every anticomplete pair has a <=4-colourable side.

**Random estimates.** Independent edge probability D_e/n; choose n>Dmax. Use factorial moment P(Z≥q)≤(e μ/q)^q as in source. For (L), choose sets of size ceil(s) and bound their paired entropy by exp(4nD^-a(1+log D)). Edge-absence exponent is nD^(1−2a). Since a<1 and log D ≤200 D^(1/200), the chosen base gives D^(1−a)≥8(1+log D). Thus failure per pair is at most exp(-n/(2Dmax)), since 1−2a=-.98>−1.

For (S), write N=rn, m=|X|. On a weak pair with smaller side w, split w/n into powers 1−θ and θ. Bound the first by D^-b(1−θ), the second by (m/n)^θ. Summing larger sizes ≤rm gives
`μ_X ≤ r^(1+θ)D0^(-13/2000)m(m/N)^θ ≤ (m/(4e))(m/N)^θ.`
With q=ceil(3m/2), union bound all X of size m gives at most (e/8)^m (m/N)^(m/200). Splitting at sqrt N bounds the total by geometric series with ratios (3/8)N^(-1/400) and 3/8 (the second starts at floor sqrt N+1).

For (N), the paired scales E,D satisfy D≤E^(1/R). For U of size floor(nE^-a), its incident edge mean ≤n E^(1/R−a); q=floor(nE^-u)+1. The factorial bound gives ≤(e E^(-519/3100))^q ≤ exp(-n E^-u log E/10) for the chosen base. Number of U is ≤exp(n E^-a(1+a log E))≤exp(2n E^-a log E). Since E^(a−u)≥40 we retain ≤exp(-n E^-u log E/20)≤exp(-n/(20Dmax)). This also bounds distinct neighbors. If floor(nE^-a)=0 no failure is possible. All estimates are elementary; no independence between (L),(S),(N) is assumed.

**Finite witness bound.** Set
`n=max(64^400, 320r³ Dmax, [16g(rDmax)^g]²)`.
Then (L) failure total <1/16 and (N) <1/16 using exp(-x)≤1/(1+x). The two geometric series for (S) total <1/16 (first ratio≤3/512, second begins far beyond 8). The expected short-cycle count ≤g(rDmax)^g, so Markov at sqrt n gives failure ≤1/16. Hence some graph succeeds. As in source, every independent set has size <2n by (L) since D0^a≥r; deleting ≤sqrt n vertices gives girth≥g and χ≥d. Its size≤rn is an explicit primitive-recursive bound. A bounded exhaustive graph enumeration with exact checks of chromatic number, girth, and anticomplete pairs yields a PR constructor; no practical efficiency claim. This is materially smaller than the uniform fifth-power construction in its pair-growth exponent count.

## Near-forest refinement of the same two-step argument
For a weak-edge target |E(W_X)|<(1+ε)|X| with 0<ε≤1/2, choose θ>1/(1+ε) and b>1/(1−θ). The same union bound requires b>1+1/ε. Thus uniform R>1+1/ε suffices: choose a close to 1, b close to 1+1/ε from above, u between b/R² and a−1/R. This interval is nonempty because R²−R>b for R>3. A sufficiently large base pays the strict slack. This improves the uniform R>2+1/ε threshold of the [peer near-forest compiler](https://github.com/eliottcassidy2000/each-problem/commit/5e6bffc13f7f664d4a184e4c9b8f50df9ed9d97d). It does not guarantee bipartiteness: after girth cleanup the weak part can be made a forest by deleting at most (ε+1/g)|X| vertices, by one endpoint per non-tree edge in its cyclic components. Every such component has at least g vertices. The upper independent part then costs one more colour, so one side admits three colours after that positive deletion budget, not necessarily before.

## Why this still does not solve c=4

The [eight-block obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8fd0ef185d8c18ee087340efde6b4dd2dbce231e) and its [fifth-power transfer](https://github.com/eliottcassidy2000/each-problem/commit/5cd1b52db8e3e329ff452dfec03905a8423eb535) survive this R=31/10 hierarchy as well. Their relevant comparison is x=D_(1,7), y=D_(4,8), z=D_(3,8), where y≥x^(R^4) (four actual intermediate scale steps, as Ramanujan independently noted) and z≥y^R. Even the weaker two-step bound z≥x^(R²) gives s_(3,8)/n≤x^(-aR²), nearly x^-9.5, versus their transversal budget proportional to x^-3 or better. Also z^-a≤y^(-Ra)≪y^-1, and D0^a≫r yields the necessary middle independent-set bound. Thus the hypotheses of the peer robust model obstruction hold. The source upper bound and peer lower bound still give exact anticomplete cap 4 w.h.p. for fixed r≥8. We must change the contact model itself to push c=4.

## Archive joins
- [Marked odd-cycle transversal](https://github.com/eliottcassidy2000/math/commit/00ee9ded35d4b2a8401b473ba3d949fbf720eca4): retains the actual obstruction bank, like the lower bound in the model.
- [Moore anticomplete shores](https://github.com/eliottcassidy2000/math/commit/1568c213f31c5f120992b0222102e9c53dad7403): named cross-contact order controls a disjoint high-complexity pair.
- [Same-frame Artin height bound](https://github.com/eliottcassidy2000/math/commit/d0c7f20ccf64a420405af51a3189d8af7f5ce2b5): actual monomial reductions and height tariffs rather than qualitative finite existence.
- [Peer fifth-power proof](https://github.com/eliottcassidy2000/each-problem/commit/1dfeb679b179a751853700a763950d84685c8895) uses strict sufficient inequalities for the whole order; retaining the intermediate pair reduces the required exponent from 5 to any rational >3.
