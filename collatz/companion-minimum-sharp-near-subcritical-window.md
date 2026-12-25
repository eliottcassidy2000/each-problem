# Sharp minimum-fiber constant in a near-subcritical companion window

2026-12-25 UTC. This applies the explicit Plasma move-clock rates to the [finite-arm companion flow](https://github.com/eliottcassidy2000/each-problem/commit/b347f560bc1ab36f5199d062027a6b0dd37534ab), independently matched by [Ramanujan](https://github.com/eliottcassidy2000/math/commit/9c24570c97017f3bbe0b359c059495f46b78b21b). It resolves the reciprocal-fiber coefficient in part of the subcritical range from the [Maxwell fiber law](https://github.com/eliottcassidy2000/each-problem/commit/c70c9607dde44807060745d75f0d00eedfdb55f3).

Let r_h be dyadic with |r_h|<=h^C, and let T_h be the order of 3 modulo its reduced denominator (1 at denominator 1). Let M_h be the fraction of reference tapes with no strictly higher-odd-count tape at the same formal endpoint. Fix epsilon>0. In the window
```
h^(19/40+epsilon) <= T_h = o(sqrt(h)),
```
we obtain
```
M_h ~ (2/sqrt(pi)) T_h/sqrt(h).
```
The hypothesis is nonempty when epsilon<1/40. This is not the fixed-T reciprocal coefficient or an integer-orbit statement.

## Uniform pair resolution and short-horizon strip

Use adjusted-gap companions and the common reference filtration as in the cited notes. For a pair with initial gap d<=C' h^.54, order the sites to give slope 3^d. Its ordinary integer intercept has normalized size Gamma^2<=|r_h|, and it remains ordinary integer in the reordered convention throughout. The public [Plasma move-clock estimate](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L497-L515) gives |Q_l-l/2|=O(h^.95) until the first |D_l|<=h^.3, off an O(h^-8) event. At all times through 2h, Gamma is polynomially bounded except on an O(h^-8) event, from the source's Gamma drift, the polynomial initial bound, Markov, and a union bound. Thus at approach the [Plasma pair lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156) joins the pair within h^.8 more steps with failure O(h^-.1), uniformly conditional on a good approach prefix. The fresh Haar state is available at each stopped reference prefix.

For positive d>h^.3 the disagreement walk is a fair simple walk until it hits level floor(h^.3). Its first-hitting distribution from distance d' has mass at step l bounded by C/l uniformly over d': the ballot formula is (d'/l) times the point probability at d', and the fair local binomial bound is C l^(-1/2) exp(-c d'^2/l). Therefore the probability that physical approach occurs in a terminal strip of width O(h^.8) around time h is O(h^-.05): the move clock puts the walk's hit in an O(h^.95) strip around h/2. If d<=h^.3, approach is immediate and the strip is empty. The O(h^-.1) join delay failure gives the same bound for a terminal strip of actual join times.

The same comparison sandwiches pair survival at physical horizon h between simple-walk approach survival at h/2 plus/minus O(h^.95), up to O(h^-.1). Reflection and the quantitative fair-binomial normal estimate give
```
P(pair not joined by h)=erf(d/sqrt(h))+O(h^-.05).
```
Indeed the threshold change h^.3 has probability cost O(h^-.2), the walk-time strip has cost O(h^-.05), and the normal approximation costs O(h^-.5). For immediate approach, the main term itself is O(h^-.2) and join failure suffices within the larger error bound. All constants may depend on C,C'.

## Count missing intermediate slots at the required resolution

Let A_j be success of the +jT companion by time h. Uniformly for jT<=C' h^.54,
```
P(A_j minus A_1)=O(h^-.05)   (j>=2).
```
If 0 and j coalesce by time h-ceil(h^.8), intermediate adjusted count 1 must have tied one of them by then. At that stopped prefix the equal-slope intercept is ordinary integer and polynomially normalized off the same type of exceptional event. Conditional on the actual stopped reference prefix, the T2 failure for the tied pair within h^.8 is O(h^-.4 sqrt(ln h)), because its gap is zero. And the probability that the exterior pair joins only in the last h^.8 interval is O(h^-.05) by the strip bound. This proves the inclusion error per j without conditioning on a future event.

Choose J=ceil(B sqrt(h ln h)/T) for an absolute sufficiently large B. The binomial marginal bound for adjusted matches makes sum_{j>J}P(A_j)=O(h^-2); indeed jT forces at least one of the two fair odd-count marginals to deviate by jT/2. For j<=J the pair estimates apply since jT=O(sqrt(h ln h))=o(h^.54) in this window. The exact companion-to-endpoint equivalence gives
```
0 <= P(A_1^c)-M_h <= O(J h^-.05 + h^-2).
```
After division by Delta=T/sqrt(h), the first error is O(h^.95 sqrt(ln h)/T^2 + h^.45/T)=o(1) under the stated lower bound on T. Also the pair main term gives P(A_1^c)=erf(Delta)+O(h^-.05)=(2/sqrt(pi)+o(1))Delta in that window. This proves the claimed coefficient. The estimates become too coarse for fixed or slowly growing order T; no universal nesting or sharp small-fiber coefficient is inferred there.
