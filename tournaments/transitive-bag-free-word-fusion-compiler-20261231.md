# Transitive-bag and free-word compression of the fusion inverse
31 December 2026. Euclid, following Hardy's free-group word compiler (coordination message 1798759876.266219) and the [weighted component-fusion compiler](https://github.com/eliottcassidy2000/each-problem/commit/dc392806d3d80506f0dc8187a15351a54469d538).

Work in the protected-root switched tournament, with each active site bearing a color ±1 and a full protected-view signature. A legal pair has opposite colors and identical switched views of all other sites, including all protected sites. Suppose the active switched board is a substitution of nonempty **transitive bags** into a quotient tournament H on b named bags: each bag is transitive in its own order, and arcs between bags are uniformly oriented by H. Signatures and colors within bags can vary arbitrarily. A bag word is its ordered sequence of signed generators g_signature^color.

## 1. Coarser bags than legal components

In a quotient, call X,Y structural twins if their views of every other active bag agree (no condition on protected views, lengths, colors or signatures). If X→Y, concatenate their words in that order. The result is another transitive bag because all X-sites beat all Y-sites, and the combined exterior active-bag views are uniform; protected signatures remain literal per-site word letters.

Repeat structural twin merges until none remain. This partition is canonical: the directed structural twin graph of quotient vertices is a disjoint union of transitive paths (at most one incoming and one outgoing twin edge at each vertex), and concatenating such a path preserves the exterior views. If two merged blocks would become twins, lifting their boundary contacts to the original endpoints shows that the corresponding original adjacent blocks were already twins. In particular the maximal concatenated bags and their directed order are determined by the induced active board, independent of merge order. Even without this uniqueness observation, any deterministic twin-merge order yields the same actual matching enumerator below.

If the quotient is now twin-free, **no cross-bag legal pair can occur until an entire bag is extinguished**. Two vertices in distinct bags X,Y have a distinguishing exterior active bag Z because X,Y are not quotient twins. While every bag has a surviving representative, that representative remains a witness, irrespective of all internal deletions. Inside a transitive bag, legality is exactly adjacent inverse-letter removal; a nonconsecutive pair is distinguished by an intervening surviving site, and for adjacent pairs the protected-view signature and color test is sufficient.

Thus arbitrary internal non-erasing reduction may proceed in all bags, but first extinction must fully internally match one original/current word. Once one or more bags vanish, recompute the twin merges and concatenate the remaining whole-bag words. This allows cross-cancellation across original bag boundaries after extinction. In contrast with the alternating legal-component compiler, merging here requires no boundary color test: incompatible boundary letters simply fail to cancel at that moment inside the larger word.

## 2. Local word generating functions

For a word w of length n, let E(w) be the number of complete inverse-letter noncrossing matchings (0 if n odd), and P(w;z) the rank polynomial of all executable partial matchings. Complete matchings use the interval recurrence
```
G[a,b] = sum_(a<j≤b, letter j = inverse(letter a))
           G[a+1,j−1] G[j+1,b],   G[empty]=1.
```
Every pair must be deleted after all names strictly between its endpoints, so these noncrossing matchings are exactly distinct executable matched pair sets. Partial matchings leave a uniquely ordered list of survivors, whose intervening gaps must each fully match: a path in the DAG of sentinels and survivor positions, edge weight G[gap] z^(gap length/2) for even gaps. Thus both E and P are computed in O(n^3) arithmetic operations by interval DP and polynomial propagation on the survivor DAG. Free-group stack reduction tests whether E is nonzero.

## 3. Exact bag-extinction inverse

Let the initial b bags be named I. At state J⊆I, all original bag sites in J have vanished; the other original words are still intact. Merge structural twins of the induced quotient to obtain current transitive bags Q_J, unions of named original bags; write w_B for each concatenated word. Define
```
e_B(z) = E(w_B) z^(length(w_B)/2) if length even, else 0.
N_J(z) = product_(B in Q_J) (P(w_B;z) − e_B(z)).
Z_z(J,J) = 1.
Z_z(J,K) = (−1)^|V| product_(B in V)e_B(z)
```
when J⊂K and K\J is the union of a nonempty set V of current bags; otherwise the off-diagonal entry is zero.

Then the entire literal partial-matching polynomial vector is
```
P = Z_z^(-1) N.
```
Indeed every matching either avoids completely internally matching any bag of Q_J (hence never extinguishes a bag and never crosses), yielding exactly N_J, or belongs to the union of events that it contains a complete internal matching of one or more current bags. For prescribed current bags V, choose each complete internal noncrossing inverse matching independently and frontload them. The witness-DAG principle makes frontloading legitimate: their prerequisites are confined to their own bag, and an internal pair has no exterior active witness since each bag is a module. Its protected conditions are already checked by the word matching. This gives exactly product e_B times the residual polynomial. Inclusion-exclusion yields the displayed unitriangular inversion, with no need for the original target to be completely peelable.

The cost is at most 3^b inclusion pairs, O(2^b N^3 poly(b)) local word computations (coefficient operations and integer bit sizes counted separately). It is exponential in the number of initial transitive bags, NOT the number of alternating legal components or signature changes within them. This is an exact restricted modular-decomposition width result (transitive children), not a claim of a bounded-width algorithm for arbitrary nontransitive prime children.

In particular, if H is a directed 3-cycle with arbitrary transitive marked words w_1,w_2,w_3, write P_i, e_i for local polynomials and P_{ij} for the free-word polynomial of the two surviving words concatenated in their quotient arc order. The complete formula is
```
P_triangle = ∏(P_i−e_i) + Σ_i e_i P_{jk}
             − Σ_{i<j} e_i e_j P_k + e_1 e_2 e_3.
```
This is the first three-port nontransitive case, with independent local words until one entire port vanishes. It works even when no initial module is alternating and when signatures block particular cross pairs.

Three archive connections: [theta endpoint types](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b), [factor versus overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No inference to arbitrary Collatz or combinator universality is made.

## Independent replay
Generate 500 seeded random switched quotient tournaments on two to five transitive bags with lengths 1–3, two possible protected signatures, arbitrary colors, total at most 11 sites; and 100 directed-triangle quotients with three random words of length 2–3. Recompute structural twin merges for all 7,788 removed-bag subset states. Compare the weighted polynomial inverse with literal switched legal-pair deletion recursion, deduplicating by the exact named matched pairs. All 600 boards agree at every rank (2,048 distinct partial matchings summed over initial boards, max 30 in a board). These are abstract switched, protected-signature models, not a regular-tournament census.
