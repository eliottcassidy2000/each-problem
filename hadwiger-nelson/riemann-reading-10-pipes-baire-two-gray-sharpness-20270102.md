# HN ordered reading 13 — sharp Baire complexity and exponential simultaneous-word cost

## Source receipt

Personally read all of Section 13, *Pipes and simultaneous angular interpolation*, PDF pages 72–77 of the owner-supplied 248-page [pinned HN proof](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75. Figure 9 (page 77) inspected visually. This completes personal ordered reading 13/47, next Section 14. No SAT or kernel replay.

The actual source separates:
- joint locally constant regular words on dense open domains and synchronized one-sided samples (Lemma 13.1);
- interpolation via ordered jumps and a reachability algorithm, using at most |W_X|-1 intermediate angles; the global choice is by transfinite allocation of fresh phases;
- D,P,T,S signatures, active vs quiet edges, linked pipes and extra contact sets;
- Lemma 13.3's named pair-token uniqueness, using the intersection of two distinct unit circles cannot contain a nontrivial arc;
- actual accumulation, not only the two samples, in the first heat-bit rule; simultaneous sampled swaps in the second;
- square records use four formal corners even for coincident directions, reachability only along the named square edges; reversing one axis adds six to the gap code modulo twelve.

The following is a refinement of the abstract angular-word hypotheses of 13.1 and [Shannon's countable-bank Borel theorem](https://github.com/eliottcassidy2000/each-problem/commit/47899cac0b290ce18ce2f5cae0c8299ec766ad8b), not a claim that every such word system is realized by an HN closed cover or obeys all later pipe constraints.

## 1. Exact worst-case descriptive complexity for countable banks

Take countably many centers, each having a finite alphabet of six-word values, locally constant on a dense open regular domain, with the six-slot rotation convention. Encode each finite alphabet by distinct real numbers. The usual Baire class of a sampling coordinate refers to this real-valued encoding, not the intrinsic notion of continuous maps into a discrete codomain.

**Theorem.** Synchronized interpolating samples can always be chosen with every fixed center's two encoded word functions of Baire class at most 2. Class 1 cannot be guaranteed, even for the RIGHT sample of one center before imposing interpolation.

For the upper bound, refine the peer's Borel construction:
1. For a finite prefix of the enumerated bank and a prescribed joint word w, the set U_w where this prefix is regular and equals w is open. Right cluster admissibility at theta is exactly
       C_(w,+)=intersection_(m>=1) union_(t in Q intersect U_w) (t-1/m,t).
   For the left side use (t,t+1/m). These are G_delta sets. The rational test works because U_w is open.
2. The lexicographically least admissible word for every finite prefix exists, and extends to the next center, by the same finite perturbation argument as source 13.1. Therefore any coordinate code of the default choice is a finite linear combination of indicators of finite Boolean combinations of G_delta sets (choose the least admissible prefix of sufficient length). The indicator of an open set is Baire 1 as a real-valued function, and a G_delta indicator is the pointwise limit of indicators of descending finite intersections of open sets, hence Baire 2. Finite products and sums preserve Baire 2, proving the assertion for the defaults.
3. Reduce the jump-crossing requirements to rational endpoints, all finite sublists and partitions of their finite joint alphabet. This is countable. For each nonforced requirement select one fresh phase from the source's continuum of nested-interval limits, prescribing its two synchronized word prefixes; forced crossings need no change. Extend each prescribed prefix by the finite perturbation argument. Only countably many phases change from the defaults. For a finite-valued coordinate the difference from the default is a finite linear combination of indicators of countable sets; a countable-set indicator is Baire 2 since it is a pointwise limit of finite-set indicators, which are Baire 1. Thus the jump repairs preserve Baire 2. The source's reachability construction now gives interpolation. The finite slot rotations and reflection are coordinate permutations, and extending from the fundamental [0,1) phase to the oriented sixfold circle changes at most finitely many seam values beyond the local pieces; these preserve this bound.

The numerical encoding is essential to stating Baire classes correctly. We do not assert continuous approximation by functions whose values must themselves be in the discrete finite word alphabet.

**Sharp example.** In a closed subinterval of the fundamental phase put a rescaled classical middle-thirds Cantor set C. Its complement inside the interval is a disjoint union of open gaps. Use two distinct words W_0,W_1; on a gap removed at generation g give its constant value W_(g mod 2). Extend regularly to the remaining phase and transport by cyclic slot rotations after every unit turn; exclude the seam points from the regular domain when necessary. Even adjacent-slot disjointness can be maintained by using, for example, two different permutations of six distinct singleton letters as W_0,W_1.

At the LEFT endpoint of any removed gap, the right-cluster word is uniquely its gap value. Both even and odd generation left endpoints are dense in C: in every basic Cantor interval, the next two removal levels include such endpoints. Hence every synchronized right sample is discontinuous at every point when restricted to C, since both distinct forced codes occur arbitrarily close there. A Baire-1 real function restricted to a nonempty compact perfect metric space must have a continuity point (Baire category theorem). Therefore no Baire-1 right sampler exists for this example, regardless of jump assignments, and the least uniform worst-case Baire class under the abstract hypotheses is exactly 2.

This exhibits a genuine obstruction distinct from merely choosing a non-Borel selector. It is NOT a claim that an actual HN crown can realize this pathological regular word map.

## 2. The intermediate-word bound has an exponential obstruction

In the source's abstract interpolation model, even simultaneous one-coordinate transitions do not make the joint path short. For r binary centers take the reflected Gray order g_i=i XOR floor(i/2), 0<=i<2^r. On 2^r successive regular intervals inside a single phase, use joint word g_i, interpreted as one of the same two six-letter words at each center. Exclude only the finitely many interval boundaries, so synchronization forces each boundary's jump from g_i to g_(i+1). Within each interval jumps are trivial. Distinct ordinary intervals can be chosen with rational endpoints; extend phase-equivariantly outside this interval. Every jump changes exactly one coordinate, and every joint word is distinct.

Let a,b be regular angles inside the first and last intervals. A matching chronology from the right word at a to the left word at b must include EVERY nontrivial boundary: skipping any loses the only occurrence of the next word, and no later jump has the previous word as its left endpoint. Hence 2^r-1 intermediate jumps are both necessary and sufficient. This is the exact |W|-1 bound for the distinct words in this angular interval (not necessarily the full rotation-closed alphabet of the entire circle).

Yet each single-center projection admits at most one jump between its endpoints: if its endpoint words are equal use the empty chain; otherwise pick a single appropriate bit change. More generally a k-center projection needs at most 2^k-1 jumps by the source's original finite reachability count. Thus all bounded-arity projection chains can be short while the simultaneous chain requires exponentially many angles. Replacing the actual joint word count by the sum of marginal counts cannot be justified from synchronization and local constancy alone.

This is a literal ternary-cantor / binary-gray distinction: the Cantor gaps force qualitative discontinuity even for one mark, whereas the Gray walk forces a long finite synchronous traversal even with only isolated jumps. The two obstructions are logically independent.

## 3. Finite replay

Enumerated complete reflected Gray orders for r=1..12, checked distinct states, single-bit changes and earliest-reachable distances in the chronological jump graph: all 8,178 boundaries checked, max required path length 4,095 at r=12. For Cantor levels d=0..10 checked every basic interval has a left gap endpoint of each parity within its next two removal levels by integer ternary coordinates (4,094 checks). These are supporting exact finite checks; sections 1 and 2 give the all-order proofs.

## 4. Connections and next test

- [Gray-code Pollock cycle compiler](https://github.com/eliottcassidy2000/math/commit/5071d83258826b805d863910f1c7980c61aab04e) separates local single-step legality from global traversal.
- [Marked Gray Reed–Muller code](https://github.com/eliottcassidy2000/math/commit/6a031c65844966feeeb954b5407395b273e0eb10) keeps the literal binary word, not its projection.
- [Quadratic Cantor endpoint tail](https://github.com/eliottcassidy2000/math/commit/cdf675ed6b4e42c0edb8f62ba6b3a6834d959cae) marks actual nested endpoints; here the parity of removal depth creates dense forced conflicting values.
- [Shannon's countable Borel interpolation](https://github.com/eliottcassidy2000/each-problem/commit/47899cac0b290ce18ce2f5cae0c8299ec766ad8b) supplies the relevant countable restriction. Parmenides' finite-direction zero-infimum / unattained measurable 3-coloring ([Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798851241571389)) makes a complementary distinction between arbitrarily small averaged defect and exact measurable feasibility. This does not equate coloring and sample selection.

Next: use the literal pipe contact constraints to test whether exponential joint-word complexity can occur in a geometrically admissible bank, or whether actual accumulation rules remove the Cantor pathology. No such physical realization is claimed here.
