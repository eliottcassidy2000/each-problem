# Forgotten roots give quadratic, not exponential, gluing over a rigid overlap

The [double-coset gluing theorem](https://github.com/eliottcassidy2000/each-problem/commit/ad0b21eb1a521dc7cc31ae18b29646b03a73f103) gives exponential ambiguity with a symmetric overlap. If the common overlap class is fixed and rigid, forgetting the endpoint marks can instead cause at most quadratic ambiguity, and the quadratic scale is attained even up to converse.

## Upper bound

Fix the two unmarked (n-1)-card classes A,B, the overlap class C of order n-2, and the orientation of the edge between the two missing sites relative to the ordered card roles. Work with concrete models of A and B. Choose one root x in A with A-x isomorphic to C and one y in B with B-y isomorphic to C. For each pair there is exactly one gluing isomorphism A-x -> B-y because C is rigid; once the critical direction is fixed, this determines the entire completion. Hence at most (n-1)^2 full classes are possible (or 2(n-1)^2 without the direction). One can replace the two factors n-1 by the counts of root orbits under Aut(A), Aut(B) that delete to C. The bound also applies without fixing which overlap class occurs, if we count only completions through rigid overlaps: each ordered root pair determines the overlap class before it is aligned. No bound is asserted for other completions through nonrigid overlaps.

## Exact lower family

Take A and B both transitive and C the transitive tournament on m=n-2 sites. Name the added vertices p and q and fix p->q. Each card inserts its endpoint into one of the m+1 cuts of the rigid ordered overlap; call those cuts i and j for p and q. If i<=j the completion is transitive. If i>j, the completion consists of j singleton source components, a strong interval of size i-j+2, and m-i singleton sink components. In the strong interval all arcs follow the linear order q, overlap interval, p except p->q, which closes its directed Hamilton cycle. Any two choices with i>j have distinct full unmarked classes: the ordered component sizes read off j and i-j+2 (or equivalently the singleton prefix and suffix lengths).

Therefore there are exactly
```
1 + binom(n-1,2)
```
unmarked classes for these two cards plus fixed bit. Under converse the strong interval is unchanged up to reversing its linear labels, while the singleton prefix and suffix exchange. At any fixed total t outside the strong interval the number of such unordered prefix/suffix choices is floor(t/2)+1, for 0<=t<=n-3. Thus the exact converse-merged count is
```
1 + floor((n-1)^2/4).
```
These are also all possibilities for the stated cards, since any extension of a transitive overlap to a transitive card is a cut insertion. The example does not retain a common named Hamilton spine running from p through the overlap to q; forcing that extra endpoint condition on this transitive overlap imposes the first and last cuts and collapses its ambiguity.

Three archive lenses: [fixed-range coprime anchor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15629-L15635) separates a scoped bound from extrapolation; [rectangle/hourglass residue orbits](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45718-L45724) retain the missing endpoints; [Worpitzky boundary orientation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67891-L67897) distinguishes left and right order data. Compare the [closest-twin threshold](https://github.com/eliottcassidy2000/each-problem/commit/0d7155a9510b92f61b8db3415d5fc888ab1e7788) for a different task with three physical cards; rigid overlap alone does not recover the roots.
