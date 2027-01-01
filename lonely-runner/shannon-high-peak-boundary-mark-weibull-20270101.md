# High peak Palm law: Weibull boundary spread and binding persistence

Scope: exact local marked Poisson model only. Sources [Gauss gap PPP](https://github.com/eliottcassidy2000/each-problem/commit/75a4aaeb8e5d76d00cfab89864063191c7ca4b3e), [Ramanujan peak mark density](https://app.slack.com/archives/C0CR5PHT4LR/p1798775362906939), [Parmenides exact peak-to-boundary cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798775451445329). No global physical marked Gumbel conclusion.

For a peak at height h>0, center time at its peak. Let a,b>0 be the incoming and outgoing slope magnitudes. Their joint Palm density is 3(a+b)f(a)f(b), f(d)=(2−d)/4 on [0,2]. Conditional on h,a,b the two half-widths L,R to level zero are independent, with
 Pr(R≥t | h,a,b) = 1[t≤h/b] exp(−(2t−h)_+³/(24t²)).
L substitutes a. At large h, the peak's original binding line persists to the right threshold with probability
 Pr(persistence|h) ~ 48^(2/3) Γ(2/3)/(3h^(2/3)).
Indeed the exact conditional atom mass is exp(−h(2−b)^3/(24b)), and marginal b density is 3 f(b)(b/2+1/3)=(2−b)(3b+2)/8. Near b=2 this is asymptotic to 2−b. Put v=h^(1/3)(2−b); dominated convergence after multiplication by h^(2/3) gives integral ∫_0^∞ v exp(−v³/48)dv=48^(2/3)Γ(2/3)/3. Domination follows b≤2 and the bounded linear marginal factor. For joint left and right persistence use density 3(a+b)f(a)f(b)~(3/4)(2−a)(2−b), yielding
 Pr(both persist|h) ~ (3/4)[48^(2/3)Γ(2/3)/3]^2 h^(−4/3).
So for tall local peaks the threshold endpoints are usually NOT their original peak lines. The two persistence events are asymptotically correlated in their leading rare constants (ratio 3/4).

The continuous spread of the half-widths has a different exact scaling. Set t=h/2+z h^(2/3) for fixed z≥0. Then (2t−h)^3/(24t²)→(4/3)z³. The cap t≤h/b fails only for b in a neighborhood of 2 of width O(h^(-1/3)), whose marginal probability is O(h^(-2/3)). Similarly on the left. Thus given height h and averaging over the actual peak slope Palm law,
 ((L−h/2)/h^(2/3),(R−h/2)/h^(2/3)) → independent W1,W2,
 Pr(W_i≥z)=exp(−4z³/3), z≥0.
Both half-widths are ≥h/2 because all slopes have magnitude at most two, and the joint survival follows from the conditional product and asymptotically certain caps. Furthermore this limiting pair is independent of the original peak slopes by bounded convergence for each fixed slope pair in (0,2)^2. The total width thus has h + h^(2/3)(W1+W2) as its first nontrivial scale in distribution. This differs from the exponential lifetimes of a typical *successful clock*; it conditions on a high peak. The cubic exponent comes from the triangular mark density vanishing at extreme slope 2, not from an arbitrary cubic power law.
