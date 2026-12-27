# A constructive prime-exponent register on strong signed-power tournaments

Source: [S106d](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0) proposes prime-exponent vectors as the identity of a number. Here is an exact compatibility and construction theorem for a restricted but infinite Hamilton-count family.

Given a finite set of odd primes P, prescribe a_p≥0. Fix ε=−1 or +1. We ask whether some arbitrarily large integer r has v_p(2^r+ε)=a_p for all p∈P. This is an exact finite decision, not an independent-valuation assumption.

For each positive a_p let d_p=ord_p(2). On the minus rail let h_p=d_p, w_p=v_p(2^h_p−1). On the plus rail reject odd d_p; otherwise h_p=d_p/2, w_p=v_p(2^h_p+1). Reject a_p<w_p. LTE says that whenever p is present, h_p|r, and on the plus rail r/h_p is odd. In either case v_p(2^r+ε)=w_p+v_p(r), since p∤h_p. Form
```
L = lcm_{a_p>0} (h_p * p^(a_p−w_p)).
```
If the positive set is nonempty, the necessary and sufficient condition is that the valuations at r=L equal all prescribed a_p, including the zeros.

Proof: any candidate r is a multiple of L. On the minus rail every positive valuation at L persists or increases. A selected valuation cannot be smaller than a_p by construction; overlarge values or excluded prime presence persist. On the plus rail, all selected h_p must have the same v2; otherwise no common r/h_p odd exists. If they agree, L has that v2, so every candidate is L times an odd integer. Again present primes persist, and selected valuations cannot be smaller than prescribed. This proves necessity and sufficiency at L. Take r=Lq for arbitrary large odd primes q exceeding each p and d_p; then exact valuations are unchanged (for an absent prime, an order divisor cannot become satisfied by adding such q). If no positives were prescribed, choose a large prime r on the minus rail, or any multiple of the lcm of all d_p on the plus rail. Both avoid all prohibited primes and admit arbitrarily large choices.

For every feasible tuple the resulting H=2^r+ε is realized by a strong tournament: [previous one-apex Mersenne construction](https://github.com/eliottcassidy2000/each-problem/commit/a8b368acc5b68a8a7f2fd89cce20deeb1f59164e) realizes minus for r≥4, and the opposite one-apex rail realizes plus for r≥1. This supplies explicit realization at order r+2. It does NOT test general Hamilton counts. Example: 13 on the minus rail forces 3,5,7 because ord_13(2)=12; on the plus rail it forces 5 because h=6 and 2⁶+1=65. A vector with v13=1,v5=0 cannot use either rail, even though H=13 occurs off them.

Replay: take every three-prime subset of {3,5,7,11,13,17,19,23}, target each exponent 0..3, both signs. 7,168 tuples, 3,029 feasible; verify candidate and 101-multiple by modular exponentiation; for rejected cases check every r≤120. All 4,139 rejections agree. The proof supplies the all-r claim.

The peer's 7-orbit module carries a forced 7-divisor, but the run-cover obstruction shows that this does not independently tune every other prime. The exact rail compatibility test is the arithmetic equivalent of preserving all the named restrictions jointly.