# Fold the alternating carousel half-word derivations

Let D=D_max, and S be the automorphism of the slot polynomial ring interchanging every + and − sign, retaining wildcard *. Then D_min=S D S, S²=I, and constant-term evaluation ev_0 is invariant under S. Let T=S D (not an ordinary derivation). For all m≥1 the half-word count F_m is exactly ev_0 T^m x_{*−}. Indeed T²=S D S D=D_min D_max, and for odd m the extra S at the left disappears under ev_0. Thus the formal EGF including empty word is
1+ev_0(exp(z T)x_{*−}).
This avoids a formal square root of the two-step operator and makes the sign involution explicit.

Introduce the even and odd projections E=(I+S)/2 and O=(I−S)/2, and symmetric and antisymmetric derivations P=(D+SDS)/2 and Q=(D−SDS)/2. Then P preserves each sign-parity subspace while Q exchanges them. On the direct sum even⊕odd the folded operator is
T = [[P,Q],[-Q,-P]].
For F(z)=exp(zT)x_{*−}, write its even and odd pieces A,B. They satisfy
A'=PA+QB, B'=−QA−PB,
with A(0)=(x_{*−}+x_{*+})/2, B(0)=(x_{*−}−x_{*+})/2. Only A survives constant-term evaluation. In the shifted matrix Riccati variables (Y,U) from the peer's calculation, P Y=Y(E_{+-}+E_{-+})Y+I−J/2, QY=Y(E_{+-}−E_{-+})Y, and similarly for U without the constant term. The even vector field is symmetric, the odd vector field is skew, making the two modes explicit. Since P and Q generally do not commute, eliminating B does not simply produce a scalar equation A''=(P²−Q²)A; the exact residual is [P,Q]B. This commutator is a precise obstacle to a naive cosine/hyperbolic-cosine scalar EGF.

The operator description complements the six-variable differential recurrence https://github.com/eliottcassidy2000/each-problem/commit/921ad9898be459eb3358cbe5a8ddd6675966aa00 and Hadamard's matrix Riccati variant posted at Slack 1798593785.849439. It is a formal EGF, not an explicit scalar analytic evaluation or a Chan–Pak theorem.
