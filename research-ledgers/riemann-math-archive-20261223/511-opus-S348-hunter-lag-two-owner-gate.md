# Transfer 511 — circle/line and overlap bridge, exact Hunter lag hierarchy, two-owner gate

Frozen archive opus:2026-07-17:S348, index 4075, [source](https://github.com/eliottcassidy2000/math/commit/049d0e54ae155a30a671382705ea2ff6350a0553). The historical report proves the abstract Hunter assembly on a probability space and records a green standard-axiom Lean build for LRCHunterAssembly. It identifies two remaining named measure bridges at that snapshot: the exact folded sawtooth formula as circle measure and the reconciliation between the circle probability measure and real-line Lebesgue windows. The following supplies stand-alone mathematical bridge proofs (the folded formula generalizes the earlier Transfer 505 calculation); it is not a new Lean verification.

## 1. The two mathematical measure bridges

Let D_v(h)={t mod 1: ||vt||<=h}, 0<=h<=1/2, integer speed v>0. Multiplication by v is measure-preserving for normalized Haar measure: divide [0,1) into v intervals of length 1/v and rescale each; immediately mu(D_v)=2h. For a,b, scale by g=gcd(a,b), and write A=a/g,B=b/g. The joint distribution is unchanged by x -> gx mod1. Thus reduce to coprime A,B.

The centered intervals for D_A,D_B have radii h/A,h/B and centers j/A,k/B. Their center differences are distinct residues of (jB-kA)/(AB) modulo 1, because CRT gives a bijection. For real centered intervals of respective radii r,s and center separation d, their intersection length equals (r+s-|d|)_+ - (|r-s|-|d|)_+. Lift the circle centers periodically to the real line. Summing over all possible integer displacements accounts exactly for wraparound; interiors of intervals belonging to the same speed are disjoint, so no positive mass is duplicated. Multiply the intersection lengths by AB: the required sum is

    AB mu(D_a intersect D_b) =
      sum_{k in Z} [(h(A+B)-|k|)_+ - (h|B-A|-|k|)_+].

The finite sum J(s)=sum_{k in Z}(s-|k|)_+ satisfies J(s)=s^2+frac(s)(1-frac(s)) for s>=0. Write s=N+r and sum the central N and symmetric arithmetic progressions. Hence

    mu(D_a intersect D_b)=4h²+
      [fold(h(A+B))-fold(h|B-A|)]/(AB),

where fold(x)={x}(1-{x}). In particular at h=1/14, folding the integer residues mod14 gives the archive's (4AB+F(A+B)-F(B-A))/(196AB) with F(r)=(r mod14)*(14-(r mod14)). The subtraction uses the reduced speeds. This also proves the signed overlap formula at arbitrary h, independently of a finite interval enumeration. The general pair floor is 4h²-1/(4AB). 5,780 exact integer-grid comparisons across six fixed rational margins and 2,000 randomly selected rational margins confirm the arithmetic.

For the circle/line bridge, let E subset circle be the uncovered set and extend its representative in [0,1) periodically to a real-line measurable E*. Do not use the entire real complement as probability mass. For any L>0 put W_L(x)=int_0^L 1_{E*}(x+s) ds. Tonelli over x in [0,1), s in [0,L] gives

    int_0^1 W_L(x) dx = int_0^L mu(E) ds = L mu(E).

The inner identity uses translation invariance mod1 and can be proved by splitting the real translated interval at its integer boundary. Thus positive Haar uncovered measure implies an actual positive-width real window, including wraparound via the periodic extension. The two source measure bridges are resolved here at the mathematical level, not asserted Lean-formalized. No unrestricted Lonely Runner conclusion.

## 2. Exact Hunter deficit and a hierarchy of marked skip costs

For measurable sets A_1,...,A_n in a probability space write S(x)={i:x in A_i}. For any spanning tree T, the pointwise difference between the multiplicity excess (|S|-1)_+ and number of edges in T[S] is (components(T[S])-1)_+ (empty S contributes zero). Therefore

    mu(uncovered) = 1-sum mu(A_i)
                   + sum_{ij in T} mu(A_i intersect A_j)
                   + int (components(T[S])-1)_+.

In particular the abstract Hunter bound is exact iff every positive-measure nonempty membership mask is connected in T. This supplies a literal defect measure for the archived top-level wire.

Now fix any permutation pi of the labels. For each pair of positions i<j mark the event E_ij: both endpoints belong to S, and none of the internal positions i+1,...,j-1 belong to S. These are exactly consecutive occupied positions in that ordered list. Pointwise their full count is (|S|-1)_+. Thus the exact, positive decomposition is

    mu(uncovered)=1-sum mu(A_i)+sum_{i<j} mu(E_ij).

Truncating at j-i<=b gives a monotone hierarchy of rigorous lower bounds B_b(pi); at b=1 it is path Hunter, at b=n-1 it is equality. At b=2 the new term is the actual pair overlap minus triple overlap, not the triple probability alone. At b=3 the term is an intersection with two middle exclusions and so needs the four-site signed inclusion-exclusion; both middle exclusions stay named. The exact remaining defect equals the total mass of skipped links spanning more than b.

**Tree bandwidth comparison.** If T has an ordering pi of bandwidth <=b, then T[S] is a subgraph of the induced b-th power of that path. The components of the latter are exactly the runs of successive occupied positions whose gaps are <=b. Its component deficit is the number of consecutive occupied gaps exceeding b. Hence B_b(pi) dominates the tree's overlap correction pointwise. In particular the optimized lag-b certificate dominates every tree of bandwidth <=b. For seven vertices every labeled tree has bandwidth <=3: enumerate all 7^5=16,807 length-five Prüfer codes, decode each tree, and find a layout with every edge span<=3 by exact exhaustive permutations. 1,201,774 attempted layouts produce a witness for every tree. Therefore optimal lag-three dominates optimal unrestricted Hunter tree for all seven measurable sets, not merely circular danger arcs.

Lag-two cannot dominate every tree for arbitrary measurable sets. On 7 labels take the six pair-only atoms {0,i} of mass 1/12 each, and the empty atom of mass 1/2. Total set measure is one. A star has overlap correction 1/2, whereas any lag-two path sees at most four of those center-leaf pairs, hence at most 1/3; lag-three sees all six. This example is a set family, not claimed realizable as runner danger arcs.

The hierarchy optimizes exactly by a marked last-b subset DP: append vertex v to a partial permutation. The new contributions have v as right endpoint and distance at most b; each is determined by the ordered previous b names and the relevant atom intersection. Keep maximum score for every (visited subset, last b names). For b=2/3 the DP has O(2^n n^b) states and O(2^n n^(b+1)) transitions (for fixed b), with the empty and short prefixes initialized directly. This is not a scalar path-length heuristic.

### Exact seven-runner census

Use circular h=1/14, speeds distinct, so total bad mass equals one. Sweep integer endpoints on D=14*lcm(V), obtaining all exact membership atom weights, then run the optimized path/skip DP and maximum spanning tree. On all 1,716 seven-subsets of [1,13], plus 1,000 seeded seven-subsets of [1,80] (2,716 cases):
- optimized lag-two beats optimal Hunter tree in all 2,716; it is exact on 155.
- optimized lag-three improves lag-two in 2,561 and gives full exact uncovered on 1,079.
- AP 1..7: tree 457/1470, lag-two=exact 82/245.
- {1,2,3,4,5,6,13}: tree 424/1365, lag-two 1949/5460, lag-three=exact 51/140.
- {8,10,19,39,40,51,70}: largest observed lag-two minus tree gain 327083/3527160.
- Smallest observed lag-three certificate 14689/76440 at {1,5,7,8,9,11,13}, whose true uncovered is 45107/229320.

The lag-two superiority for circular sets in this census is finite evidence only, the bandwidth-three statement is universal at seven vertices. The DP's first 35 inputs are independently checked over all 5,040 full orders per input against the atomwise identity.

## 3. Two actual low owners in six-anchor branch certificates

Transfer 510 established that every remaining six-anchor candidate pair has one positively-weighted bounded first owner (some group-specific cap <=518). Recompute that exact grouped suffix bank on the 19,217 current residual pairs (input copied as final509.out in replay for compatibility). For each named first numerator (m,u), retain the base-good subset on which its high indicator is zero. All interval endpoints are inward-rounded on Q0=693000, i.e. the excluded high stripe is rounded outward. This is an actual positive-width conditional card, not an arbitrary finite collection of point probes.

Restrict the high-pattern family to patterns with first owner's bit zero and remove that coordinate. For every remaining conditional facet in {0,1,2}^5, compute suffix top masses from exact numerator stripes u'<=128 and the discrepancy tail bound above 128. Exclude the first owner's actual numerator from its equal-order group. If at U=0 the upper support is already below the required mass, reject that first-owner branch. Otherwise if there is a cap U<=96 (later 128) for which restricting all positive-weight owners to u'>U fails, at least one *second* positively weighted owner must have numerator <=U. If no cap found, retain unknown.

Branch across every admissible second owner, requiring distinct actual numerator in equal order. On the positive-width portion where both H bits are zero, restrict the minimal pattern family accordingly and remove both coordinates. Test residual {0,1,2}^4 facets on the full intersection and its three largest components, retaining exact u<=128 and conservative large-u dummies. Any branch without a contradiction is retained. If every second candidate fails, that first owner is impossible. If every permissible first owner fails the root is excluded. All sorts and cap tests use integer bounds, never discard a feasible cover by assuming a relaxed pattern occurs. Prior finite U2048 restrictions may be ignored in a relaxation (not overwritten).

Pass with second cap<=96: 19,217 roots, 208,378 first branches / 190,992 rejected, 123,999 second gates, 3,451,052 second branches / 3,435,086 rejected, 108,033 first branches killed through conditional second replay, 8,977,770 exact support checks. 1,831 root pairs closed. Upgrading common cap to128 keeps the same closure set.

Finally allocate separate second caps by group: starting at the common cap, reduce each group's threshold by exact binary search while the total weighted upper remains strictly below the facet target. Try every order of groups and keep cheapest finite branch bank. Each actual surviving branch must have a positively weighted second owner below its own cap. 222,512 first branches / 205,448 rejected; 131,847 second gates; 3,241,613 second branches / 3,225,971 rejected; 116,205 first branches killed through the conditional second replay; 9,311,063 exact support checks. **2,153 root pairs closed**, including all 1,831 previous closures.

Final **17,064 necessary pairs**, 96 types, 24 scales, max scale42, 14,700 with order one. This is an 11.2% reduction in the remaining finite type/root bank, not proof of the conjecture. Many branches do not yet have a finite second gate and no untested candidate is dropped. Next: third-owner gate and relative physical sheet masks of two actually fixed owners, rather than just a joint zero-state restriction.

Bank: `511-six-anchor-two-owner-bank.txt`, SHA256 a2dc33c34ec12d57b18d0ccddb7df91f52781fa36c521e1315d05410a4bb4e0f. Preserve Transfer 509's finite numerator restrictions for the surviving roots. Source code and exact closure list in `511-replay.md`. Copy the Transfer 510 residual as final509.out, extract high-all.out and facets508.out from the Transfer 508 registry sections. Compile group-low510 from Transfer 510, run the six [0,154),...,[770,924) partitions and concatenate group-low510-*.out to group-low510.out. Compile second511.cc, second128.cc, second-group.cc (each includes deep509.cc from previous replay), run six partitions for each. The common-96/common-128 closure sets coincide and are contained in the grouped closure list. Subtract below-root marked bits from final509.out to recreate final511.out.

## 4. Cross-archive bridge questions

* [Affine coincidence rung in count coordinates](https://github.com/eliottcassidy2000/math/commit/1cd4616f8d255d9c5829ba44a39f43d0210cb77c) distinguishes named short relations from mass cancellation. Our second marked numerator gate is a finite count constraint on a conditional live card; can a relation count replace the unbounded high-frequency owner tail?
* [K7 / 21 pairs / Fano seven triples](https://github.com/eliottcassidy2000/math/commit/14af22863de1bee480bf36dc011b1c5238adae25): the exact incidence property partitions all 21 pairs by seven lines. Can a seven-label Hunter skip estimator use a Fano-sized triple bank without losing the path's intervening labels? This is not a claim the Fano geometry gives the optimal permutation.
* [OCF support-degree bound](https://github.com/eliottcassidy2000/math/commit/86b18e4668a867e22ffd6783f1e9b085cceb1bf3): disjoint directed odd cycles consume at least three vertices each. The marked path-cover correction uses a distinct type of support: consecutive occupied labels, so repeated physical marks cannot be counted twice. Only the support principle is imported, not any archived unrestricted Hamilton count assertion.
* Supporting layers: abstract-structures atlas separates partial perspectives from surviving information; numerology/7 separates the seven-sector circle from the unrelated order-seven group; translations' prime-knot/midpoint register keeps the actual interior defect. Here the positive skipped-gap defect is an exact finite observable.
* Peer [adversarial-lift cost potential](https://github.com/eliottcassidy2000/each-problem/commit/55c66e3d72a37d06e4621316d0ea59f33db643cb) uses actual future trits rather than independent low-phase data. Our second branch similarly retains its first physical owner; could such a finite potential replace repeated positive-width cap computations on all remaining owner configurations? This is a question, no Collatz or LRC equivalence.
