# Full-complement tournament sections force the fair Borel order

**Theorem.** Let X be the Borel space of tournaments on countably many named vertices. Suppose a reflexive transitive comparison satisfies nontriviality, positivity, disjoint cancellation, and invariance under all vertex permutations (including infinite ones), and:

*For the even vertex bank, fix **every** edge outside its induced clique, including all cross edges. If for each such assignment the two sections, reindexed as tournaments on the natural numbers, compare in the given direction in the original order, so do the full events.*

Then the order is exactly comparison by the fair iid edge probability μ on **all Borel events**. Conversely that probability order satisfies the hypotheses by Fubini. No P5, invariance under injections, continuity, or numerical representation is needed as an axiom.

This completes the [partial-flip finite argument](https://github.com/eliottcassidy2000/proven-conjectures/commit/f3c93f4ec84037bd6e99f12c7172c409509f3032) using the [induced-board section theorem](https://github.com/eliottcassidy2000/each-problem/commit/a12e4c91ceb7bda3884704d0e0af12acb7b3e2a8) and [Glazer's binary representation and Borel matching lemmas](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex). This is a ZFC deduction, not a Lean replay. The special step is to convert a missing infinite **clique** of coordinates into infinitely many unused **vertices**, with a bounded number of allowed operations.

## 1. Proper copies are fair

Write ~ for equivalence and call equivalence to the empty set nullity. The section rule transports by permutations to every infinite bank with infinite complement. It allows any permutation of its vertices **acting just on internal edges**: for fixed outside coordinates this acts by a vertex relabeling in the section. Hence all Borel events are equivalent to their images. In particular, to flip just edge ij, partition the remaining vertices into three infinite parts A,B,C. Apply the transposition of i,j internally on the banks consisting of i,j with respectively A, B and A∪B. Every affected spoke is interchanged twice; ij is reversed three times. Finite edge flips give equality of all finite cylinder atoms with the same domain.

Ignoring cross edges gives V6 of the induced-board theorem. Its last paragraph applies under vertex permutations alone: for an embedding j onto a bank with infinite complement, the order comparing j*E with j*F is represented by a nonempty family of dissociated vertex-exchangeable laws. Every member must assign equal probabilities to all atoms of each finite edge domain, hence must equal μ. In particular a μ-null event omitting infinitely many vertices is null in the original order.

## 2. Missing clique to missing vertices

For disjoint infinite A,B,C with an infinite reserve, swap B with C by a fixed bijection, internally first on A∪B∪C and then on B∪C. This cancels the entire action on B∪C and only exchanges the edge rectangles A×B and A×C. Rectangles denote unordered pairs with one endpoint in each part. These moves preserve μ and preserve qualitative equivalence of arbitrary Borel events. Sign changes from the convention for writing an edge bit do not affect either assertion.

Suppose E ignores all edges inside an infinite W. Shrink W so its complement D is infinite, then split W into infinite A,B,C,R. Swap the rectangles A×D and B×C, leaving the intervening rectangle A×B in place: on the three rectangles use the transpositions (AD,AB), (AB,BC), (AD,AB), with inverse outer moves. Each is allowed by the preceding construction, with R in reserve. In the image the edges inside W incident to A are still ignored, and A×D is now ignored as well. Thus **all** edges incident to A are unused. If E was μ-null, Section 1 makes its image, and therefore E, null.

## 3. A four-set clique-sparse cover

We adapt [Glazer's sparse-cover lemma](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L692-L739) by enumerating edges in order of larger endpoint. For a μ-null Borel E choose prefix conditions F_i of length i, with summable cylinder measures and E contained in their limsup. Indeed cover E by open sets with summable measures, partition each into disjoint prefix cylinders and group by length. Every point in E hits unbounded lengths since any fixed-length cylinder has positive measure.

Take 0=t₀<t₁<… at complete vertex-level boundaries t_j=binom(v_j,2), v₀=1, strictly increasing in v_j, such that

    2^t_j · Σ_{i≥t_(j+1)} μ([F_i]) < 2^(−j).

This is possible recursively by summability. For each j retain the coordinates in [t_j,t_(j+2)) and test whether they are compatible with some F_i with t_(j+1) ≤ i < t_(j+2). Projecting off the first t_j bits costs at most 2^t_j in probability, so the new events have summable measures. Their limsup covers E. Split this limsup into the four residue classes of j modulo 4. Each piece is μ-null. Each omits all edges in infinitely many entire blocks [t_l,t_(l+1)). Pick one new vertex from each omitted block; any edge among the selected vertices belongs to the block of its later endpoint. The piece therefore omits an infinite clique. By Section 2 and finite null-ideal calculus, E is qualitatively null.

## 4. From nullity to equal comparisons

We give the matching details because finite cylinder equivalence and null absorption by themselves need not justify a limit of comparisons. The [simultaneous matching lemma](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L835-L858) is used just for μ.

Identify vertices with the free group on two generators. In L²₀(μ) the Walsh basis is indexed by finite nonempty edge sets. A left translation stabilizing such a set preserves its finite vertex support and thus is trivial. Edge orientation signs merely give signs to the basis vectors; on each free orbit choose a representative and its actual translates to remove these signs. This is an orthogonal sum of regular representations. The four-generator average has norm ≤√3/2 there (orient the tree toward an end and sum 2|uv| ≤ |u|²/√3 + √3|v|² from parent to child). As in [Glazer's expansion lemma](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L941-L976), for Q the words of length ≤20 and u=μ(Y),

    μ(QY) ≥ u / (u + (3/4)^20 (1−u)) ≥ min(8u,15/16).

The first inequality for positive u is Cauchy–Schwarz on the twentieth averaged indicator, supported on QY; at zero the claim is trivial.

Suppose μ(E)=μ(F). A vertex transposition σ acts freely (the arc between the vertices changes). Partition X into R₀,R₁ exchanged by σ and bisecting both E and F. Indeed, on the fundamental half given by that arc, refine by the four indicators of E,F,σE,σF. Take a Borel half by measure of every cell, possible by atomlessness. Put these halves and the σ-images of their residual halves into R₀, and the rest in R₁.

For i=0,1 set A=R_(1−i)∪(R_i∩E), B=R_(1−i)∪(R_i∩F). Their common measure m is at least 1/2 and each with its σ-image covers X. Join labeled copies of A and B via the finite symmetric family {id,σ}Q ∪ Q{id,σ}. For Y on either side the opposite neighborhood has measure at least μ(QY)/2, by moving into the opposite side with id or σ. It also has measure at least m−(1−μ(QY)). Thus it has measure ≥ 4μ(Y) or > m/2. The matching lemma applies with the evident labeled-copy measure (rescale both sides equally), giving a Borel matching off μ-null sets. Partition matched vertices by the first group element giving their match. Finite pasting and Section 3 give A ~ B. Cancel the common half, then paste the two halves to obtain E ~ F.

If μ(E)<μ(F), choose a Borel subset of F of mass μ(E). Inclusion gives E ≤ F. Ties at unequal mass would by cancellation give a qualitatively null set of positive μ-mass. This is impossible: by equal-mass equivalence such a set would be equivalent to a fair ruler interval of the same mass on a bank omitting infinitely many vertices, contradicting Section 1. This proves exact comparison.

The missing-clique move uses the cross edges as fixed section data. It does not supply the missing full-board injection axiom for the weaker induced-only version.
