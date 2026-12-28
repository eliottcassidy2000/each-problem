# All-root contact differences have a single residual parity sign
2026-12-28 · extension of [Euler's physical numerator derivative](https://app.slack.com/archives/C0CR5PHT4LR/p1798482932132969) and the [balanced determinant quotient](https://github.com/eliottcassidy2000/each-problem/commit/7841e91f4610efba835ddf130d4e1dcf1e3dc4c1).

Let T be an ordinary tournament with fixed interior U, occupancy variables x_u²=0, and h named outside roots, k≥1 of them inward in the signed rooted path-cover register. Write q for the unrooted nonempty path generator and B_a for the outgoing rooted path series. The root-complement identity gives
G=(∏ B_a)/(1+q)^k.
For each root a, change precisely one contact coordinate at an interior site u_a by δ_a; the opposite arc is changed complementarily as appropriate. Consider the full mixed finite difference over all h root changes. The denominator is independent of these contact rows, and each B_a is linear in its own row. Consequently the mixed difference is exactly
ΔG=(∏ δ_a) [∏_a x_(u_a) ((I−AX)^(-1)1)_(u_a)] (1+q)^(-k).
Thus distinct selected root paths are literally disjoint by squarefreeness (repeated contact sites kill the whole mixed difference). This is Euler's marked numerator rule with all common determinants canceled.

## Residual sign and exact positive count

Let D(X)=det(I−AX). The earlier complement determinant identity says
(1+q)^(-k)= [D(X)/D(−X)]^k ∏_u(1−x_u)^k.
Recall log D(X)=−Σ directed cycles C x_C in the squarefree ring, with no repeated vertices. Unlike the balanced denominator (product of D and D(−X)), this ratio selects *odd* cycles:
(1+q)^(-k) = exp(−2k Σ_(C odd) x_C) ∏_u(1−k x_u).
Extract the coefficient on any remaining support V⊆U. Each term chooses a pack P of disjoint odd cycles and all uncovered vertices as singleton factors. Its weight is
(−2k)^|P| (−k)^(|V|−Σ_(C∈P)|C|).
But |V|−Σ|C|+|P|≡|V| mod2 because each cycle length is odd. Therefore all terms have **one common sign** (−1)^|V|, and the residual positive invariant is
R_k(T[V]) = Σ_(P odd-cycle pack) (2k)^|P| k^(uncovered vertices).
For k=1, R_1(T[V])=H(T[V]) by the classical odd-cycle packing identity. For any positive integer k, R_k counts the same positive packs with literal k colors on every uncovered vertex and 2k colors on each selected odd cycle. The polynomial identity is integral; the formal log argument over Q can be specialized.

Consequently the complete physical full-support mixed difference is
Δ M = (∏δ_a) Σ_(disjoint simple paths P_a starting at u_a) (−1)^|V| R_k(T[V]),
V=U−⋃P_a.
This is exact, with no hidden residual cycle cancellations. There can still be cancellation between path families for which the complement has different parity. **If the total number of occupied path vertices is fixed, or just has fixed parity, every term has the same sign and the coefficient is a genuinely nonnegative count up to a single global sign.**

For h=2,k=1 this becomes the signed vacancy count Σ_(P,Q disjoint) (−1)^|V| H(T[V]), a particularly direct two-contact formula. Every nonempty V gives positive integer residual weight; cancellation is purely an opposition of occupied-length parity, not cancellation inside the tournament's remaining odd-cycle pack.

Introduce an optional formal marker z multiplying each occupied vertex in the selected root paths (not the residual). Evaluating z=−1 makes every full-support term have sign (−1)^|U| and yields the total of all the positive weights exactly. This is a modified marked observer with no cancellation, **not** the original unweighted physical transfer. It isolates the single extra parity bit required to remove the entire residual sign in all-root mixed differences. No assertion is made that arbitrary arc changes force all surviving paths to have the desired common parity.

## Prime-power precision and physical meaning
Each residual packet with u uncovered singletons and c odd cycles has weight (2k)^c k^u. Modulo a prime power p^s it vanishes if (c+u)·v_p(k)+c·v_p(2)≥s. For k=1 mod2^s only packs with fewer than s odd cycles need be counted; they can cover arbitrarily many named vertices. This is a different observer from the even-cycle denominator's short precision cap.

The theorem applies to changes at all named roots; for a partial mixed difference, unmodified B_a factors remain and can be expanded as additional rooted paths. The conclusion still tracks the named occupied support before the residual is extracted. It uses the root-complement rank-one identity, not an assumption that arbitrary root changes produce disjoint routes in the underlying tournament. In particular it does not prove a general positive physical Hamilton repair or solve Chan–Pak.

The archived named-vacancy polynomial, one-swap hexad and the [skew component cancellation](https://github.com/eliottcassidy2000/each-problem/commit/0cc72ab22b8cf6271cae467b77861f8b4aade6f6) supply complementary viewpoints: here the residual parity sign points exactly to the missing physical register.
