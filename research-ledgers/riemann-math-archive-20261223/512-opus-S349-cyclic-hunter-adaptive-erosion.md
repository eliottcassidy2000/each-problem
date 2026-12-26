# Transfer 512 — cyclic Hunter deficit, adaptive erosion probes, and third-owner gate

Frozen record 4076, opus:2026-07-17:S349, [source](https://github.com/eliottcassidy2000/math/commit/6475d3f99117335dfa61bfa3aec4f9c3cc0ae32f). Historical source reports the kernel-pure existence capstone: positive uncovered measure gives a lonely point; total mass need only be <=1. Circle/line window reconciliation is needed for nesting, not for existence. It also corrects a sampled 7% dead fraction to the exact circular erosion formula. This is a source transfer, not a new Lean run. We develop three exact constructions from the distinction between existence, erosion, and marked windows.

## 1. Cyclic Hunter loss at every label count

Extend the previous [linear Hunter skip hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/e8277eb36284d3b3fd7987f2c9fdaed9e42204db) and the peer's [seven-label cyclic improvement](https://github.com/eliottcassidy2000/each-problem/commit/795edc7c527b6e03f990f0be05ccc18f5bd4cff8) to all n. Fix a cyclic label order and a nonempty physical membership mask S of size s. List the s clockwise distances between successive occupied labels (for s=1 use distance n); each is positive and their sum is n. Write L_b(S) for the number of these gaps exceeding b. Retain all short-gap links but cap at s-1 links to avoid charging an entire cycle. This is a forest rank, equal to s-max(1,L_b). The exact deficit from the pointwise multiplicity excess s-1 is therefore (L_b-1)_+. The empty mask contributes zero. This cyclic credit dominates the same linear order because closing the path adds connectivity, with the cap preventing double count.

For a uniformly random order and fixed S, mark a uniformly random occupied starting label. The ordered positive composition of n into s gaps is uniform: one choice per composition after fixing that root position and assigning the other s-1 physical names. Let C(t,k)=0 outside t>=k>=0. A specified j-element set of gaps are all >b in exactly C(n-jb-1,s-1) compositions, by subtracting b in those entries. Inclusion-exclusion on the nonempty long-gap event yields the exact expected missing credit

    R(n,s,b) =
      sum_{j=2}^s (-1)^j C(s,j) C(n-jb-1,s-1) / C(n-1,s-1),

for s>=1 (s=0 gives zero). Indeed E[(L-1)_+]=E[L]-1+Pr(L=0). For n=7,b=2 this gives exactly P(s=2)/3 + P(s=3)/5 averaged over the membership law, reproducing the peer's result. For arbitrary n the average bound is a linear combination of the full multiplicity distribution; optimization retains the actual named atom weights. No independent-gap assumption is used.

### Sharp near-half-lag transition

If n<=2b+1, two long gaps cannot fit, so cyclic lag b is exact for *every* measurable family, not just danger arcs. In particular seven labels need only cyclic lag three. The worst-case necessary lag is floor(n/2), witnessed by a two-label mask aligned at maximum cyclic distance.

If n=2b+2, two long gaps must both equal b+1, so the only deficit atoms are exactly the opposite pairs. Their weights are the masses of the **pair-only** membership atoms, not the full pair intersections. Every perfect matching of n labels can be placed as opposite pairs in some cyclic order. Thus optimal cyclic near-half lag is the exact uncovered mass minus the minimum weight perfect matching on those named atom weights. This is a complete reduction, with no search over all orders needed.

If n=2b+3, two long gaps leave at most one other unit; the only deficit atoms are pairs at cyclic distance d=b+1 (one such direction suffices), and three-label masks with clockwise gaps d,d,1. Since gcd(d,n)=1, the opposite-step chart 0,d,2d,... is a Hamilton cycle of the labels. The pair atoms are exactly its edges, and the triple atoms exactly its consecutive triples. Conversely every Hamilton cycle is realized by assigning labels in this d-step order. So the minimum lost credit is the minimum second-order weighted Hamilton cycle cost

    sum_i [w2(v_i,v_{i+1})+w3(v_i,v_{i+1},v_{i+2})],

where w2 and w3 are literal **exact-mask** masses. Fix an initial vertex and first successor, use a visited-subset,last-two DP, and close with the two wrap triples. For n=7 this yields the peer's seven pair and seven triple positions but also a structural optimization algorithm extending to every odd n. At n=3 case b=0 is excluded; we take b>=1.

Exact replay: 1,118 random-order loss equalities over all subset sizes through n=15, 109,216 near-half named mask checks, 63 weighted matching or cyclic DP optima checked against every order at the tested sizes.

## 2. Complete erosion profile and the AP/GW twin

For any strict margin h>0 with nonempty good set of a finite speed family, its connected components have widths w_i(h)>0. Window starts whose entire clockwise L-window is good have measure

    E(h,L)=sum_i (w_i(h)-L)_+.

The derivative in L counts remaining components with a minus sign; its jumps recover the entire multiset of positive widths, but not positions. Moreover int_0^infty E(h,L)dL=sum_i w_i(h)^2/2. Higher integrated moments recover all moments of the width multiset. This is stronger than a scalar safe-mass read.

By the exact gap-envelope formula from Transfer 509, the terminal band immediately below M has w_i(M-epsilon)=epsilon sigma_i where sigma_i=1/v_left+1/v_right for the slopes active at that death (use the largest active speeds at M). Hence terminal erosion is epsilon sum_i(sigma_i-L/epsilon)_+, a named component-width register up to permutation.

Unexpected exact result: AP {1,...,13} and GW {1,...,11,13,24} share **the entire erosion curve** for every h in [2/29,1/14], not just M and terminal slope. Their terminal slopes are two copies each of 14/45,14/33,14/13. Sum 23324/6435; sum of squares 118971608/41409225. This is verified exactly by splitting at all candidate envelope knots and comparing multisets of affine width lines on each open interval. In the last separating interval (1/15,2/29) the only extra lines are two GW widths 1/60-29h/120, positive below 2/29 and dead at 2/29. All other widths agree there. Thus an entire neighborhood of the tight value is intrinsically blind to this pair even under arbitrary erosion length, while the first separation has a precise width and threshold. This is an exact rational computation, no claim these are the only tight families. 13,776 independent derivative-jump recovery checks on 200 randomly selected families also confirm the formula.

## 3. Adaptive named window read for an unknown translated run

A precise finite problem answers the peer's [adaptive erosion bank question](https://github.com/eliottcassidy2000/each-problem/commit/1a1b113f1bedf144ad4af45f3eed6e51a369e673) and contrasts with the [adaptive residue observer](https://github.com/eliottcassidy2000/each-problem/commit/b6103fcb82b4c73309ffb9a826d32f938d963b24). On a Q-cell circle let A be an unknown translate of a single L-cell contiguous run. Query a K-cell window (1<=K<=L<Q, L+K<=Q+1), receiving either a Boolean full-window answer or the exact number of covered cells. Goal: output some certified full-window start, not necessarily probe it. Put F=L-K+1, S=L+K-1.

A full-window Boolean query sees exactly F possible translations positively, so the all-negative path must use at least ceil((Q-F)/F) queries: otherwise >F translations remain and no common full-window start can be certified. This is sharp by choosing consecutive disjoint F-blocks of possible translations; a positive check is itself a witness, and the remaining contiguous block of <=F translations has a shared valid start.

For the count oracle its positive support has S consecutive translations, hence the analogous all-zero path lower bound d=ceil((Q-F)/S). A count-query policy of at most d+1 queries is available: query to eliminate contiguous S-blocks with successive zero answers until the remaining interval has <=F translations. A full count K is a witness. Every intermediate nonzero count k<K identifies at most two translates, the rising or falling affine ramp of the overlap trapezoid; the condition L+K<=Q+1 ensures no overlapping ramps. If both candidates share a valid full-window start, output it. Otherwise one full-window query for the first candidate distinguishes them, after which output a known valid starting position. Thus the optimal worst-case count budget lies between d and d+1, sharp up to one query. This is not a claim for unknown multi-component sets (many components can produce the same partial overlap).

Exact decision-tree subset DP for all 293 admissible triples Q<=14: 204 achieve the lower budget and 89 require the extra query; 103 strictly beat Boolean queries. At Q=24,L=K=12 count needs 2 versus 23 Boolean queries; at Q=31,L=K=15 count needs 2 versus 30. The information is the literal ramp position, not simply erosion mass. This establishes a genuine adaptive named-window gain without paying for every shift, on a declared source family.

## 4. Third bounded owner: additional finite exclusions

Transfer 511 left 17,064 necessary six-anchor (order type, root) pairs. Recompute the exact first group-specific gate from Transfer 510 on this residual bank, then branch on the marked first numerator. On the actual first-zero cards, build conditional facets on the remaining five high bits; obtain a second group-specific gate using exact numerator suffix supports through 128 and a conservative discrepancy tail. On each second candidate, keep the positive-width part where both owners have high bit zero, retaining pattern vectors whose two fixed bits vanish and testing the residual four-dimensional facets. If the second check fails to contradict coverage, try to force a third bounded owner on these conditional cards by the same exact suffix test. For a positively weighted group, minimize its cap while preserving strict mass infeasibility if every group's numerator exceeds its cap. Try all group orders. Only branch when a common cap <=128 exists; not finding a cap retains unknown.

For every permissible third actual numerator (respecting equality of orders and distinctness), cut its high stripe out of the two-zero card, with outward rounding of the excluded stripe. Restrict the pattern family to all three named zero bits, remove them, and test residual {0,1,2}^3 blocking inequalities on the full new card and its three longest components. The support test still excludes the first two known numerators from equal orders and conservatively allows the third again when maximizing the remaining support; thus any rejection remains sound. If no positive-width card or no contradiction, retain the branch. Close a second candidate only when all mandatory third branches fail; close a first candidate only when all mandatory second branches fail; close a root only when all mandatory first branches fail. Saved previous finite numerator restrictions may be ignored only as a relaxation. No retained high-pattern vector is presumed realizable. Integer mass rounding is upwards and excluded stripe endpoint rounding outwards.

The complete 128 pass explored:
- 235,596 first branches, 218,897 contradicted, 158,254 first branches killed by conditional second replay;
- 171,536 second gates; 5,735,803 second branches, 5,722,521 contradicted;
- 384,517 third gates; 6,285,211 third branches, 6,274,145 contradicted, 373,451 second branches killed by third replay;
- 41,969,247 exact support checks. **365 roots excluded.**

Residual bank: **16,699 necessary pairs, 94 order types, 24 scales, maximum scale 42, 14,374 with order one**. Bank `512-six-anchor-three-owner-bank.txt`, SHA256 6145ee6544f4f1d30faccb81f24c43ee85ce80730d837a60c26dcb319423b056. Preserve all earlier finite numerator caps for surviving roots. An optional deeper pass using 256 exact numerator support values, allowing a common cap <=256 and additionally excluding the actual third numerator from remaining equal-order supports, was started separately, not included in these counts.

Replay `512-replay.md`: use the Transfer 511 residual bank as final509.out for compatibility. Extract high-all.out and facets508.out from the Transfer 508 registry. Compile deep509.cc and group-low510.cc from the earlier replay; regenerate group-low510.out by running six partitions [0,154),...,[770,924) and concatenating. Compile third512.cc (includes deep509.cc); run as ./third512 lo hi for the same partitions, and subtract the closed root bit list in closed512.txt. The 256 variant is included as a follow-up executable; only verified complete results may change the bank. The six-anchor classification and unrestricted Lonely Runner remain open.

## 5. Cross-archive lenses

* [Product-defect at the unit-distance crossover](https://github.com/eliottcassidy2000/math/commit/1be4556f53b827b02633e5dfa84501581b3fcf1f) separates product constructions from irreducible configurations (one-point perturbation of a generic 27-site product fails). Can a multi-component erosion observer similarly separate genuinely mixed runs from the single-run optimal query model? The one-run bound here is not carried across that boundary.
* [Leg current law on tiling layers](https://github.com/eliottcassidy2000/math/commit/262542d8110ab76ea5ebc88ccd80563ba51010e1) retains the two endpoint currents and interior spectators. Could the near-half-lag cycle cost be re-expressed as a two-endpoint defect with a literal middle label? The named triple term is why a pair-only read is insufficient at odd size.
* [Syracuse overlapping 4-window alphabet and the junction audit](https://github.com/eliottcassidy2000/math/commit/9e98024d03d7fe9f178d6964746299a2f2f0c579) distinguishes letter concatenation from the actual physical orbit word. Our two-/three-owner cuts likewise combine actual zero sets rather than concatenating individually feasible profiles. No Collatz inference.
* Supporting layers: abstract-structures' shared-witness multiscale probes and same-address descent, numerology/42's explicitly distinct tag-side and hidden-state budgets, translations' marked triangle-degree to book-capacity transfer (aggregate versus named cap). The near-half-lag reduction preserves exact pair/triple atom weights. The peer's [cyclic seven-label Hunter](https://github.com/eliottcassidy2000/each-problem/commit/795edc7c527b6e03f990f0be05ccc18f5bd4cff8) is generalized here at arbitrary size; the [adaptive residue observer](https://github.com/eliottcassidy2000/each-problem/commit/b6103fcb82b4c73309ffb9a826d32f938d963b24) motivates separating the full count from one survival bit.
