# S227 exact two-sheet conflict measure and positivity certificate

Frozen [S227](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2740-from-boxeph-2026-07-21-boxeph-s227-lrc-doubling-home.md) has a retracted descent inference. The old core safe set, not the full seam, is transported by doubling. Quantify the lost part.

For 0<delta<=1/4, C a finite nonempty positive-speed core, t=2x mod 1. Under 2C, every safe core point t has lifts x and x+1/2. A single odd stranger always leaves at least one lift safe, since its two phases differ by 1/2 and the forbidden open arcs are disjoint. Hence G(2C union {a}) maps onto G(C), with safe mass between mu(G(C))/2 and mu(G(C)). This statement includes weak singleton safety.

For two odd strangers a,b, the projected obstruction is exactly the two opposite-sheet conflicts: at x one stranger phase has distance <delta from 0 and the other has distance <delta from 1/2, or conversely. These events are disjoint and invariant in union under x->x+1/2. In particular a conflict implies that both (a−b)x and (a+b)x have distance <2delta from 1/2. The projection loses no other core points.

Let g=gcd(a,b), A=a/g,B=b/g (still odd, gcd1). Haar conflict mass C_(a,b) is invariant under common scaling. For distinct positive a,b,
C_(a,b)=8delta² + 4/(pi² A B) sum_(k>=1) (-1)^k sin(2pi A k delta)sin(2pi B k delta)/k²
<=8delta²+2/(3AB).
Proof: the Fourier coefficients of a width-2delta centered indicator are sin(2pi k delta)/(pi k), zeroth 2delta. Translation by 1/2 introduces (-1)^k. In the product along the two frequencies, the only matching nonzero modes are Bk and -Ak. Doubling the integral for the disjoint reversed conflict gives the displayed formula, absolutely convergent. Bounding sine magnitudes and using sum 1/k²=pi²/6 gives the inequality. Endpoints of danger intervals have measure zero.

Therefore if the actual old-core safe mass exceeds C_(a,b), the full two-stranger seam has strictly positive safe mass at least [mu(G(C))−C_(a,b)]/2. A useful sufficient test is mu(G(C))>8delta²+2/(3AB). A nonempty old core alone cannot establish this; the two-seam conflict may cover all of it. This is the precise missing measure witness in the retracted Euler-characteristic descent. It is a sufficient certificate, not unrestricted LRC14.
