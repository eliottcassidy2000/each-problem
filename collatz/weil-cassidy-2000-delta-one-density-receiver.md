# Cassidy / 2000 and the actual Collatz density-one receiver
2026-12-30. Research note for Eliott's attack-on-stokes request. External source pinned to 91716ef0be65e74ab86e71660d6e0554633f8111. No external contribution, new Lean build, general Collatz proof, or new transcendence assertion.

## 1. Source and numerical boundary

The [Fixed target README](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Fixed/README.md) defines delta_1 as the natural density of positive integers reaching 1, not a finite-time proportion. The [current public Prime Transfer evidence](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/README.md) reports a native exponent-103 density floor and a distinct paper exponent-102 refinement. I read the actual [refinement and pairing hypotheses](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-frontier.md). The screenshot's stronger 514202.570254312*2^(-54385) bound was not located in that pinned source; no claim is made to improve that reported coefficient. The results below improve explicit scoped interfaces in the accessible source.

The user's prior [80/2000 cyclotomic precision proof](https://github.com/eliottcassidy2000/each-problem/blob/main/number-theory/weil-cassidy-80-2000-cyclotomic-precision.md) has degree 32 versus 800 and collision exponents 15 versus 399; it does not make the density deficit an algebraic norm. Use the supplied near-boundary epsilon numerically: e=306086/100000000=0.00306086, slightly below the stated approximate 1-rho. This rational calibration is not a claim about the exact transcendence status of the underlying constant.

## 2. A sharp next-scale 2000 anchor for density close to one

From the actual [crossing theorem](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Spine/Crossing.lean) and [ShellBound](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Fixed/Spine/Shell.lean), write H(X) for harmonic mass of actual eventual successes and D(b) for the signed crossing. Then
    2D(3Y)=2H(2Y)-H(Y)-H(3Y),
    D(b) -> delta_1 log(4/3)/2.
ShellBound(C) asserts |D(c)-D(b)|<=C/(j+1)^3 whenever 2^j<=b<=c<=2^(j+1), j>=4. Its tail error improves slightly by midpoint integration: since x^-3 is convex,
    sum_(n=m+1)^infty n^-3 <= integral_(m+1/2)^infty x^-3 dx
    =1/(2(m+1/2)^2).
Therefore for 3Y>=2^m,
    delta_1 log(4/3) >= 2D(3Y)-C/(m+1/2)^2.
At Y=2000, b=6000, m=12, direct ordinary Collatz iteration verifies EVERY n<=6000 reaches 1, maximum 237 ordinary steps at 3711. Thus H matches the entire harmonic sum on both intervals. Using integer floors of 10^18/n gives the rigorous lower crossing numerator
    2D(6000) >= 287598751849926612 / 10^18.
(Upper numerator 287598751849930612.) The atanh expansion log(4/3)=2 sum_(j>=0) 1/[(2j+1)7^(2j+1)] with 12 included terms and the geometric remainder gives
    log(4/3) <= 287682072451780936 / 10^18.
If ShellBound(3/25) can be proved on shells j>=12, the resulting bound is
    delta_1 >= 0.9970407589... > 1-e = 0.99693914.
The strict last comparison is exact: subtract C/(12.5)^2=768/10^6 from the crossing lower bound and multiply the rational target against the upper logarithm bound. The positive numerator difference on common denominator 10^26 is 2923394643043419576496. Thus C=0.12 is a specific sufficient mathematical target from the 2000 anchor. This does NOT assert the source's existential ShellBound constant is <=0.12, or that the finite check alone proves a density lower bound. To reach density one rather than one fixed precision, require cofinal anchors or vanishing tail/payment bounds at progressively finer e^k.

## 3. Reserve-optimized rank in the source's B-Tier positivity proof

Use Section 5 of the pinned Prime Transfer frontier (paper, not native): d'=3*2^332, even T=100d', old rank R=T/2, loss <0.46 for every y at all t>=T. The suffix guard is 5w_v<=3v+200. The source's stopped fair martingale bounds its failure by (2/3)^40<10^-6. It keeps words of weight <=R and averages their mass over units.

We may lower R while retaining a prescribed Cassidy reserve. Put
    q=R-floor(117 sqrt(T)/500).
This still uses only full words satisfying the same suffix guard and weight <=q. For T=2n, the central binomial atom a_n=binom(2n,n)/4^n obeys a_n<=1/sqrt(3n+1): from its ratio (2n+1)/(2n+2), the induction inequality is
    (2n+1)^2(3n+4) <= (2n+2)^2(3n+1)
(the right minus left is n). Hence moving the cutoff below the median removes at most
    (117/500)*sqrt(2/3) < (117/500)*(817/1000)=0.191178
of all words, irrespective of suffix dependence. The remaining fair fraction is at least 1/2-0.191178-10^-6. Legality fixes one terminal residue modulo 3^weight; consequently the average mass over all residues equals that fair fraction, and mass on nonunits is at most 2^-T. The mean over units is at least 3/2 times the fraction minus 2^-T/2. After the source's 0.46 loss, the reserve is
    0.75 - 1.5*0.191178 -0.46 -1.5*10^-6 -2^-T/2
    >0.003230 > e.
This is a finite exact inequality, not a normal approximation. It pushes the rank down by about 0.234 sqrt(T) while preserving positive mass at the chosen tolerance.

Let p'=2*3^(q-1) and mu=log(4/3)/2. Apply the same averaging transport as Section 5, with this reserve and smaller period. It yields
    delta_1 >= e*p' / [4 mu (2^p'-1)],
    1-delta_1 >= e*p' / [5 N log 2 (2^p'-1)]  if a positive start <=N fails.
The second uses the same nonperiodic representative z<=5N and disjoint inverse layers as the source proof. No new analytic histogram upper bound required beyond its Section 5 premises. This is an improvement of that paper lower floor (the smaller p' saves a huge factor despite the reduced reserve), but not yet an approach giving delta_1 arbitrarily close to 1. It should not be compared as a stronger numeric bound than the unlocated screenshot figure.

## 4. The 2000 mask bank and an exact precision tariff, separate from a Collatz occupation estimate

2000=2048-48=25*80. Take any 2000 masks M in the 11-bit XOR group F2^11, omitting 48 masks. Let U denote uniform law, eta the law on the omitted masks, and nu uniform on M. Exact group algebra gives
    nu = U + (48/2000)(U-eta),
    nu^{*r}= U + (-3/125)^r(eta^{*r}-U).
Hence conventional total-variation discrepancy of r independent draws is at most (3/125)^r, and every nontrivial Walsh eigenvalue has absolute value <=(3/125)^r. Two draws give 0.000576<e. Independent product draws in successive 11-bit chunks give a spectral bound <=(3/125)^r even with arbitrarily many chunks, since a nonconstant product character is nonconstant on at least one chunk. The TOTAL variation of the entire product need not have that same dimension-free bound.

In the source's [deterministic pairing](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-pairing.md), block-modal replacement costs 4 eta_modal in its collision inequality. With the above RANDOMIZED blockwise mask operator one may use the corresponding spectral term (3/125)^r(1-sum p_c^2), before this replacement cost. This changes the pairing design: it is not the source's one fixed deterministic partner. Four draws give 0.000000331776 < e^2/2 =0.0000046844319698, the relevant central-disagreement precision (source limit D0=(1-b^2)/2 with b=1-delta_1 under AX1/AX2). Three draws do not meet this conservative precision. Shrinking the spectral error says nothing about the unproved small modal error or actual occupation/clock law.

A globally fixed bank of 2000 XOR shifts cannot mix arbitrarily many high bits: their span has dimension <=2000, and a nonzero annihilating character gives a balanced indicator invariant under every shift. Literal fixed XOR 2000 itself is a short shift family, and under the source's shift-coalescence estimate its late disagreement tends to zero even if b>0. It is NOT a density-one test. Separate local chunks or a genuinely growing set of generators are necessary.

## 5. The -2000 universality provider has a distinct, exact minimum

The actual [M_URH attachment audit](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/urh-giga-prelean/MURH_ATTACHMENT_AUDIT.md) defines denominator 2^(clog_2 m+L), signedPrefix=-(sum h/denominator)/200, digit=floor(signedPrefix), cubicSum over 0<=r<k^2, Pass iff cubicSum<=k^3 for j>=1,k>=2. At L=0 and with only m=2 active, a negative entry -A in a row gives constant digit d=floor(A/400) for r>=2 and zero earlier. Thus row Pass for every k iff d<=3: d=3 has 3(k^2-2)<=k^3 for k>=3 and also k=2; d=4 fails at k=3 (28>27). The minimal amplitude A that can encode a failure is 1600, not 2000. Setting h(j,2)=-1600 exactly when P(j-1)=0 and zero elsewhere produces the screenshot's two-valued predicate universality via the receiver equivalence SpecNonhalt iff AllPass. This is a theorem about an INPUT provider, not a simulation of arbitrary computation by fixed ordinary Collatz, and not a proof of the actual selected-family RowCalibration or Coverage.

## 6. Exact scope and cross-connections

These are three separate roles for 2000: a verified arithmetic anchor for a conditional near-one density test, a literal finite binary mixing bank, and an overprovisioned negative score in a universality receiver. No arithmetic identity makes any one imply the others. The previously established [physical 37-class heptagon charge](https://github.com/eliottcassidy2000/each-problem/commit/97e7c0d5c63b30231cbd15e095c159cf8831b9c6) remains a promising occupation register; [the signed physical Smith tariff](https://github.com/eliottcassidy2000/each-problem/commit/68b074d1595a248294d8c84ed75cda39416b9cdb) is an example where precision requires its actual integral carrier; [the earlier 7/4 threshold-XOR reduction](https://github.com/eliottcassidy2000/each-problem/commit/ac0ff649297479e063435458d82b2dd1f63bb96a) distinguishes the exact conditional payment from a universal occupation bound. A direct next target is a quantitative upper bound of 0.12 for the dyadic signed-tail constant at m>=12, or a scale-dependent replacement that produces a certified cofinal e^k schedule. No such bound is established here.
