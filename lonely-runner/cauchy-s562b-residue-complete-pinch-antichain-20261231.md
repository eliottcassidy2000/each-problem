# S562b transfer: exact correction to the pinch sieve, and irreducible modulus menu

Actual source [S562b multi-sieve prototype](https://github.com/eliottcassidy2000/math/commit/cf65f4057f67adad02aea6baa6fbec295d58b335). Its pinch_sieve loops only over numerators coprime to the *actual pair sum*. This is not complete. The source's equivalence between a pair-sum optimum and a primitive numerator at that same sum is false.

## Explicit counterexamples
For S={1,3}, threshold 1/3, the only pair-sum denominator is 4. Primitive numerator times 1/4 and 3/4 give clearance 1/4, but 2/4 gives clearance 1/2.
Even when the optimal radius is below 1/2, the issue persists: S={1,4,5} with threshold 1/4, pair sums 5,6,9. Exhaustively evaluating their primitive numerators gives no witness, while t=1/3 gives clearances 1/3,1/3,1/3. It is 2/6 or 3/9, omitted at both sums. A further example with four speeds is {1,4,5,7} at threshold 1/5. Its actual pair sums are 5,6,8,9,11,12; no primitive numerator wins, but a reduced fraction from one of those grids does.
Independent exact search found examples with k=5 ({1,6,7,13,19}) and k=6 ({1,7,9,11,13,17}) also defeating the unit-only pair-sum menu at their usual thresholds. These are obstructions to the algorithm, not to LRC. An all-odd fold may catch some, but does not prove the source's pinch-completeness claim.

## Complete and irredundant denominator family
Let D be the set of actual pair sums of distinct speeds (at least two). The correct pinch menu is the union of full grids G_d={j/d mod1}, d in D, allowing every numerator. Equivalently use primitive numerators at **all divisors** of D, including the divisor itself. At M<1/2 completeness follows from the straddling lemma: (a+b)t is an integer. At M=1/2 all v_i t are half-integers and the same relation holds for every pair. Thus every maximum is captured in the union. Completeness proves exact optimization, not the existence of a witness at the conjectured threshold.

Among the original full-grid menus, delete every sum dividing a larger sum. The surviving maximal divisibility antichain is an *exact minimal representation of the union*: G_d subset G_e iff d divides e, and for maximal d its marked primitive tick 1/d belongs to no other original grid. This establishes irredundancy for preserving every candidate time, not for selecting one successful witness. The corresponding primitive-denominator bank is the downward divisor closure of this antichain. The latter may contain more than O(k^2) denominators even though the full-grid representation has at most binom(k,2) components; candidate numerator count is not bounded solely by k.

## Exact interval compiler within one grid
Reduce each speed modulo d and use w=min(v mod d,d-v mod d). If w=0, the entire grid is unsafe at positive threshold. Otherwise let H=ceil(d/n). An integer numerator j in [0,d-1] is safe for this speed iff H<=wj mod d<=d-H. This is a union of sorted integer intervals
    [ceil((b*d+H)/w), floor((b*d+d-H)/w)], b=0,...,w-1,
intersected with [0,d-1], discarding empty intervals. Intersect these named interval banks from all runners by a standard sorted-endpoint merge, or sweep the signed endpoint counts; the surviving integers are exactly the witnesses on G_d. The representation cost tracks sum of shortest residues w, not d times the number of runners, and captures numerator-zero and divisibility cases exactly. If one only wants the primitive sub-bank at a *divisor* denominator, apply gcd(j,d)=1 after the merge. This is not a claim of sublinear worst-case bit complexity.

The actual source's multi-sieve remains a heuristic finder, and its mod-p proposal needs a separate lifting argument: residue pair sums are not the actual denominators of the real orbit. Scope: integer speeds, two or more runners besides the observer.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The earlier [S557 unbounded-AP proof](https://github.com/eliottcassidy2000/each-problem/commit/83fa55f8b1164b6fed2a4c0440ad8624d7e38803) used all exact threshold endpoints, so does not inherit this primitive-numerator bug.

Independent integer replay: all 98,256 (d,n,v) cases with 2<=d<=90, 3<=n<=14, and 1<=v<=2d confirm the interval compiler against every literal numerator in the grid.
