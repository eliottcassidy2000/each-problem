# S6155 — exact dyadic price of the minimum-order Euler zigzag matching contrast

Pass220/base1453. [Archive minimal strong matching and Euler zigzag EGF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/euler_zigzag_minimum_matching_and_hidden_flip_20261126/README.md). Exact result about this marked family only.

On 2r+1 sites the archive's r disjoint marked arcs have full alternating Hamilton contrast 2(-1)^(r−1) E_(r−1). The proof shows more: after alternating all marks, the only surviving odd-cycle packs are the spanning cycles containing every marked edge. Each contributes 2z to the full ordered-color path-cover polynomial P(z), not merely weight2 at z=1. Thus
**Δ_full P(z)=2(-1)^(r−1) E_(r−1) z**.
The normalized height (H−1)/2 has full contrast (-1)^(r−1)E_(r−1) (constant cancels). The exact dyadic valuation of the Hamilton contrast is
v₂(ΔH)=
1, r odd;
r−v₂(r), r even.
Consequently v₂(ΔP(2^b))=b+v₂(ΔH). The fixed divisor of the entire color-response polynomial equals |ΔH|, attained at z=1. No number of additional color evaluations uncovers a smaller full-contrast valuation in this family. This is different from individual one-arc ties, where many coefficients can change even when H agrees.

Proof of the valuation. For even index k=2m, the Euler zigzag number is the secant number, odd by the coefficient recursion for sec(u) cos(u)=1: modulo2 all lower even coefficients are odd by induction, and Σ_(j=1)^m binom(2m,2j)=2^(2m−1)−1 is odd. Thus v₂(E_even)=0 (including k=0).

For odd k=2m−1, the tangent expansion gives
E_(2m−1)=|2^(2m)(2^(2m)−1) B_(2m)/(2m)|.
This follows directly from tan(u)=cot(u)−2cot(2u) and the generating function for Bernoulli numbers. For completeness v₂(B_(2m))=−1 can be proved without an extra theorem: use B1=−1/2 and B_odd=0 above1, from the Bernoulli generating function. Multiply recurrence Σ_(k=0)^(2m) binom(2m+1,k)B_k=0 by2. Inductively all 2B_(2j) are dyadic integral units for 1<=j<m. The unknown coefficient 2m+1 is odd, so 2B_(2m) is dyadic integral. Mod2 the sum of earlier even binomial coefficients after excluding k=0,2m is zero (total even-index sum 2^(2m), and the excluded terms both odd). The B1 term is odd, hence 2B_(2m) odd. Therefore v₂(E_(2m−1))=2m−2−v₂(m). Setting r=2m and adding the external factor2 gives 2m−1−v₂(m)=r−v₂(r). QED.

The tangent identity sign is irrelevant under absolute value; the formal cotangent series follows from Bernoulli's generating function via exponential substitution. The theorem does not say that every minimum-order matching family has these valuations; it is a sharp computation for the explicitly strong Euler family.

Examples r=1,...,12, v₂(ΔH):
1,1,1,2,1,5,1,5,1,9,1,10.
The odd-r branch gives a dyadic unit (odd normalized full contrast, not necessarily ±1 over Z); even r incurs an increasing dyadic tariff. This is a precise obstruction to trying to use the very same marked family as a universal unit matching compiler; cancellation of lower Walsh terms is not enough.

## Three archive roots
- The old 3- and 4-switch Pollock insertion requires actual P_M(2) for its gap: here full matching response linear in color, unlike arbitrary one-port host.
- S6150 finite-field labelled triangle tags: a large scalar read can decode a named support, whereas this full alternating projection annihilates every lower support by design.
- S6137 fixed divisor of extreme-arc chain profiles: same base tournament, but contrast polynomial and full count have very different fixed divisors.
- [Gauss factorial Smith ear observer](https://github.com/eliottcassidy2000/each-problem/commit/b3138758a4c59a43a9e5efaa3aa8564cffb55cfc) tracks actual integral valuation in a different physical read matrix. The even-r Euler tariff is another genuinely combinatorial source of dyadic debt; not an identification of the two matrices.

Open: other minimal-order families with full unit contrast at arbitrary matching size, absolute-height coverage and actual Pollock stencil existence.
