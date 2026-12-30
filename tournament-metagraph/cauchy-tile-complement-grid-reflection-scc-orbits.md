# Separate grid reflection from tile complement: the joint strong-component orbit count — transfer 1538

Source [Oracle May 29 S2](https://github.com/eliottcassidy2000/math/commit/989c367b34ca84937750a9f43dfe38195cbf6744), historically pinned [GridReflection.lean](https://github.com/eliottcassidy2000/math/blob/989c367b34ca84937750a9f43dfe38195cbf6744/04-computation/lean/TournamentH7/TournamentH7/GridReflection.lean). This is a source-level audit and exact enumeration theorem, not a claim of a new Lean compilation.

Fix a directed Hamilton spine indexed 0,...,n−1 in its forward order; the reverse indexing convention is equivalent. There are M=(n−1)(n−2)/2 independent free chord bits. C complements every free chord bit; R reflects the grid (it moves bit ij to bit (n−1−j,n−1−i), without negating it).

## 1. The two involutions cannot be identified

The historical axiom `tilde_eq_reversed_op` identifies the tile complement C with the vertex reversal of the converse. But the latter is R: reversing a directed edge and simultaneously relabeling the two endpoints reverses the numerical order twice, so the chord bit is copied rather than negated. Even the transitive three-vertex chart disproves C=R: its unique chord reflects to itself whereas complementing it makes a directed triangle. This concerns the pinned version, not an assertion about the current Lean source.

For n≥3 there are f=floor((n−1)/2) reflection-fixed chord positions, precisely the free chords whose endpoint sum is n−1. All other chords lie in two-element reflection orbits. Hence

    #Fix(R)=F_n=2^((M+f)/2),  #Fix(C)=#Fix(CR)=0.

In particular C and R commute, but C pairs distinct R-orbits; Cx=Rx is impossible at any of the fixed chord positions. Burnside gives the exact number of chart orbits by both moves:

    (2^M+F_n)/4.

This remains valid when n=3 and R itself is the identity (use the possibly nonfaithful Klein four action). These are marked spine chart orbits, not unweighted tournament-isomorphism classes.

## 2. Complement and strong connectivity

For a chart T, its long chord joining the first and last spine vertices is either forward or backward. If backward, it closes the spine into a directed Hamilton cycle, so T is strong. Exactly one of T and CT has that backward long chord. Thus no complement pair can have two nonstrong members, and every nonstrong member is partnered with a strong one. This also follows by comparing bad cuts: each cut contains the long chord, whereas a bad cut in T requires every crossing free bit to point forward, and one in CT would require the opposite value.

Let a_n=2^M, s_n=#strong charts. Complement-pair counts are therefore exactly a_n−s_n mixed pairs and s_n−a_n/2 all-strong pairs.

## 3. Reflection-fixed strong component recurrence

Let a_0=F_0=1; F_1=F_2=1. Let s_n and r_n count strong charts and R-fixed strong charts respectively (s_1=r_1=1). Define formal series S(z)=Σ_(n≥1)s_n z^n, U(z)=Σ_(n≥1)r_n z^n, F(z)=Σ_(n≥0)F_n z^n. The SCCs are consecutive blocks along the spine, with the interblock arcs uniquely forward. Reflection/converse reverses the order of the SCCs, pairing left and right strong block charts; the central block, if any, is an R-fixed strong chart. For every paired block of size l, its left member has s_l choices and its right member is forced. Thus

    F(z)=(1+U(z))/(1−S(z²)),
    U(z)=F(z)(1−S(z²))−1.

This is a signed-free formal identity and does not assert analytic convergence of the chart-count series. The previous exact ordinary SCC decomposition gives S=1−1/A with A(z)=Σ a_n z^n.

Among the complement pairs, the R-fixed pairs are exactly those whose two members are individually R-fixed, since CR has no fixed chart. There are F_n/2 such pairs. Of the mixed pairs, exactly F_n−r_n are fixed by R because the unique nonstrong member is fixed. Consequently the exact number of mixed Klein-four chart orbits is

    [(a_n−s_n)+(F_n−r_n)]/2,

and the number of all-strong Klein-four chart orbits is the total (a_n+F_n)/4 minus that number. This keeps the literal complement partner while separately quotienting the actual grid reflection.

The score formula in [Tilings.lean](https://github.com/eliottcassidy2000/math/blob/989c367b34ca84937750a9f43dfe38195cbf6744/04-computation/lean/TournamentH7/TournamentH7/Tilings.lean) concerns C, not R. It remains true that a regular odd-order chart cannot be isomorphic to its tile complement: C changes the two endpoint scores by ±1, leaving the interior scores unchanged. The reflection/converse symmetry is a different question.

Connections: [S14 short-chord polarity](https://github.com/eliottcassidy2000/each-problem/commit/97a9cf8b07384d2bd8e7ce8c02398a6e5400d8a5) separates projection silence from involution; [S15 giant SCC](https://github.com/eliottcassidy2000/each-problem/commit/bedad0ffe5aeb50d5a6a6b6fdc689144a56ae392) keeps actual consecutive blocks; [S1537 strong-size insertion](https://github.com/eliottcassidy2000/each-problem/commit/fe7259a21c70131661ded66f4ab10c3d024139c9) gives another elementary route free from the historical count axioms. All chart counts are exact and the identities make no assertion about Chan–Pak's unrestricted H-spectrum.
