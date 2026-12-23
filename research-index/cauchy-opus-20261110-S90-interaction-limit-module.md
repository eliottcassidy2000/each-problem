# Nov10 Opus S90: exact infinite 1/3 interaction-limit family and its module optimum

Status: proved for an explicit full module-substitution family. Confirms and extends the archived sampled sequence of counterexamples to the proposed second-order gap 2mu≥max(d_a,d_b). No universal lower bound 1/3 is asserted and no general Chan–Pak result is claimed.

Source [Opus S90](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s90_rigidity_redei_20261110/README.md), section 4, and its [audit gap witnesses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s90_rigidity_redei_20261110/audit/audit_gap_witness.out). Audit ratios 3/7, 5/13, 9/25 suggested a limit 1/3 but did not supply a parametric proof. We identify the literal homogeneous transitive block of the order-ten witness, contract it, and allow arbitrary tournament modules.

## Exact construction

Take the seven-vertex tournament K with out-neighbor masks
```
[110,124,56,96,105,64,4]
```
using zero-based vertex names, bit j meaning an arc toward j. Let x=1 be the module slot, a=3,b=5 the two presence marks. The indegree of x is exactly one (from vertex 0). For any nonempty tournament M replace x by M, all module-exterior arcs uniform as at x, and retain both marks. Define c=H(base without a,b), d_a,d_b the separate increments, and mu the mixed increment over the four induced graphs exactly as in S90.

Let h=H(M), p=P_2(M) the number of **ordered two nonempty** path covers. The exact state is
```
c=9h+3p,     d_a=d_b=8h+3p,      mu=4h+p.
```

Proof: in any path across the substitution, the maximal module blocks contract to occurrences of x in a walk visiting all other vertices once. At most two occurrences are possible: any non-initial occurrence of x needs the unique exterior predecessor 0, which may occur only once. Thus no cover of M into ≥3 nonempty paths participates. For each of the four induced graphs there are integer walk counts t_1,t_2 independent of M, and its count is t_1 h+t_2 p by the archived THM-3121 substitution bijection. With M a singleton, (h,p)=(1,0); with a two-vertex transitive module, (1,2). Direct permutation/endpoint DP on these two small physical objects gives (c,d_a,d_b,mu)=(9,8,8,4) and (15,14,14,6), respectively, so subtraction/division by two determines all coefficients. In particular the complete path-count four-tuples are (9,17,17,29) and (15,29,29,49). The linearity proof—not the interpolation alone—extends this to every module.

For M=TT_m, p=2^m−2. Consequently
```
(c,d_a,d_b,mu)=(3·2^m+3, 3·2^m+2, 3·2^m+2, 2^m+2),
mu/max(d)=(2^{m-1}+1)/(3·2^{m-1}+1) -> 1/3.
```
At m=4, the expanded out-neighbor masks are [894,1020,1016,1008,992,448,768,833,512,32] with a=6,b=8, exactly the archived order-ten witness. For m=1..7, direct integer subset DP gives ratios 1/2,3/7,5/13,9/25,17/49,33/97,65/193, verifying the family. Every m≥2 disproves the old second-order inequality. The exact rate to the limit is 4/[3(3·2^m+2)].

## Sharp within the architecture for arbitrary modules

For any M, put t=P2(M)/H(M). The ratio is (4+t)/(8+3t), strictly decreasing for t≥0. The inherited KPS S22 H4 abundancy inequality Pi2(M)/H(M)≤2^m, equality only for transitive M, gives t≤2^m−2. Thus among ALL m-vertex replacements of this slot, TT_m is the unique minimizing module up to isomorphism; every such ratio lies strictly above 1/3. The infimum over the whole architecture is exactly 1/3 and is not attained. This uses the prior abundancy theorem, not a comparison of sampled ratios.

## Structural census (bounded scope)

As a separate finite control, fix seven quotient vertices, x=1 with unique predecessor 0, selected pair 2,3, and exhaust all 2^15=32768 orientations on the other six vertices. For each evaluate the singleton and TT2 cases, infer slope coefficients in 2^m using the two-block proof. Among quotient boards for which both separate increments and the interaction are positive at both small module sizes and some separate increment has positive slope, the smallest asymptotic slope ratio is 1/3, with a zero-constant interaction slope never occurring. The exhaustive scan is only this restricted quotient class; it does not exclude different architectures, additional repeated module blocks, or general n. Exploratory 15000 words each at quotient orders 8,9 found no strictly smaller limit, not a theorem.

## Reuse
Three historical mechanisms are genuinely used: THM-3121 module substitution (two walk visits), KPS Nov10 S22 abundancy sharpness, and S235's marked pair-state cube distinction; the latest peer conflict-graph observation (c437e0be08e6bbe96983778c683074e4039a462c) likewise separates triangles-only information from longer cycles. The current result explains the archived positive-interaction ratios through a physical transitive module, not a fit. The universal 1/3 conjecture, or the possibility of ratios tending to zero by another architecture, remain open.
