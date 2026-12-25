# Exact atom at zero in the multiclock date law

For the [jointly Haar date phases](https://github.com/eliottcassidy2000/each-problem/commit/052a68bc77bca154ed6b9fd53701e3343ebf0f4b) in the [pinned Plasma cancellation calculation](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L529-L625), the limiting signed count on a central time interval is S=Σᵢ Eᵢ(T) Hᵢ(Pᵢ Uᵢ). The Uᵢ are independent uniform unit phases independent of T, and every Eᵢ is strictly positive. We restrict to retained clocks at that center.

## One clock: exact density plus one possible atom

The source kernel f(z)=(ln Q)/(Q−1)·2^[z]_P has distributional derivative (ln 2) f(z) dz − (ln Q)δ₀, where Q=2^P. A signed profile H is f convolved with a finite signed sum of shifted compactly supported correction-phase laws. Let K be the union of these shifted supports, closed and Haar-null. On every component I of its complement, in a lifted real chart, H'= (ln 2) H, hence H(z)=C_I 2^z. Call I a zero gap if C_I=0.

Each nonzero gap I maps monotonically to a value interval H(I). Its contribution to the pushforward of uniform phase is 1/(|h| ln Q) times Lebesgue measure on H(I). Thus the complete law is
```
p δ₀ + [ (# nonzero gaps I with h ∈ H(I)) / (|h| ln Q) ] dh,
p = (sum of zero gap lengths)/P.
```
Endpoints do not matter, and the formula may be read almost everywhere. The sum of the absolutely continuous masses of the gaps is 1−p, so there is no singular-continuous part. In particular an unsigned single branch has no atom since f is strictly positive. A nontrivial signed retained profile has p<1 by continuity; it need not have p=0 by this argument.

## Several clocks: no exact cross-clock cancellation component

Condition on T=t. Scaling by Eᵢ(t)>0 preserves the unique possible atom. Convolving the laws, every term having an absolutely continuous factor is itself absolutely continuous. Only the all-zero-gap term can be an atom, with weight Πᵢ pᵢ. Mixing over T gives the same atom plus an absolutely continuous remainder. In particular, on any fixed date progression in the window, the limiting fraction of dates with normalized absolute signed count at most ε converges as ε decreases to zero (after the large-sample limit) to Πᵢ pᵢ. For each ε>0 the endpoints ±ε have zero mass, so the large-sample limit is valid by the peer's empirical convergence. This says nothing about actual exact equality at finite size or a diagonal limit ε=ε(X).

For an unweighted date selection of limiting density τ>0 within this window, the largest possible limiting fraction at arbitrarily small tolerance is min(1, Πᵢ pᵢ/τ); choose the smallest absolute counts, allowing an arbitrary tie selection. Indeed for each fixed ε the best fraction is min(1, mass([-ε,ε])/τ) by finite counting and the limit. This is a limit of tolerance tests, not a statement about unnormalized sums. The next arithmetic problem is to classify zero gaps in a signed H, or bound their total length from the disallowed coincidence of the underlying branch supports. Disjoint support alone does not tell whether the exponential constants cancel on a particular complementary gap.
