# Section 41 (Lift): the three-color square-rule obstruction

Actual source: [Lift.tex, pinned full section](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/lift.tex), 526 lines, read to final proof.

## Source reading

41.1 uses two direct small compact clopen zones (obstacles and rich wheel pockets), diameter <11, so the other hole angle lifts. 41.2 uses actual lifted sites (x,t) with t mod1=g(x), row bit comparing same colors with a near comparison and |t−t'|<1/2. A uniform near margin makes the bit clopen; compact proper supports give locally constant rows. Switches are same-site active entries; rides preserve rows and move by short home angles. At a wheel center the row is the indicator of its particular lifted center, not a projection modulo the other angle. Local compactness constructs an odd-home-winding protected walk; splitting repeated center visits preserves odd winding on one shorter walk.

41.3 assigns antisymmetric cyclic color signs and an AA witness-dependent sign. On a protected horizontal switch, generic squares cancel, except opposite spokes at the same lifted center; their oriented defect is 2s. Equal-color-pair square comparisons require the Dust Conflict rule, and AA squares require the source's firm/witness constraints. Summation gives the discrete Stokes identity exactly.

41.4: when all squares on the walk itself vanish, product integration on the parameter grid gives an antisymmetric integer potential q with periods A,−A. Bilinear extension is an odd integer on antipodal-angle rectangles. The cylinder homotopy H(x,t) has constant bottom and antipodal top, forcing a zero; hence A≡2 mod4. This is a parity/topological obstruction, not a numerical approximation.

41.5: if a wheel is visited, the period vanishes at its center; some opposite-spoke defect is forced. Stokes then propagates opposite visits and alternating signs around the closed walk. Cut at successive centers; two adjacent integrals have values (−s,s) at the center and cannot vanish simultaneously across a spoke because it is not opposite to both arrivals/departures. Their nonzero OR is invariant on every edge. 41.6 projects the compact clopen passing set, choosing its highest passing lift. Trace Rule subtracts integrals at the two sites, holding firm tokens fixed. AA terms vanish; telescoping leaves exactly two signed mixed-color channels. Both must be nonzero, giving the required two other colors.

## New exact color-sign theorem

The source's use of three colors is structural, already in its simplest mixed-pair square term. At a common color i, put an outward horizontal switch i→j and vertical i→k for distinct j,k. In the source's local square model, the unique possible nonzero bit is the shared-color corner a∈{0,1}, and the horizontal and vertical signs are s_ij and −s_ik. Thus the defect is exactly a(s_ij+s_ik). It is zero for all possible a iff the two signs are opposite. Consequently a full set of abstract color-pair interactions admits universal cancellation iff q≤3; in q=3 exactly the two cyclic tournaments work. This is an obstruction in the abstract square sign register, not a claim that every color pattern is geometrically realized in the plane.

For q colors let d_i be the number of + signs at i (outdegree of their sign tournament). The number of unordered pairs of distinct-color switches with a unit common-color bit that would have nonzero defect is exactly

D_q=Σ_i [binom(d_i,2)+binom(q−1−d_i,2)].

Writing m=(q−1)/2 gives D_q=q m(m−1)+Σ_i(d_i−m)^2, valid even for half-integer m. For odd q=2m+1 the minimum is q m(m−1), attained exactly by regular tournaments. For even q=2l it is q(l−1)^2, attained exactly by nearly regular tournaments. The lower bounds are realizable: cyclic interval tournament for odd order; delete one vertex from the odd regular tournament at order q+1 for even. Thus the 3→5 transition forces TEN bad color-pair squares even in the most balanced abstract sign tournament. This is a finite higher-order branching obstruction with explicit score correction.

If actual transition pairs are restricted, the same proof gives a signed-edge consistency test: choose a variable for each unordered transition pair, with sign reversal at the other end. Every required cancellation is a relation between two variables with specified sign ±1. A solution exists iff the product of relation signs on every constraint-graph cycle is +1. Proof: assign one variable per connected component and propagate along paths; cycle products are precisely path independence. If all pairs of transitions incident at each color must cancel, the allowed transition graph has maximum degree≤2, and each degree-two vertex must have one incoming and one outgoing edge. Directed paths and directed cycles are sufficient. This distinguishes sparsity of actual contacts from merely lowering the number of abstract colors.

## Trace Rule generalization and limitation

Whenever the remaining mixed-color sum has a valid Stokes/telescoping identity and no AA/endpoint residual, put B_+=sum of B_j over s_ij=+1 and B_− analogously. Then B_++B_−=0 and Δα=−B_++B_−, so B_+=−Δα/2 and B_−=Δα/2. In particular Δα is even; each sign class has at least |Δα|/2 witness switch occurrences, because on a mixed switch the same-color bit occurs at only one endpoint and its difference has absolute value≤1. This improves mere existence to a literal occurrence-count bound. It does not force all individual colors when q>3: the sum may be concentrated on a single j on each side. Distinct occurrences need not be distinct physical sites. The source's three-color conclusion is exactly the case of singleton sign classes, and the square rule must be independently supplied if using a larger palette.

## Replay

All labeled sign tournaments q=1..6, totaling 33,867, were enumerated; for each, the literal nonzero square count matches the degree formula.

|q|boards|minimum defects|minimizers|zero-defect boards|
|---:|---:|---:|---:|---:|
|1|1|0|1|1|
|2|2|0|2|2|
|3|8|0|2|2|
|4|64|4|24|0|
|5|1024|10|24|0|
|6|32768|24|2640|0|

The local color theorem and trace count are elementary proofs independent of the enumeration. No new Lean or SAT kernel verification or assertion of a complete independent Hadwiger–Nelson proof. The geometric sign-bank obstruction is separate from wheels, actual lift sheets and the angle homotopy.
