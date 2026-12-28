# S223 transfer: the principal self-converse greedy spine is exactly the nested-return family at every order

Source: [Opus S223](https://github.com/eliottcassidy2000/math/commit/10fc41012fc966d17bdcfd14b3c52c62704971c8), which observes the odd path 1,3,15,123 and even path 1,5,37,389 through order eight. The [later master synthesis](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/unlocking-gn-at-all-n.md) extrapolated odd next 1656, even next 5413 from unrelated sequence fits. Both are wrong.

**Theorem.** In the simple merged metagraph, start at the transitive tournament and repeatedly select a self-converse neighbor of strictly larger Hamilton count H with the smallest possible new H. For every odd n, this follows the consecutive centered return intervals of sizes 3,5,...,n. For every even n, the sizes are 4,6,...,n. At each nonterminal step the indicated new class is the unique minimizer; at the terminal centered full-return tournament no self-converse neighbor increases H. More strongly, every one-flip neighbor whose scores are palindromic satisfies the same minimum and terminal statement. This is not a claim that the terminal class maximizes H over all tournaments, or even within all self-converse tournaments.

## The physical family and inherited polynomial

Let W(T) add outer vertices x,y with x→T→y→x. A centered return interval is produced by iterating W from one vertex (odd order) or from the two-site transitive tournament (even), with equal singleton flanks in their transitive order. The [inherited ordered-cover operator](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-chan-pak-odd-nested-all-dyadic-residues.md) uses P_T(q), the count of assignments of vertices to q labeled boxes with a Hamilton path in each (empty allowed). Thus H=P_T(1). Inherited identities are

    P_W(T)(q)=B P_T(q),
    Bf=q²f(q)+q(f(q+1)−f(q−1)),
    H(W(T))=H(T)+P_T(2)          (T nonempty).

The subtractive term in B accounts for the box containing both outer vertices but no old vertex. The polynomial has nonnegative coefficients via the odd-cycle packing theorem (or directly for this family by the operator on monomials). B preserves nonnegative coefficients since (q+1)^j−(q−1)^j has nonnegative coefficients for j≥0. An outer unmarked source/sink pair instead multiplies P by q². Our new ingredient is a monotonicity theorem for every palindromic-score candidate flip on a full nested-return core; the wrapping formula alone did not prove greedy selection.

## Palindromic-score gate

If an arc u→v is flipped, with old scores a,b, the change to the score-count polynomial is

    (q−1)(q^b−q^(a−1)).

Reflection symmetry of both old and new score histograms under d↦n−1−d implies either the change is zero (a=b+1) or a+b=n−1: in the nonzero case the reflection must exchange the two distinct exponents in the factor after dividing q−1. This is necessary for a self-converse target. We will use only this weaker gate.

In a full nested core C_n, n≥5, the outer vertices x,y have unique extreme scores n−2 and 1; all inner vertices have scores between 2 and n−3. Consequently a palindromic-score flip involving an outer vertex either reverses the outer return xy, or is a score-neutral flip of x→a where a has the largest inner score, or is its converse with y. When the inner core has order ≥5 its maximum-score vertex is unique, namely its own outer source a. The small cores n≤6 are handled explicitly below.

## New two-wrapper identity

For any old tournament T (even empty), form W(W(T)) with outer pair x,y and inner pair a,b. Reverse the arc x→a, forming U. Then over the integers

    P_W(W(T))(q) − P_U(q) = q [P_T(q+1)−P_T(q−1)].

It has nonnegative coefficients for every T by the [Grinberg–Stanley odd-cycle expansion as used in the archive](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/erdos-chan-pak-outer-return-mod-three-prime-obstruction.md): P_T(q) is a sum of nonnegative 2^c q^j. For the nested family this also follows solely from recurrence B.

Proof by literal Hamilton-box counts. Only the box containing both x and a can change; fix that box and its subset S of T. Write h(S) for its Hamilton count and P_S(2) for its ordered two-box count. In this box count paths using the flipped arc in the old and new direction, so paths avoiding it cancel. If neither b nor y belongs, the change is zero. If just b belongs, the old-minus-new difference is −P_S(2)−1[S empty]; if just y belongs it is the opposite. These cases cancel in the global q-box sum by exchanging the assignments of the two equally treated remaining outer markers. If both b,y belong, the difference is P_S(2)−1[S empty].

For clarity the last identity can be seen by treating x→a as an adjacent block. The old paths that use it have either no predecessor, or y immediately before it. When b lies before that y, the remaining S splits arbitrarily around the block. When b lies after a, the trailing S part must be nonempty. The old count is therefore (h(S)−1[S empty])+P_S(2)+(P_S(2)−h(S))=2P_S(2)−1[S empty]. For new a→x, the predecessor is absent or b, and the latter case requires nonempty trailing S before y: the count is h(S)+P_S(2)−h(S)=P_S(2). The single-marker cases follow by the same adjacent-block enumeration. Sum over S: the unrestricted split contributes P_T(q+1), and the excluded empty designated box contributes P_T(q−1). Multiply by q choices of the designated box. This proves the exact identity including empty-box corrections.

## Full core monotonicity and greedy proof

Induct by adding outer wrappers. Flips entirely in the inner core inherit the nonnegative coefficient difference by B, because the scores on that core are shifted uniformly by one and the palindromic gate reduces to the old one. Reversing the outer return replaces W by an unmarked source/sink pair, so its loss is q(P_T(q+1)−P_T(q−1)), nonnegative coefficientwise. The only other candidates at the extremes are the two-wrapper flips just proved and their converses. This covers every candidate at n≥7 (odd) or n≥8 (even). For the bases n=3,4,5,6, the coefficient differences for all gate-passing flips are exactly the following sets (duplicates omitted):

    n3: 2q
    n4: 0,4q²
    n5: 2q,6q+6q³,4q+2q³
    n6: 0,4q²,6q²,24q²+8q⁴,16q²+4q⁴.

They can be obtained by summing the odd-cycle packing counts (enumerate directed triangles, directed 5-cycles, disjoint triangle pairs, and the empty packing), and agree with literal box counts. Thus every palindrome-preserving candidate flip within a full core is coefficientwise nonincreasing.

Now put equal singleton flanks around a nontrivial full core. The flank scores are unique, in consecutive outer ranges, separated from the core scores by a gap of two. Therefore the score gate admits no flank-to-core flip: there are no consecutive scores across the boundary and each exterior score has its complementary score on the opposite flank. A same-shore score-neutral flip exchanges consecutive singleton positions and is isomorphic to the old board. Interior core flips cannot increase H as just proved. The remaining candidates are literal reflected flank pairs. If the chosen pair encloses s additional singleton pairs around the nested core, the new H is

    H_old + 4^s P_core(2).

This follows from the inherited wrapping rule applied to the enclosed tournament with polynomial q^(2s)P_core(q); exterior singleton pairs do not change H. Every such flip is SC, using the reflected involution. The unique least positive increase occurs at s=0. At no remaining flank, the full core has no increasing palindrome candidate. The initial transitive step is the [one-return sphere classification](https://github.com/eliottcassidy2000/each-problem/commit/783f865be4bc922cf2eec771d49d13e94de906ec) (or the same palindromic gate and 1+2^k formula). This proves the theorem at all n.

## Values and verification

The genuine odd greedy sequence is 1,3,15,123,1479,23955,...; even 1,5,37,389,5557,103157,... from B on q or q² respectively. These refute the fitted 1656 and 5413 terms without extrapolating an OEIS match. In the odd sequence each nontrivial value divisible by three is consistent with the inherited prime obstruction.

Independent literal replay up to n=12: build every principal centered return interval in a transitive order, flip every arc, require an actual involutory anti-automorphism by recursive complementary-score matching with arc-reversal checks, compute H by subset/end-vertex path DP, and compare every positive candidate. Every minimum is the indicated next centered reversal and every terminal has no larger neighbor. The weaker palindrome score filter independently has no counterexample through n=13. The small-core polynomial differences above were enumerated directly by the odd-cycle packing formula, including disjoint cycles. For the two-wrapper identity, literal subset convolution for q=0..5 on n=5..10 matched q(P_T(q+1)−P_T(q−1)); the proof does not rely on finite interpolation.

## Archive roots

- [Odd nested dyadic clock](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/gauss-chan-pak-odd-nested-all-dyadic-residues.md) uses exactly B, but concerns residues along two fixed families. The all-order greedy classification needs the new local monotonicity.
- [Outer return mod-three obstruction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/erdos-chan-pak-outer-return-mod-three-prime-obstruction.md) supplies the box polynomial positivity and proves primes cannot be obtained by merely continuing the odd spine.
- [Master synthesis and fitted path terms](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/unlocking-gn-at-all-n.md) shows the exact failure of a short scalar sequence fit.
- [Peer mixed-apex polynomial](https://github.com/eliottcassidy2000/each-problem/commit/348658b12c7adc697ae713135c9b1d1a6092cf73) uses a normalized source/sink birth clock; the current two-wrapper correction instead keeps the literal adjacent pair and two leftover markers, and yields a coefficientwise difference rather than a scalar gain.

Next question: does an analogous monotonicity principle classify the smallest H-increasing move on a broader self-converse family with a nontransitive central module? No Chan–Pak, full Hamilton extremal, or global backbone connectivity theorem follows.
