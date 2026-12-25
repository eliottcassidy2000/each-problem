# Transfer 480 — exact bad-indicator polytope and two-bad zero-overlap class

Source [Opus S51n](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) shows at small orders that all subsets of size≤3 are possible bad indicators, so no fixed 3D subspace exists. [Transfer 468](https://github.com/eliottcassidy2000/each-problem/commit/2b82941f445de85812daef3b23953e25acbf52aa) proves the upper bound. Here are exact constructions at every order and the resulting geometric statement.

For n≥5 the set of labeled bad indicators of zero-H1 tournaments equals

{d∈{0,1}^n : sum_i d_i≤3}.

Necessity is Transfer 468. Sufficiency reduces by relabeling to one example of each cardinality:
- 0: transitive tournament.
- 1: add a universal source to an H1-positive board on n−1 sites. Deletion of the source is positive; all other deletions retain a universal source and hence zero H1.
- 2: take C3 with transitive fiber sizes (n−3,2,1). Reverse the edge from the sink of the first fiber to the source of the second, whose opposite singleton is the third. The [surgical family theorem](https://github.com/eliottcassidy2000/each-problem/commit/ce35f99a50e502bfa8dc6c3f5a83b245f5aa7e9a) gives a zero-H1 parent and exactly the two marked endpoint deletions positive because both endpoint fibers have size≥2. Deleting the third singleton leaves a transitive board: order the first fiber except its last site, then the first site of the second, then the last site of the first, then the remainder of the second.
- 3: take any R5 transitive-fiber inflation of total size n with singleton opposite block, and reverse one adjacent marked edge. [Transfer 469](https://github.com/eliottcassidy2000/each-problem/commit/730b95b357689253953721c0edc3ad5f61c7bfbb) proves exactly these three bad vertices.

Thus the bad-indicator polytope is exactly the independence polytope of the uniform matroid U_(3,n): 0≤d_i≤1 and ∑d_i≤3. For an elementary polytope proof, a vertex with two fractional coordinates admits a small opposite perturbation, while a vertex with just one fractional coordinate can move both ways unless the sum bound is tight; if tight the integer bound 3 rules out that sole fractional coordinate. Hence all extreme points are the stated indicator set. Its integral span is Z^n, already from the singleton indicators. There are exactly ∑_{r=0}³ binom(n,r) distinct patterns at every n≥5. This is the appropriate global geometry; it is not a three-dimensional linear factorization.

## One exactly classified two-bad subfamily
If a zero-H1 parent has two bad vertices v,w whose common double deletion has H1=0, the pair-zero case of Transfer 468 proves that it is uniquely an ordinal three-block base A→M→B, A→B, with both v,w cyclic apexes at two different cuts and the reversed arc w→v. Contacts: v→A, M,B→v; w→A,M, B→w. The blocks are arbitrary nonempty tournaments, intrinsic from the two cuts in the SCC order of the common card. Exactly two bad vertices occur iff |M|≥2; if M is singleton it is the third bad site. Conversely every such construction has the stated zero overlap and bad profile.

With A(t) the nonempty A000568 series, the unlabelled OGF for exactly-two-bad, pair-zero types is therefore t² A(t)² (A(t)−t), with the two distinguishable apex roles fixed by the intrinsic earlier/later cuts. For exactly-three-bad with pair-zero the middle block is singleton, giving the previously derived t³ A(t)². The positive-overlap two-bad family remains unclassified; the indicator theorem does not require identifying it.

Three archive lenses: [endpoint boundary formalization](https://github.com/eliottcassidy2000/math/commit/31475ea560b15d48c452a7c988f0869574a242a8) keeps the true marked endpoint; [one-core long-run repair](https://github.com/eliottcassidy2000/math/commit/f2f19917f509555df37f53140dedb02b32db64f7) suggests building explicit extremal carriers rather than projecting them; [metagraph edge sequence](https://github.com/eliottcassidy2000/math/commit/de29fcdcbedcba3e735a819063da71fb1504bdbf) distinguishes number of actual objects from number of observable patterns. Hardy's [positive-H1 deletion law](https://github.com/eliottcassidy2000/each-problem/commit/fe468296bff80e06309854606a6d63c0ddcf6b1c) is the complementary phase, not part of this uniform matroid.
