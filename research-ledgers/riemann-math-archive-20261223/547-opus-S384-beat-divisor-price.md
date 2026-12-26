# Transfer 547 — S384: beat collapse survives; the unit-price certificate does not

Archive cursor: opus:2026-07-17:S384, [source and scripts](https://github.com/eliottcassidy2000/math/commit/d984ec422a21a41374bed490e9d97744533684f6). This transfers the proved pairing lemma of THM-1175, audits its conjectural counting certificate, provides an infinite primitive counterfamily to its local inference, and replaces the uniform price by exact divisor fibers. The ordinary 13-moving-runner problem is not refuted or proved here.

## 1. Exact divisor price

For q>=2 let U_q be the unit group, with U_1 a singleton. Put K_q(v)={p in U_q:14 min(vp mod q,-vp mod q)<q}. Write g=gcd(q,v), d=q/g and a=v/g. For d>1, a is a unit modulo d. Then

K_q(v)=rho_{q,d}^{-1}(a^{-1} W_d), where W_d={r in U_d:14 min(r,d-r)<d}.

Reduction U_q -> U_d is surjective (prime-power lifts and CRT), all fibers having size phi(q)/phi(d). Hence |K_q(v)|=phi(q)|W_d|/phi(d), or phi(q) if d=1. For 2<=d<=14 the price is zero. The archived unit price k_q=|W_q| is correct for coprime v but not generally. The sign symmetry K_q(v)=K_q(-v) proves the original beat pairing exactly, including differences, sums, and any residue collisions. It does NOT imply equal prices for every distinct mask.

A corrected sufficient criterion is sum_{distinct masks M}|M| < phi(q). It retains the mask rather than just its valuation: two masks can share d without being equal. The case q<=14 still works as archived. The corrected universal-existence conjecture is open; our counterexample below is to the claimed *local implication* with the original price, not to existence of some successful beat or to LRC.

## 2. First false modulus and an infinite primitive family

At q=32 the four order-16 blockers v=2,6,10,14 partition U_32: among unit classes modulo 16 up to sign, one and only one product is ±1. Their cardinalities are 4 each, whereas k_32=2. Their union covers all 16 units, yet 4*k_32=8<16. No residue divisible by q was used. For 15<=q<32 every proper divisor d>=15 is either 15 (when q=30), or none. At q=30, phi(30)=phi(15)=8 and |W_15|=|W_30|=2; all other nonunit masks in this range are empty. Thus no false local inference below 32, and the exhaustive mask check in the companion confirms this. At 32 no cover can use fewer than four masks (largest price 4).

For every q=2^r, r>=5, put a=q/16 and take
V={1,a,3a,5a,7a,15a} union {a+jq:1<=j<=7}.
There are exactly 13 distinct positive speeds, gcd 1, no multiple of q, and a+15a=q is a distinct-pair sum beat. Exactly five distinct masks occur; four order-16 classes partition U_q and the unit v=1 supplies a fifth mask of size k_q. The archived margin phi(q)-5k_q is positive: k_q<=q/14+1, sufficient for q>=64; q=32 has k_q=2. The real union bound margin equals -k_q. Every numerator is actually blocked. Thus increasing the height and demanding primitivity do not repair the local assertion.

At finite height the smaller q=36 construction V=(1,2,3,4,6,8,9,10,12,14,15,16,18) uses the self-clock 2*18=36. Exhaustively scanning every 13-subset of [1,H], H=13..19, and all its sum clocks q>=32 gives first false certificate at H=18 (9 marked cards, counting modulus and set); at H=19 there are 33. Differences cannot yield q>=32 in this box. The theorem at smaller q above justifies excluding them. See replay for masks and actual safe maximum. The true LRC maximum is strictly above 1/14 on this example.

## 3. Two-price CRT arithmetic

Let d,e be the reduced moduli of v,w, g=gcd(d,e), l=lcm(d,e). On each unit z modulo g, let f_v(z) count elements of a^{-1}W_d reducing to z; define f_w similarly (singleton convention at 1). Then
|K_q(v) intersect K_q(w)| = phi(q)/phi(l) * sum_z f_v(z)f_w(z).
Indeed the fiber product U_d x_{U_g} U_e is U_l by CRT. The old uniform price collapses the different fibers before measuring them. This gives exact pair refund and extends to any finite tuple: count compatible reductions on all their common divisors, weighted by phi(q)/phi(lcm). It is not a claim that pair moments determine the full union. Conversely exact disjoint strata may be charged additively; in the power-two family, the four low-conductor classes alone give a complete partition. The operational correction is count distinct mask prices, then use these named overlaps instead of pretending all masks are unit-price.

Replay: 45,149 exact marginal checks (all q<=300, v<=q), 10,000 reproducibly seeded exact intersections, finite-height smallest false local certificate, infinite family checked through q=8192.

## 4. Global finite-height follow-up (different certificate)

The exact antichain solver of [Transfer 546](https://github.com/eliottcassidy2000/each-problem/commit/fd49e0c7e373c06715388b119aa5deeeec46e76d) and its [replay](https://github.com/eliottcassidy2000/each-problem/commit/91a7bc93f1d5999ff486c0630d72b041c08f1706) have now completed H=110 in slots mode: 7363 rational times, 4714 distinct masks, 1804 minimal masks, 59,995,818 nodes, zero wildcard leaves, 12 hits. The hits are exactly d*[1,...,13] for d=1..8 and d*{1,...,11,13,24} for d=1..4. Thus all other 13-sets in [1,110] have strict safe measure. This is the actual continuum threshold via the sum-clock antichain, not the flawed S384 union bound. The run at 128 is not certified yet. Companion includes the 110 output.

## 5. Three archive lenses, active cross-repository layers

* [S67 Walsh degree migration](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5): the archive's quadratic Parseval invariant is uniform but higher marked modes differ. Here the divisor cost is already nonuniform. Can an exact character decomposition show when the corrected mass sum fails yet the union has a gap?
* [S71k Baer subplane cyclotomic factorization](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada): a partition into lower-dimensional subplanes motivates using actual lower-conductor fibers. This is an analogy, not a Baer geometry proof.
* [KPS S107 grid-invisible pinch](https://github.com/eliottcassidy2000/math/commit/a81a726d0e4d6e6afd13be46c553617ea58b2595): collision at rational differences is exact, but the beat creates redundancy without bounding all other fiber prices. The archived stronger implication fails even at an utterly literal sum clock.
* Peer [16-gap residue buckets](https://app.slack.com/archives/C0CR5PHT4LR/p1798316480829899): keeping the shared mod-81 register constrains which dot products may be summed; the CRT overlap formula here is the exact analogous retained boundary, not a transfer of a Collatz density assertion.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) supplies the marked-read versus sufficient-statistic distinction; [translations](https://github.com/eliottcassidy2000/translations) explicitly separates reversible maps from projected witnesses. Here reduction to compatible CRT fibers is reversible at modulus l but loses the independent lifts at q, recovered by phi(q)/phi(l). [Numerology](https://github.com/eliottcassidy2000/numerology) prompts the 16-unit/4-fiber seam at 32; the actual reason is the quotient U_16/{±1} of order four, not an unexplained echo.

Next: test the corrected union criterion on adversarial primitive families using actual fiber prices. A failure of that stronger sufficient condition is not a failure of LRC. The global finite-height bank remains independent and retains every named blocker.
