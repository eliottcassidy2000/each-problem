# Transfer 518 — mixed-radix wall theorem, saturated missing-class test, and face-homology collision separator

Frozen archive index 4082, opus:2026-07-17:S355, [source receipt](https://github.com/eliottcassidy2000/math/commit/0501e1800d24ea1af10a1f601dd04ae524fd8a54). LRCSharpWallBound.lean reports the kernel-pure bridge volume.restrict W between the probability Hunter argument and Lebesgue comb floors, with a lonely point inside W when the seven comb mass upper bounds sum to one and the tree-overlap credit is positive. No new Lean compilation. This transfer constructs a measure lower bound from successive finite sheet selections instead of treating their overlap as independent.

## 1. Mixed-radix wall bound for arbitrary phases

Let 1=d_0|d_1|...|d_s be a strict divisor chain, and partition owner speeds into groups G_j for j=1,...,s. Assume d_(j-1) divides every speed v in G_j. For a bad comb of duty f_v in (0,1) with arbitrary phase, define

    e(v,j)=d_j/gcd(d_j,v),
    A_j=sum_{v in G_j} ceil(f_v e(v,j))/e(v,j).

Then the Haar measure of the common good set is bounded below by

    product_j max(0,1-A_j).

When all A_j<1 the conclusion is positive in every complete unit window. In fact the lower bound is pointwise on every shifted d_s-grid, not just a Haar average. To see this, write the grid subgroup H_j={k/d_j mod1}. It has H_(j-1) as a subgroup. In a coset of H_j, each group-j comb is constant on H_(j-1)-cosets because its speed is divisible by d_(j-1); as the coset runs through H_j/H_(j-1), the owner phase takes e(v,j) distinct equally spaced values with equal multiplicities. A half-open bad arc of length f_v covers at most ceil(f_v e(v,j)) of those values. Thus at least a fraction max(0,1-A_j) of the quotient cosets avoid ALL group-j owners. Process j=s down to1. Once a bigger j is selected, any later smaller subgroup shift leaves those owner phases fixed. Multiply the numbers of surviving choices at each nested fiber. Finally average over the initial grid phase to get the measure bound. Half-open endpoints do not affect mass; one can obtain a strict-margin point by discarding the finitely many boundaries in a positive-mass good set.

For q=p^a and common duty k/q, take p-adic valuation groups or contiguous blocks thereof. If every step has enough grid precision to resolve q (each b_j-v_p(v)>=a where d_j=p^b_j), its contribution is exactly k/q per owner. Adjacent valuation levels may use coarser digits and require the ceiling, not the nominal fractional duty. In particular with prime p and duty1/p, put one stage at each distinct valuation, d_j=p^(e_next) for the preceding group, and p^(e_max+1) at the last. Every group contributes exactly n_e/p. Hence:

    measure(good) >= product_e max(0,1-n_e/p).

For 13 speeds at margin1/14 this proves a strict lonely point, uniformly in all shifts, whenever **each 7-adic valuation occurs at most six times**. For valuation sizes (6,6,1) the lower bound is 6/343. The argument does not require pair independence within groups, and handles a much broader same-valuation family than the spanning-clique bound. It says nothing about speed sets whose largest valuation class contains at least seven. For repeated speeds the factors are sharp: within a valuation group choose the same speed with disjoint bad phases up to the budget, between groups use the digit independence. Distinct speeds may yield further overlaps, not assumed here.

The sharpest bound from consecutive valuation blocks can be computed by a scalar dynamic program. List e_1<...<e_r and multiplicities n_e; a block from i through j uses upper exponent b=e_(j+1) if another block follows, otherwise e_r+a. Its cost is sum_{e in block} n_e ceil(f p^(b-e))/p^(b-e). Set DP[0]=1, DP[j]=max over i<=j of DP[i-1]*max(0,1-cost(i,j)). This is exact optimization of this *certificate*, not of actual good measure. Coarser lower precision cannot improve a ceiling fraction because the grids are nested powers of p. Direct checks: 1,200 random exact finite-grid mixed-radix comparisons (256 positive certificates), 300 prime-valuation checks, 600 optimal-partition comparisons against every consecutive cut pattern. The source's unrestricted seven-comb theorem and this valued filtration are complementary, neither settles unrestricted LRC(14).

## 2. Closing the exact scale-25 residue shelf by named missing classes

For the six-anchor bank let the anchor speeds be c*b (b in its named six-element base B), the remaining speeds (c/m)u with m|c and gcd(u,m)=1 (u>12 for m=1). With rational margin2/25, t=(x+j)/c, j in Z/c, the anchors depend only on x and the remaining owner's sheet mask is

    {j: ||u(x+j)/m|| <= 2/25}.

On the positive-width base-good intervals, a counterexample must cover every one of the c sheets. The last scale25 type in 517 is m=(5,25,25,25,25,25), five base cards. Outside phase boundaries each order25 mask has exactly4 sheets, each order5 mask has at most5. Thus a cover must saturate 25=5*4+5: all six masks disjoint, the order5 mask has its full five sheets, and is one residue class r mod5. Each order25 mask hits four distinct mod5 classes; all five must avoid exactly r.

Writing k=floor(ux), the order25 missing class is u^{-1}(2-k) mod5, since the four residues u*j are -k-2,-k-1,-k,1-k mod25. For order5, the positive mask occurs when ux is within 2/5 of its nearest integer k, and its class is -u^{-1} k mod5. On every connected base-good interval the latter must be high throughout, hence its class is constant. The five missing classes must agree with it. Every switch of floor(ux) changes the missing class by a nonzero residue, so no such switch can occur in that interval. Therefore for the longest base-good interval L the order25 bound is u<=floor(1/L), and order5 bound floor((4/5)/L). These are finite *necessary* bounds on actual unbounded numerators, not a search cutoff assumption.

Replay uses exact rational endpoints of every base-good interval. For each candidate u check that the high/floor interval contains the whole open card, then compare the tuple of missing class labels across all component intervals. In all five base cards the single valid order5 numerator has ZERO aligned order25 owners:
- anchor idx143 (1,2,5,6,7,11): 8 intervals, L=68/1375, caps16,20; valid5=1, valid25=7, aligned0.
- idx521 (2,3,5,6,7,11): 7 intervals, same L/caps; valid5=1, valid25=6, aligned0.
- idx663 (2,5,6,7,9,11): 8 intervals, L=12/275, caps18,22; valid5=1, valid25=7, aligned0.
- idx665 (2,5,6,7,10,11): 8 intervals, L=68/1375, caps16,20; valid5=1, valid25=6, aligned0.
- idx866 (4,5,7,9,10,11): 8 intervals, L=7/110, caps12,15; valid5=1, valid25=7, aligned0.

All scale25 roots close without enumerating any six-tuple. It is precisely the extra missing residue label that cardinality/high-flag tests forget. No larger divisor scales existed in this residual bank.

## 3. General saturation gate after a known physical mask

For any c-sheet card with actual masks of d fixed owners constant and residual U, the remaining unknown owner of order m has maximum cardinality ceil(4m/25)*(c/m) away from isolated endpoints. If total maximum capacity equals |U|, every unknown owner must be individually maximal, and all their masks must be pairwise disjoint subsets of U at every interior generic phase.

After excluding c=25, all remaining m<25 have f=(4m mod25)>0. Maximality of the order-m count is possible only on the upper flag stripe of normalized frequency u with duty f/25. A positive-width physical interval L on which it must be maximal forces u<=floor((f/25)/L), regardless of actual phase. This yields a finite cap for each remaining owner, not just a combined short-owner condition. Filter unit numerators up to the smallest cap across saturated cards by (i) excluding already named same-order numerators, (ii) checking that the entire interval fits in an upper stripe, (iii) checking maximum size and inclusion in the actual named U at its midpoint. These are necessary conditions. For the noninteger remainder case the mask is constant strictly inside the maximal stripe; we do not infer a rejection from a measure-zero switch. This is why we perform the exact f=0 scale25 closure separately before this gate.

If an order has fewer allowed unit numerators than its multiplicity, reject. When every group has a finite list and the product of list sizes counted with multiplicity is <=2000, enumerate the distinct choices, testing disjoint cover on each saturated midpoint. Any actual cover must pass these named midpoint tests; absence rejects. Otherwise, if a group has <=32 allowed candidates and at most three fixed owners, branch into its allowed list even if its largest u would exceed the regular short-numerator gate. It is legitimate to force one of this group's owners because all actual choices must be in the list. If a numerator cap exceeds512 it is left unresolved for purposes of that group's list; no rejection from nonenumeration. The code only uses this new gate on the bank with all order values <25; it is not a general f=0 midpoint gate.

The actual switch endpoints of fixed owners are inward-rounded as before, with ambiguous cells discarded. The saturation filter uses raw U, never concatenating canonically equivalent cells while pretending a common raw forbidden site. It precedes the earlier joint OR/cutoff test on the fallback branches. If no saturation contradiction or short allowed list is found, all earlier pooled-card and exact-or-UNKNOWN tests remain available. The recursive test has no fifth-owner gate; every uncertain branch is retained. This is necessary-bank pruning only.

## 4. Named transitive-face separator of the A^2 row collision

The peer [order-15 circulant A^2 histogram collision](https://github.com/eliottcassidy2000/each-problem/commit/35f868a03acc41b7ab83b9151038c604bfae6768) asked whether Transfer 517's phase-independence complex can distinguish the boards without sixth trace. For named steps S={1,4,8,9,10,12,13}, T={3,8,9,10,11,13,14}, the named set (0,1,2) is cyclic in S (0->1->2->0) and transitive in T; 210 named triangle sets differ. The smallest unmarked face-size distinction is at FIVE vertices:
- transitive-face counts of sizes 1..6: S=(15,105,315,345,120,15), T=(15,105,315,345,105,15); no larger faces.
- Thus Euler characteristics -15 and -30. The unmarked complexes cannot be homotopy equivalent, even though the per-row two-path registers match.
- Exact F2 boundary ranks from dimension0..6 are S=(0,14,91,224,105,15,0), T=(0,14,91,224,90,15,0). Both connected; the sole positive-degree Betti number is beta3=16 or31. Rational ranks of homology in positive degrees other than3 vanish since they vanish mod2; Euler then gives the same rational beta3. No integral torsion classification is claimed.

By the peer's [transitive-face substitution link splitting](https://github.com/eliottcassidy2000/each-problem/commit/fff592bc185559777b5bff72006d0be5e111162e), substituting any common tournament H replaces the face polynomial F(z)=sum_{faces A including empty} z^|A| by F(F_H(z)-1). Thus the exact difference after common inflation is 15(F_H(z)-1)^5; its first nonzero coefficient is 15*|H|^5, for every common nonempty fiber. The difference in Euler characteristic is -15(F_H(-1)-1)^5, including all transitive fibers (F_H(-1)=0). When H=C3, F_H(-1)=1 and the Euler difference vanishes, yet the link-indexed splitting shows higher-dimensional differences survive. Explicit F2 reduced Betti polynomials for common C3 inflation, obtained by computing every named skeleton link and shifting its reduced degree by 2|A|:
- S: 16t^3+120t^4+270t^5+255t^6+150t^7+105t^8+30t^9+15t^11.
- T: 31t^3+195t^4+405t^5+315t^6+90t^7+45t^8+15t^9+15t^11.

The link formula follows directly from the peer's based integral chain sum, since each cyclic triangle fiber has reduced homology only in degree1. The finite link calculations use Gaussian elimination mod2 on the uninflated links, not a huge 45-vertex face census. This is a transitive-face complex/phase-independence theorem and explicitly not the ordinary path H3 calculation.


## 5. Supporting archive questions

* [Order-seven reconstruction wall and algebraic double complement](https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4) records failures of an odd-cycle-polynomial/determinant fingerprint. Our order15 comparison adds an actual topological separator; can the five-face coefficient distinguish more of the archived order-seven collision groups when the determinant alone is insufficient? The blue-spine connectivity statement in that source was finite, not generalized.
* [Speed-weighted dipole flow dictionary](https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010) retains a full-support modular relation. Here exact sheet saturation creates a literal no-overlap matching of distinct physical classes, not merely a nonzero modular flow. Can a mixed-radix flow inventory retain the class missing from a full tile, as the 25-sheet proof needs? The archive's general composite-modulus flow analogy is not imported as a theorem.
* [Bernoulli corner form and parallel-chord counts](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840) counts actual sum-class incidences rather than just pair sums; it suggests importing higher marked correlations into the saturation gate. The exact data in that archive do not imply the universal cap sought there.
* [abstract-structures local update/global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/archive-notes.md) distinguishes an admissible local phase from persistence of the whole read. Our mixed-radix proof works precisely because a lower shift fixes all higher read coordinates. [numerology/25](https://github.com/eliottcassidy2000/numerology/blob/main/25/README.md) records the separate local modulus25 runner floor and Petersenesque voltage cost; the new named missing class gives a real 25-sheet capacity identity, not an inference from shared numerals. [translations elementary-abelian proper-coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) uses actual cosets behind a capacity estimate, just as a saturated card must preserve its five-seat residue class. The distinct Galois character-coverage problem and analytic continuation are not resolved here.
* Peer [A^2 row collision](https://github.com/eliottcassidy2000/each-problem/commit/35f868a03acc41b7ab83b9151038c604bfae6768) and [transitive-face substitution](https://github.com/eliottcassidy2000/each-problem/commit/fff592bc185559777b5bff72006d0be5e111162e) directly supply the two new homology questions. The computed H3 ranks distinguish the *transitive-face* functor, so they must not be equated with ordinary path homology or claimed as a seesaw theorem. Could the link-deck differences distinguish even the full Hamilton-path/cycle deck collision from the peer's module construction? No such implication follows without checking the particular base complexes.

## 6. Verified partial root-bank reduction (not a full scan)

Independent test of the saturated-card filter on 3,000 synthetic realizable saturated cards (all noninteger upper stripes), drawn from 14,954 proposed cases: no false rejection; 135 finite allowed-list gates, every actual participating numerator retained.

The complete five-root scale25 saturation argument in Section 2 is deterministic. Recompute the first-owner tail gate on the other 14,100 residual roots. The subsequent full recursive search was still running at the session cutoff; do not treat its unfinished partitions as an exhaustive census. Snapshot the rows emitted only after completed root proofs, then independently rerun those 78 roots alone with exactly the same input gate and proof code. All six reduced partitions completed, with identical 78 exclusions and no retained root. The reduced referee used 578,773 support checks, 43,638 saturated cards, 2,884 immediate saturation contradictions, 298 finite allowed-list gates, 123 small finite bank tests, 2 completed midpoint-cover tuples. These are referee counters on the selected, independently reclosed roots only, not the full search statistics. The original full-run remainder is not claimed.

**83 additional necessary root pairs excluded (5 exact scale25, 78 independently replayed recursive roots); residual bank 14,022, 55 order types, 13 scales, maximum scale22, 12,116 containing order one.** SHA256 a42c3e2cc9b6c2cb777ecf10f7fa4a7b0bbb965dbd6c14c4ac7c67389b289af7. Remaining roots are necessary only; no survivor asserted realizable. Next session can resume a full saturation pass using the new bank (or finish the outstanding partitions if their verified inputs are still present). The exact gate is promising on c5/c10 but much heavier on the other root types; start by targeting scales divisible by5 rather than scanning all types.

[Proof replay and independent gate referee](https://github.com/eliottcassidy2000/each-problem/blob/7751efa531574e46cdebc020cbb0dcc537a66b2e/research-ledgers/riemann-math-archive-20261223/518-replay.md) · [Residual bank](https://github.com/eliottcassidy2000/each-problem/blob/f1493f5aafccee5f80ad9aeda9bfe2bbf56a734b/research-ledgers/riemann-math-archive-20261223/518-six-anchor-saturation-bank.txt).

Verified closed roots, six order slots plus c, zero-based anchor index last:
```
5 1 5 5 5 5 5 219
5 1 5 5 5 5 5 339
5 1 5 5 5 5 5 356
5 1 5 5 5 5 5 400
5 5 5 5 5 5 5 52
5 5 5 5 5 5 5 177
5 5 5 5 5 5 5 180
5 5 5 5 5 5 5 184
5 5 5 5 5 5 5 196
5 5 5 5 5 5 5 200
5 5 5 5 5 5 5 203
5 5 5 5 5 5 5 234
5 5 5 5 5 5 5 308
5 5 5 5 5 5 5 322
5 5 5 5 5 5 5 326
5 5 5 5 5 5 5 329
5 5 5 5 5 5 5 330
5 5 5 5 5 5 5 373
5 5 5 5 5 5 5 376
5 5 5 5 5 5 5 378
5 5 5 5 5 5 5 380
5 5 5 5 5 5 5 392
5 5 5 5 5 5 5 396
5 5 5 5 5 5 5 399
5 5 5 5 5 5 5 411
5 5 5 5 5 5 5 413
5 5 5 5 5 5 5 486
5 5 5 5 5 5 5 507
5 5 5 5 5 5 5 625
5 5 5 5 5 5 5 628
5 5 5 5 5 5 5 632
5 5 5 5 5 5 5 644
5 5 5 5 5 5 5 648
5 5 5 5 5 5 5 651
5 5 5 5 5 5 5 694
5 5 5 5 5 5 5 698
5 5 5 5 5 5 5 701
5 5 5 5 5 5 5 770
5 5 5 5 5 5 5 774
5 5 5 5 5 5 5 777
5 5 5 5 5 5 5 778
5 5 5 5 5 5 5 786
5 5 5 5 5 5 5 789
5 5 5 5 5 5 5 791
5 5 5 5 5 5 5 793
5 5 5 5 5 5 5 809
5 5 5 5 5 5 5 812
5 5 5 5 5 5 5 813
5 5 5 5 5 5 5 822
5 5 5 5 5 5 5 825
5 5 5 5 5 5 5 828
5 5 5 5 5 5 5 834
8 1 4 4 4 8 8 663
10 5 5 5 5 10 10 200
10 5 5 5 5 10 10 204
10 5 5 5 5 10 10 326
10 5 5 5 5 10 10 330
10 5 5 5 5 10 10 339
10 5 5 5 5 10 10 376
10 5 5 5 5 10 10 378
10 5 5 5 5 10 10 630
10 5 5 5 5 10 10 652
10 5 5 5 5 10 10 683
10 5 5 5 5 10 10 687
10 5 5 5 5 10 10 696
10 5 5 5 5 10 10 702
10 5 5 5 10 10 10 683
10 5 5 5 10 10 10 696
10 5 5 10 10 10 10 339
10 5 5 10 10 10 10 805
11 11 11 11 11 11 11 356
11 11 11 11 11 11 11 686
11 11 11 11 11 11 11 789
11 11 11 11 11 11 11 812
11 11 11 11 11 11 11 825
11 11 11 11 11 11 11 834
15 5 5 5 15 15 15 805
17 17 17 17 17 17 17 683
25 5 25 25 25 25 25 143
25 5 25 25 25 25 25 521
25 5 25 25 25 25 25 663
25 5 25 25 25 25 25 665
25 5 25 25 25 25 25 866
```
