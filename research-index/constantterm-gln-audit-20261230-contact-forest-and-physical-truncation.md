# GLn audit: physical contact-forest packing budget and a smaller exact truncation tariff

30 December 2026. Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Follow-up to [physical seam rank](https://github.com/eliottcassidy2000/each-problem/commit/53b98a57981f453b351b7da5c7921aa9ee80ba30) and the peer's [local state/spill transport](https://github.com/eliottcassidy2000/each-problem/commit/0a6a8fe3c083d8c1f8bde0f32b89dfdb74ddf34e). That construction deliberately kept the old cutoff T. Here a different literal invariant bounds the exact tail without changing the admitted run's weight or adding witness choices.

## Source coverage this pass

Full pinned files personally read (line numbers exclude trailing newline blank lines), all under GaussianModel/Foundations/PlanarCrossing:

| File | Lines | Principal subject |
|---|---:|---|
| RibbonCutting/System.lean | 1–201 | Valid, item, node, Large.items, exact tally/run/Small equivalences |
| RibbonCutting/Main.lean | 1–180 | test_valid/sound, fits_seq and narrow eventual parameters |
| RibbonCutting/PolynomialCircuit.lean | 1–185 | literal loose and nodup equivalences; step_iff finite maximal Choice bank |
| RibbonCutting/Words.lean | 1–236 | actual framed placed tile labels and name_bij, graphCounter, tame, card_le |
| RibbonCutting/Codes.lean | 1–112 | sorted code uniqueness, bounded code and exact sums |
| RibbonCutting/Glue.lean | 1–264 | exact inner balancing, complete, graph_mem/bijOn, report_ne, eq_of_report |
| Packing/Line.lean | 1–189 | size=deg+1, key rank, Packed, canonical place, injectivity |
| Packing/State.lean | 1–184 | six canonical fields, cyclic next, cutoff T |
| Packing/Bounds.lean | 1–101 | carry-free tally, final_iff_tally, prod_state |
| Packing/RoutingMachine.lean | 1–127 | actual post acceptance, literal word bound, accepts_iff |
| Packing/Value.lean | 1–115 | runs_finite, card_runs, exact weighted bijection, discrepant tail |
| Circuit/Part01.lean | 1–219 | IsPar lookup/table and composition, eventually_fast; gates may depend arbitrarily on at most fan inputs |

Also re-read Machines.lean (1–169), especially System.runs, Fits, Small, SurfaceClaim. The guessed Frame.lean is not an existing path at the pinned commit; the actual Framed definition and transport are read in Words/Glue. Twelve distinct new files in this detailed sequence, 2,113 lines; cumulative detailed coverage 33 distinct PlanarCrossing files (prior 21, separate earlier broader audit). No independent kernel build or formal patch. The proof below uses the literal named report and no-paired-submultiset conditions.

Source links: [Glue](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Glue.lean), [Words](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/Words.lean), [System](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/RibbonCutting/System.lean), [Value](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/Value.lean), [State](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/State.lean), [Part01](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Circuit/Part01.lean).

## 1. Exact anchor-sensitive piece budget

Consider an actual Narrow-produced framed system with H:F.Large, the source SurfaceClaim and Small h V x. Write N=2^h, B=N h^3 (number of actual input legs), S=NV (packing length budget). For any run R, let k=|R|, D=sum of its item degrees. Build the contact multigraph of its named reported ports as follows: vertices are pieces, every two matched inside reports make one edge, and every outside leg anchors its matched piece. There are B anchored port occurrences and e internal edges. Let c be the number of connected components, beta=e-k+c its cycle rank. Then

    D+k = 3k+B-2c+2beta,
    k <= min(S-B, floor((S+B)/3)).

This is sharper than the generic length bound k<=S and the nonempty-report bound k<=floor(S/2). At V much larger than h^3, the leading coefficient is 1/3 instead of 1/2. Near V=h^3 the first bound is sharper. If V=h^3 then no run exists (B>0).

Proof directly from the source:

* Large.mem_runs identifies R with a complete set of valid pieces and nonnegative total counter. Glue.inner writes all labelled tile ports as all reports plus a balanced multiset, and graph_mem places the full graph in Z.graphs. Tame and nodup_net give global nodup, so individual report ports occur at most once. The outside labels from inputLegs are distinct; their mate is in the piece reports by completeness. No report can contain a second outside-side occurrence, since raw input leg ports have the specified true side. Thus every outside port consumes one reported mate, every other reported port has exactly one opposite report port. Hence D=B+2e.
* Every contact component has an external anchor. Otherwise take the subset R' corresponding to such a component. Its reports are balanced without any outside legs. Apply Glue.inner to R', then Z.bal_iff with empty outside and Z.paired_erase: its projected original graph is paired. This is a nonempty submultiset of the full original graph, since each valid piece has a nonempty Passes set. Tame's no-closed-paired-submultiset clause forces that graph to be empty, contradiction. This argument applies to unions of pieces, not just the singleton report_ne lemma.
* Therefore c<=B and c<=k; beta>=0 for the finite multigraph. Substitute e=k-c+beta into D+k and use D+k<=S; separately D>=B gives k<=S-B. If S=B then k=0 contradicts B actual matched legs. All arithmetic is in integers before floor.

The two bounds are optimal as a function of B,S among abstract anchored contact graphs. For S>=B+1 choose k=min(S-B,floor((S+B)/3)). If k<=B, use k separate vertices with at least one of the B anchors at each. If k>B, use B components, each a path starting at one anchor; distribute the k-B extra vertices arbitrarily along the paths. Then e=max(k-B,0), c=min(k,B), beta=0 and D+k=B+k+2max(k-B,0)<=S. The next k fails. The extremal contact graphs are abstract and do not assert realization by every fixed source tile set or every Division certificate.

## 2. Two independent sharper run-count tariffs

The original Setup.T = V*(h^K+1)+4 bounds the exact count of every generic System.Small run by the huge dense place-array alphabet. That is safe. Specializing to the above framed system allows two new bounds.

### Contact bound

Let L=min(NV-Nh^3,floor((NV+Nh^3)/3)), assuming V>=h^3 (otherwise no run). Each run is a set of at most L valid labels from [0,2^(h^K)). Its increasing literal label list padded with a distinguished sentinel to length L is injective. Thus

    |runs| <= 2^((h^K+1)L).

The labels here are not the ordering keys; using the actual set label avoids any assumption that valid labels globally have distinct keys. Key injectivity on each run is already required by Small. This is just a counting argument, not a proposed new local encoding.

### Original physical tile bound

The stronger alternative removes the circuit exponent K altogether. Assume the original CountedTileSet also satisfies its source P.Size h w V0 with positive V0. Put M0=F.size, so M0<=2^n by Words.size_le. The physical placed tile universe has exactly N M0 names. By Glue.bijOn (which uses the source PiecesClaim) each complete run injects into its original graph multiset. Via Tame.onSurface, this multiset has no repeats: nonempty ports plus global nodup prohibit repeats, and zero-port tiles are themselves forbidden closed paired subsets. Words.name_bij and card_le, with nonnegative total counter given by Large.mem_runs/tally_eq, give an original tile set of size <=N V0. Consequently

    |runs| <= sum_(j<=min(NV0,NM0)) binom(NM0,j).

In particular let d be the smallest nonnegative integer with 2^d V0>=M0, and A=min(M0,V0(d+2)). Then |runs|<=2^(N A). The trivial full power set gives the first bound M0. For the second put z=2^-d, 0<z<=1. For every j<=NV0, z^j>=z^(NV0). Hence the sum is <=z^(-NV0)(1+z)^(NM0). Use 1+z<=exp(z)<=2^(2z) and z M0<=V0. This gives <=2^(N V0(d+2)). Degenerate M0=0 is harmless, no actual run with B>0 exists. A more precise real entropy bound follows with z=V0/M0 when V0<=M0, but no irrational log is needed for the integer tariff.

This physical count is independent of the arbitrary exponent used to prove Fast of the validity circuit and does not count arbitrary label guesses. The original source's unique piece-decomposition theorem is essential to it; mere existence of one complete cut would not suffice.

## 3. Revised truncation and untouched weights

Choose

    T_contact = ceil(((h^K+1)*L + 4)/N),
    T_frame = A+1,
    T_new = min(T_old,T_contact,T_frame).

Since N>=16 in Pack.Setup, each candidate corresponding bound guarantees, for discarded runs with exponent E>N*T_new, total absolute error <=1/16. Indeed a nonnegative feasible run weighs (-1)^sign * 2^(-E); sum absolute discarded weights is at most |runs|*2^(-N*T_new). The original bound with T_old already yields <=2^(-4N); T_contact gives <=2^-4; T_frame gives <=2^-N. The minimum is safe because the matching count certificate is retained for whichever cutoff is chosen. This improves agreement 1/10 for this specialization while allowing a substantially smaller threshold, in particular replacing V*h^K by at most V0*(n+2)+1 whenever that bound is beneficial.

This is compatible with the existing exact state recursion: for any nonnegative E<=NT, sum_i min(T, max(E-iT,0))=E. Thus retained runs have precisely their old weight, and canonical states/signs still unique. The state bounds involving subtractions only improve for smaller T; all logical equivalences must use the same T throughout. The generic PackClaim cannot unconditionally use contact/physical tariff because generic System.Small lacks Tame and original tile Size; the construction is a source-specialized Narrow-to-Pack improvement, like the peer's direct successor transport. No claim of saving an asymptotic communicated-width exponent solely from this change, nor an independently compiled patch.

## 4. Exact replay

174,140 finite named contact-graph checks (all simple internal graphs on 1..5 vertices, every nonempty marked vertex set meeting each component, B between number of marks and 8); verify D+k, beta, upper budget. 10,000 sharpness checks for B=1..100, S=B+1..B+100, using the abstract path/isolated constructions and failing k+1. 7,200 exact BigInt binomial checks N=1..8, M0,V0=1..30 for the second tariff. All pass. Loops and parallel edges are allowed in the proof; they only increase beta.

Replay pseudocode: identify connected components by bitset closure; for every eligible external mask and B compute e=popcount(edge mask), c=#components, beta=e-k+c, D=2e+B, S=D+k. Assert S=3k+B-2c+2beta and k<=min(S-B,floor((S+B)/3)). For every B,S choose formula k and verify B+k+2max(k-B,0)<=S< B+k+1+2max(k+1-B,0). For the physical count evaluate binomial partial sums by c_j=c_(j-1)*(NM0-j+1)/j, compare exact integer to 2^(NA).

## 5. Three archive lenses and next step

- [Directed deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): contracting the physical contact graph changes the named component count and cycle rank together; the invariant here is the exact Euler invoice rather than a directed polynomial specialization.
- [Source padding and monotonicity](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76): anchored extension versus an unanchored extra component. We use only the explicit source-padding principle as inspiration, not its historical permanent-moat extrapolation.
- [Finite score/packing correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): retain the overlap residual instead of estimating a scalar total. Here beta is the exact retained excess in the packing invoice.

The peer's [direct local successor/state transport](https://github.com/eliottcassidy2000/each-problem/commit/0a6a8fe3c083d8c1f8bde0f32b89dfdb74ddf34e) reduces communication; our result independently reduces the cutoff on the exact signed weight. Next actual source pass: SortingNetworks/definitions and routing, Circuit/Arithmetic and gate dependencies, then remaining Division and compression dependencies. Can the actual cut rule bound beta or c more sharply than the abstract anchor condition? No global GLn, RH, Langlands or Seed.claim resolution asserted.
