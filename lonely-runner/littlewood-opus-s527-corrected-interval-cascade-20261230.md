# Transfer 1767 (Opus S527): corrected interval cascade, exact phase loss and doubling threshold

Source [S527](https://github.com/eliottcassidy2000/math/commit/e05499d9c37f27f700d4641fe1426c3bc4765279) claims a uniform cascade but substitutes the modeled mass ((n−2)/n)^k for the actual feasible set, and assumes scaled aggregate length ≥1 implies full circular image. The latter already fails for the literal prefix 1,2 at n=4: its feasible set is [1/4,3/8]∪[5/8,3/4] of length1/4; multiplying by 5 yields circular image [1/8,7/8] (the two images overlap), despite aggregate scaled length5/4. The coprime pair 1,3 at n=4 also has joint safe measure1/6, not the independent1/4. The uniform claim cannot be read as a proof. Here is a corrected phase-uniform interval cascade.

Let h=1/n, q=1−2h, b=2h. In the lifted real line, the safe pattern is the union of closed intervals [k+h,k+1−h] of length q separated by open bad gaps of length b. For any closed interval J of real length L:

* if L<b, an adversarial phase can miss all safe points;
* if L≥b, there is a closed safe subinterval of length at least
      W(L)=min(q,(L−b)/2).
  At L=b the statement means at least one safe point, including an endpoint.

This lower bound is sharp for arbitrary phase when b≤L≤1+q: center the input interval on a bad gap, so it has equal safe wings of length (L−b)/2, until a full safe interval occurs. For L≥1+q a complete safe interval fits inside every input interval. Proof of the lower bound: if there are two or more full bad gaps in the interior, there is a complete safe interval; otherwise an input interval without a full safe arc can contain at most one whole gap and at most two safe subintervals. Their total length is at least L−b when the input straddles a whole gap. In the case where only part of one gap is hit, the single surviving safe part has at least L−b length. If two partial bad gaps are hit on opposite ends, the intervening full safe arc already gives q. For the degenerate L=b case the bad gaps are open, so a closed interval of their full length cannot miss both safe endpoints.

## Literal cascade on one retained interval
Let positive speeds in increasing order be v_1,…,v_(n−1), and retain ONE closed safe interval after each stage, never replacing its width by aggregate mass. Define normalized length w_i=v_i times the retained interval width. Initially w_1=q. At the next stage let λ_i=v_(i+1)/v_i. If L=λ_i w_i≥b, the exact geometric lemma guarantees
    w_(i+1) ≥ min(q,(λ_i w_i−b)/2).
If L<b, this phase-uniform certificate makes no assertion. The recurrence can be evaluated with rational arithmetic, and actual endpoints found by interval clipping; no equidistribution needed. This is a sufficient criterion for a given speed sequence, not necessity for all sequences.

## All genuine doubling-separated sets
If every λ_i≥2, then inductively
    w_i ≥ q−(i−1)h = (n−i−1)/n
for i=1,…,n−1. For each next step except possibly the final, the lower width is positive; at the final input λ_(n−2)w_(n−2)≥2h=b. The closed endpoint case therefore supplies an actual lonely time. If at least one ratio is strictly greater than 2, the induction is strict from that step onward (the capped value q is itself strictly above each later baseline), and the final retained interval has positive length.

Thus the literal worst-phase interval cascade proves Lonely Runner for all doubling-separated speed sets (including equality ladders with possible isolated witnesses). It does not prove the source's unrestricted n≥7 claim. The recurrence's worst-phase threshold is sharp as an abstract interval-clip process: λ=2 can lose h at every stage under centered bad gaps; arbitrary phase adversaries with uniform λ<2 can exhaust the width sooner. Actual integer runner phase couplings remain additional structure.

This preserves the successful spirit of the old model but replaces its two false surjectivity/independence assumptions with a valid quantitative interval invariant. Three archive lenses: [S527 cascade model](https://github.com/eliottcassidy2000/math/commit/e05499d9c37f27f700d4641fe1426c3bc4765279), [nested double-occurrence windows](https://github.com/eliottcassidy2000/math/commit/d511689aeb824c70bd5cda4fe99475928a05744b), and [marked endpoint recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The peer's [sharp fractional far-peel law](https://github.com/eliottcassidy2000/each-problem/commit/6f3f96e63b6dbdc6287493901e3e3a8ddbfbfe5f) prices total clipped mass; the present lower bound instead prices the longest guaranteed surviving component, including closed endpoints.
