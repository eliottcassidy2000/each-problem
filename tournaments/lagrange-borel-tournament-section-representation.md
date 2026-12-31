# Which qualitative comparisons of tournaments come from probabilities?

**Result.** A disjoint-vertex version of the section axiom, with invariance under taking an infinite induced copy, characterizes exactly unanimous comparison by an arbitrary family of dissociated exchangeable tournament laws. No probability, total comparison, continuity or independence is assumed. The family is unique, even for nonclosed families. The proof uses [Glazer, *Borel prognostics and Bernoulli probability*, section-preorder representation theorem](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L144-L158) as a theorem about **binary** sequences. This is a mathematical deduction in ordinary ZFC, not a formal replay.

There is a version without the induced-copy axiom on the original order: the conclusion then holds on every common co-infinite copy, including all finite comparisons and the requisite two-root tests with spare vertices. I do not assume that deleting infinitely many vertices preserves arbitrary full-board events under mere permutation symmetry.

## Setup

Let X be all tournaments on the natural numbers, with the Borel structure of the edge bits. For a vertex injection j let j*E test E on the board induced in j-order. Write ~ for mutual comparison, and call an event null if equivalent to the empty event. Assume a reflexive transitive preorder with:

* Nontriviality, positivity and disjoint cancellation as in Glazer P1–P3: the whole is not null, the empty event is least, and adjoining a common disjoint event preserves **and reflects** comparison.
* (S) E ~ j*E for every vertex injection j.
* (V6) For Borel A,B in X × X, if A_y ≤ B_y in this preorder for **every** y, then the tests A and B applied to the induced even and odd vertex boards, respectively as first and second variable, are ordered the same way. Neither test uses crossing edges.

Using (S), any pair of disjoint, enumerated infinite banks works in V6. Sections are compared in the original order. A law is dissociated if induced boards on disjoint vertex sets are independent. All such exchangeable laws satisfy these rules by product integration; so does any nonempty family's unanimous preorder. No independence of adjacent edges is intended.

**Parity conclusion.** Add the P5 implication (null intersection implies a null factor) for opposite vertex banks. This selects a single law. It suffices to test opposite rational thresholds for the limiting frequencies of repeated copies of individual *unlabeled* cards, using only odd orders, or only even orders, indeed any unbounded set of orders. These are countably many Borel tests, not finite-coordinate P5. With the [two-root P5 criterion](https://github.com/eliottcassidy2000/each-problem/blob/7eefa69f2797a702bc82d3f083e805bc5cc105d5/tournaments/prognostic-p5-two-root-rigidity-20261231.md), even the ordinary disjoint-bank P5 can be bypassed: the two-root rational tests alone select fair iid edges.

## 1. Binary tapes and a common ruler

We use elementary cancellation calculus: inclusion implies comparison, a null change does not matter, finite disjoint pasting of comparisons is valid, and complements reverse comparisons. For the pasting rule, from A ≤ B and C ≤ D, with A disjoint from C and B disjoint from D, first adjoin C minus B to the first comparison, then B minus C to the second. The middle events coincide. Adjoin the missing intersection of B and C to both ends. Also if A ⊆ B and A ~ B, cancellation makes B minus A null.

For **any** Borel event E, read its indicators on a sequence of disjoint enumerated infinite boards. Pull the preorder back to all Borel events on this bit tape. This is a binary section preorder: permute whole rows for P4, group even and odd rows into two banks for P6, using S to identify each re-enumerated tape. Nontriviality is inherited. Thus Glazer supplies a nonempty set of Bernoulli parameters P_E describing these comparisons. In particular the empirical frequency L_E exists modulo nullity (define it as zero if undefined). Two disjoint copies of L_E agree modulo nullity by interleaving their rows and using the binary strong law at every parameter. No independence of tournament edges has been used.

For an oriented edge as probe, swapping its two vertices makes the first bit equivalent to its complement. Thus the only possible parameter is 1/2. Disjoint pairs supply an exact fair tape, and by taking binary expansions a uniform [0,1) ruler U, reducing the exceptional value 1 to 0. Any finite or countable list of disjoint such rulers has the usual product comparisons by arranging all its bits on one tape.

The key calibration is

    E  ~  { U < L_E },                                         (1)

where U is on a separate bank. To see this, on the E-tape extract a uniform V for every interior Bernoulli parameter: keep the order bits of successive unequal disjoint pairs, interpreted as a binary real. Use a Borel default on failure. Under each interior product law these bits are iid fair by symmetry and independent pair trials. Consider

    { (V + U) mod 1 < L_E }.

At each fixed U the E-tape event has probability p at **every** p in P_E, even at 0 and 1. Therefore its section is equivalent to the first E-bit by the binary classification. At each fixed E-tape the U-section is equivalent to the interval U < L_E. Apply V6 in both directions, first in one bank order and then in the other. S identifies the first E-bit with E. This proves (1), not a rule multiplying qualitative likelihoods.

## 2. Countable null unions and the single-bit encoding of a vector

For clarity, [Glazer's three-track proof](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L456-L497) works here. Write a countable union of null sets as a disjoint union of null B_n. On infinitely many disjoint boards, K says some row hits the union. Divide rows into three infinite tracks. A hit on each individual track is equivalent to K by S and contained in K, so simultaneous hits G are equivalent to K. On G take on each track the pair (first hit index, index n of its B_n). Some track is not the unique maximum in either coordinate. For this track, fixing the other two bounds both indices, so its section is covered by finitely many null copies. V6 and finite union give G null. A single row now gives the original union null.

For any countable list of probes, form Z = (L_E) on one bank, using the same rows throughout. **Every nonnull Borel event in Z contains a nonnull exact value of Z.** Indeed encode the vector by a Borel injection b into [0,1] with Borel image and inverse, for instance ternary Cantor digits for its rational cuts. Make the one-bit probe C = {U < b(Z)}. In a disjoint sequence of C probes all the Z copies agree with a reserved Z outside a null union, by interleaving for each coordinate. The U copies satisfy the empirical uniform law simultaneously at all thresholds: apply the fair tape law at rational thresholds and sandwich. This does not require independence of U from a random threshold. Hence L_C = b(Z) modulo a null event. For a Borel set D in the vector space, its image is Borel; the event L_C in b(D) is nonnull exactly when b(D) contains some parameter from P_C. At that parameter the exact singleton is nonnull. This proves the assertion, even for an uncountable set of possible codes. It does **not** say a numerical diffuse distribution must have an atom: nullity is that of the qualitative order.

## 3. Fibres and the no-escape identity

Fix a nonnull D = {Z=z} on a reserved bank. On a new bank put E ≤_D F if D intersected with the copy of E is below D intersected with the copy of F. This is nontrivial by choice of D and inherits positivity, cancellation, S (act only in the new bank), and V6. For the last point group the reserve with the variable bank and fix the other bank; the assumed comparisons of sections are exactly those for that grouped bank after S. Thus there is again a fair ruler. Original comparisons pass to this order by V6, using the reserve as parameter.

Every listed probe E now has a **calibrated mass** z_E: it is equivalent under ≤_D to U < z_E. Indeed use (1) on the new bank and agreement with the reserve for the empirical frequency, modulo nullity. Two calibrated events compare exactly by their masses because ruler comparisons do. This works for any countable list, not simultaneously for an assumed uncountable list of null exceptions.

Within this order:

* Complements have complementary mass. Disjoint calibrated events of masses a,b have a+b ≤ 1 by inclusion in the other's complement. Replace by disjoint ruler intervals and paste: the union has mass a+b.
* On disjoint banks, the intersection of calibrated events has mass ab. Use V6 twice to replace the two factors in succession by their ruler intervals on their own banks. Both rulers are part of a single fair tape.
* If a countable partition has calibrated cells, the masses **must sum to one**. This last step cannot be assumed from finite additivity.

Here is the last assertion. Let the cells have masses a_i for i≥1, cumulative s_i (s_0=0), and s_i ↑ q ≤ 1. On disjoint boards let I,J be the respective cell indices. For fixed J the event I < J has mass s_(J−1) in its variable section; for fixed I it has section mass 1−s_I. V6, and interchanging copies, give

    {U < s_(I−1)}  ~  {I < J}  ~  {U ≥ s_I},

with U on a third bank. On I ≤ m, the two outer events have masses
Σ_{i≤m} a_i s_(i−1) and Σ_{i≤m} a_i(1−s_i).
On I > m, bound their thresholds between s_m and q. This sandwiches each whole event between calibrated finite unions, with tail bounds

    left:  (1−s_m)s_m       to (1−s_m)q,
    right: (1−s_m)(1−q)     to (1−s_m)².

Because the outer events are equivalent, the two limiting numbers agree. Yet right minus left equals

    Σ_i a_i(1−s_i−s_(i−1)) + (1−q)² − (1−q)q
       = q−q² + (1−q)² − (1−q)q
       = (1−q)².

So q=1. This uses a squeeze of ordinary numbers, not continuity of the unknown preorder. It rules out mass escaping to an infinite index. In particular for a calibrated disjoint union of calibrated events, include its complement as one more cell to obtain countable additivity.

## 4. From countable lists to all Borel comparisons

Take the base list to be all finite cylinders, using one fixed sequence of disjoint infinite rows. For each nonnull exact vector z on this list, the calibrated masses are consistent finite-dimensional distributions by finite pasting. They define one Borel probability μ_z by the usual extension theorem. S implies exchangeability; the disjoint product rule implies dissociation first on cylinders and then on entire disjoint boards by the monotone class theorem.

For any two Borel events E,F enlarge the list to include E,F and the countably many intermediate events in their constructions from cylinders by complement and countable disjoint union. Such constructions generate the Borel sets by the π-λ theorem (each individual construction uses only countably many predecessors). At **every** nonnull enlarged vector w, its base projection z is nonnull. Apply Section 3 on the w-fibre. Induction up those constructions, using the no-escape identity at every disjoint union, yields w_E = μ_z(E) and w_F = μ_z(F). Each nonnull base vector has a nonnull exact extension: apply Section 2 to its inverse image under the projection. This argument does not require a common choice of exceptional set for every Borel code.

If E ≤ F then every such fibre respects the comparison, hence μ_z(E) ≤ μ_z(F) for every base vector. Conversely, if all these numerical inequalities hold then {L_E > L_F} must be null: otherwise it contains a nonnull enlarged value by Section 2, a contradiction. Use the same U and rows in (1), inclusion outside that null set, and null absorption. This proves

    E ≤ F   iff   μ(E) ≤ μ(F) for every μ in the recovered family.

Uniqueness follows because under any dissociated exchangeable law the base vector almost surely equals its cylinder probabilities by the strong law on disjoint rows. The exact vector singles out that law. Thus arbitrary families, not merely closures or mixtures, are recovered.

## 5. Odd or even tests, two anchors, and the copy hypothesis

For each unlabeled k-card H compare the events that its limit frequency on one bank is ≤ r and on the other is > r, for every rational r. Their intersection is universally null. P5 for these pairs forbids two family members with different H probabilities. Conversely a singleton satisfies all of disjoint-vertex P5. Exchangeability distributes each type's weight equally over its labelings. From a larger k-card, restriction to any m ≤ k gives the m-card law. Thus either parity on its own, at any unbounded sequence of orders, selects the same unique law. In concrete terms for m < k, the probability of an unlabeled m-type is the average of its proportional m-deck entries against the k-law. No unique extension of an individual smaller card is asserted.

Both the Borel and the unbounded qualifications matter. Fix k≥2. Start with the uniform density on [0,1]. Add or subtract a small positive multiple of the k-th derivative of x^k(1−x)^k. These are positive probability densities: k integrations by parts give vanishing moments of the perturbation below k and a nonzero moment at k. In each model draw vertex types iid from its density, and use independent pair randomness with win probability 1/2+(x−y)/4. Every k-card ties by expanding its product (degree at most k−1 per vertex). The out-star on k+1 vertices separates them: its conditional probability given the center x is (1/2+(x−E x)/4)^k, with nonzero top coefficient. Both models have full finite support, so even their two-law family passes all finite-coordinate P5 on disjoint banks. It fails an opposite threshold test at a larger order.

For two anchors, consider the signed products of their edges to the j-th unmarked vertex. The [two-root result](https://github.com/eliottcassidy2000/each-problem/commit/7eefa69f2797a702bc82d3f083e805bc5cc105d5) now applies with its numerical premise proved: opposite rational threshold P5 makes the common limit constant, the paired skew singular values force that constant to vanish, and the [four-cycle argument](https://github.com/eliottcassidy2000/each-problem/commit/ecd52a41be0afc8e23958f5a09b9cd8d513f367a) gives fair iid edges. Even restricting both tested events to the **same specified direction of the anchor edge** suffices. Exchanging the anchors preserves all products and reverses that edge, bisecting every product event under each representing law. Thus the conditional tests have exactly the same nullity implications. This uses no V6 for overlapping vertex banks.

Finally suppose only vertex **permutations**, positivity, cancellation, nontriviality and V6 on the original full space. For any injection j with infinite unused complement define E ≤' F iff j*E ≤ j*F. All such copies give the same order and satisfy S because any two co-infinite embeddings differ by an ambient permutation. To inherit V6, split the unused vertices into two infinite sets, add one to each half of j's image, and use the two resulting banks. In the variable bank the sections are co-infinite lifts of the original sections; hence their comparison follows by definition of ≤'. Apply original V6 after a permutation. The whole theorem therefore holds on this induced order. It decides all finite events and two-root tests with infinitely many spare vertices, if those tests are imposed there. For the **original full-board** representation it suffices to assume E ~ e*E for the single even injection e in addition to permutation invariance; this identifies the original order with ≤'. We have not derived this last identification from permutations alone.

The mechanism is not peculiar to tournaments. It needs disjoint copies with the stated section rule, countably generated cylinder structure with consistent finite laws extending, and an exactly fair binary probe. For tournaments one edge supplies that probe; the [finite knockout construction](https://github.com/eliottcassidy2000/each-problem/commit/9ac5fc90934f2994b36bb7cfb04c383e851fd43b) is much more efficient but not needed for existence.
