# Archive transfer 620: the Baer/Jacobsthal coincidence is isolated

Actual [opus S71i](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd) read in full: session log and both message copies. The source refutes extension of forbidden Hamilton counts from Fano/Baer 7,21 to 273, gives Jacobsthal formula and period-six congruence, and emphasizes numerological rather than predictive Baer correspondence. Here are exact number-theoretic refinements and a concrete strong realization of the counterexample.

For n≥0 write P_n=I(path_n,2)=(2^(n+2)−(-1)^n)/3. Let q=2^a, a≥1. Then

P_n = q²+q+1  iff  (q,n)=(4,4).

Proof: 2^(n+2)=3q²+3q+3+(-1)^n. For q=2 the RHS is 20 or 22, never a power of two. For q≥4, odd n gives RHS=2 mod4, impossible. For even n and q≥8, RHS=4 mod8; the only admissible power would be 4, smaller than RHS. At q4 and n even, RHS64 gives n4. Thus even among all powers of two, not just the Baer tower, the numerical projective-plane/path collision has exactly one rung. This does not assert any equality of geometric structures.

## Exact prime-power clock

For odd prime p≠3, let d=ord_p(-2), b=v_p((-2)^d−1). Since P_n=(-1)^n((−2)^(n+2)−1)/3, the order criterion and elementary lifting the exponent give
v_p(P_n)=0 if d does not divide n+2; otherwise b+v_p((n+2)/d).
For p=3, v_3(P_n)=v_3(n+2) by the same formula with d=1 and subtracting v_3(3). The base p=7 has d=6,b=1, so 7^k divides P_n iff n+2≡0 mod 6·7^(k−1). The period-six claim now comes from the multiplicative order, not an assumed tournament period. A prime-power generalization is exact even when exceptional Wieferich valuations increase b.

## Explicit strong H=273 witness

Eight labeled vertices have out-neighbor bit masks [22,248,2,165,44,5,61,117], with bit j indicating arc i→j. All eight reachability masks are 255. For the endpoint subset DP D({i},i)=1 and D(S,j)=Σ_{i∈S−j, i→j} D(S−j,i), full-set endpoint counts are [50,17,66,20,30,55,19,16], summing to 273. Verified exactly in JS; this independently realizes the source's Baer-tower counterexample in a strong tournament without relying on any general achievability claim. The source's claim that all other odds are achievable is not deduced from its count of abstract independence sequences.

The full Chan–Pak problem remains open; neither the isolated coincidence nor the explicit 273 board predicts its asymptotic bounds.
