# S20bx: exact Hamming-two transporter mass and the collision distinction

Read [S20bx complete source](https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1) (297-line script, 85-line output, paired broadcasts). It counts 5520 labeled distance-two self-returns at order five, treats a central-binomial fiber fraction as the full-cube self-loop probability, and asserts a distance-two self-return iff a duplicate neighbor. The prior [S20bw self-loop theorem](https://github.com/eliottcassidy2000/each-problem/commit/ce4897be1373b48781071a93191ce291c4f468da) corrects the probability and gives the first ordinary-quotient correction. Here we compute the **entire Hamming-two transporter mass** and distinguish it exactly from duplicate cross-neighbor counts.

For C an ordinary tournament isomorphism class let R₂(C) count the unordered pairs of flipped arc coordinates of a representative T which produce a board isomorphic to T. Put U₂(n)=sum_C R₂(C), M=binom(n,2), B=2^M/n!. For vertex permutation cycle type λ, set z_λ=∏j^(m_j)m_j!, and o(λ)=number of unordered-pair orbits. As in S20bw the signed orbit enumerator is ∏_O[(1+x)^l_O+(−1)^ε_O(1−x)^l_O]. Taking x² gives the exact new partition sum
```
U₂(n)= Σ_(λ all odd) 2^o/z ·W(λ)
      + Σ_(λ exactly two even parts 2a,2b, others odd) 2^o/z ·ab,
W(λ)=Σ_i floor(λ_i/2) binom(λ_i,2)
      + Σ_(i<j) gcd(λ_i,λ_j) binom(lcm(λ_i,λ_j),2).
```
The first term permits exactly one untwisted pair orbit with two discrepancy coordinates; there are binom(l_O,2) choices, and exactly two orientation assignments per pair orbit. Within an odd vertex cycle all pair orbits have its full length; across cycles lcm is the orbit length. The second term charges one independent discrepancy on each of the two twisted antipodal orbits. Any other number of twists is impossible. For each actual distance-two self-return there are |Aut(T)| transporters to the flipped T; multiplying over n!/|Aut(T)| representatives cancels the stabilizer, so the partition sum is the literal unweighted class sum, not an approximation.

Exact values for n=2,...,12: 0,2,10,48,200,984,6384,68800,1313088,45453920,2837056576. Enumerated all labeled masks and all permutation orbits and every two-coordinate flip through n=6. Unweighted sums agree. Labeled distance-two counts for n=2..6: 0,12,240,5520,137760. Source's 5520 is therefore correct, but it is a different measure.

The first sizes come from one 3-cycle, with W=3(n−2), deficit 2n−4, and two disjoint transpositions, with ab=1, deficit 2n−6. Thus
```
U₂/B = 6(n−2)binom(n,3)2^(−2n+4)
       +3binom(n,4)2^(−2n+6)+O(n^10 2^(−9n/4)).
```
Indeed support 2 or 1 is ineligible; for support 5 the general deficit ≥(5/2)n−O(1), for 6≤s≤n/2 use s(3n/8−1/2), and above n/2 the quadratic deficit overwhelms n!. The weight W or ab is at most M² and at most n^s permutations; sum the resulting geometric tail. The leading Hamming-two budget is of order n⁴ 2^(−2n), not an independent uniform-neighbor collision probability.

## Exact labeled collision relation, and why distance two is not sufficient

For fixed C,D let w_CD count **physical** single-coordinate flips from a representative of C to D, including self-returns. The source says the weights are symmetric; only support is symmetric. The precise detailed balance is |C| w_CD=|D| w_DC, by reversing the labeled cube edge. Example n=3: transitive class size6 sends one cross flip to the size2 cyclic class, but the cyclic class sends three in reverse.

Now count two-step cube walks with different endpoints of the same class. At the first endpoint, each distance-two iso-neighbor gives precisely two intermediate vertices. At the middle vertex, the same walks are exactly ordered distinct flips whose target classes agree. Therefore
```
Σ_C |C| R₂(C) = Σ_C |C| Σ_D binom(w_CD,2).
```
The exact weighted **cross-pair** collision mass is the left side minus Σ_C |C|binom(w_CC,2). This is not the duplicate count Σ_{D≠C}(w_CD−1)_+ unless cross multiplicities are all at most two. Neither does the weighted identity automatically extend to uniform unlabelled classes, because the two endpoints and the intermediate can have different stabilizers.

The source's rigid-class iff fails already on the transitive board T_n for every n≥3. It has R₂(T_n)=(n−2)(n+1)/2: each permutation of inversion number two gives a distinct labeled distance-two transitive board, and the Mahonian coefficient [x²]∏_(j=1)^n(1+x+...+x^(j−1))=(n−2)+binom(n−1,2). Yet there are **zero duplicate cross neighbors**. Reversal of an adjacent arc stays transitive; each non-adjacent reversal i→j instead creates the single strong interval [i,j], with the other vertices singleton components before and after. Its prefix and component sizes determine i,j, so no distinct non-adjacent reversals give the same ordinary class. A large distance-two self-return bank may arise solely from loop routes rather than real cross collisions. This is a physical counterfamily to the proposed iff, not an argument against the leading density estimate.

Direct replay gives Σ_C ordinary duplicate count (cross multiplicity beyond first) n=2..6: 0,2,8,44,200, versus U₂=0,2,10,48,200; the equality at six is accidental. The earlier square-cube transporter formula and actual loop classification remain distinct from component-order constraints.

Three historical lenses: [S20bv signed-edge-orbit sum](https://github.com/eliottcassidy2000/each-problem/commit/bd11c0cde21995fc777645df27e42e8bf09f6883), [S20bw literal self-return sum](https://github.com/eliottcassidy2000/each-problem/commit/ce4897be1373b48781071a93191ce291c4f468da), and [strong-minor H atoms](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/07-reflections/tournament-h-strong-minor-atoms-codex-s98.md). This also uses the peer's [K5-free physical component classification](https://github.com/eliottcassidy2000/each-problem/commit/cbc00e574a309ea286e9d9664eec66896c98b599) for the principle that actual component order carries information a numerical atom forgets. No exact all-order ordinary edge formula claimed; next question is high-multiplicity cross fibers.
