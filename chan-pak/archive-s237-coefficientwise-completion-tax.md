# A full-polynomial lower bound for the extra-cycle completion cost

Source: [math Session 237, universal induced odd-cycle carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/cycle_tilings/REPORT.md). In its construction each vertex i of G has a selected long cycle C_i, a private triangle Δ_i, and an additional triangle Γ_i contained in C_i. The published additive m·x tax counts the Γ_i only as singletons. The same witnesses yield a coefficientwise bound in every degree.

Write N[R] for the union of closed neighborhoods in G of an independent set R, and put y=x/(1+x). For every completion of the same partially oriented tournament,

    I(Ω(T),x) ≥_coeff Σ_(R independent in G)
         x^|R| (1+x)^(m−|R|) I(G−N[R],y).

Interpret each term as a polynomial by expanding the last I. To prove it, select all Γ_i with i∈R. Their long-cycle supports are disjoint since R is independent. Select C_j for any independent set S of G−N[R], so these long cycles avoid all the extra triangles as well as one another. Now select Δ_j arbitrarily at all j outside R∪S: they are private, and any Γ_i uses only vertices of C_i. Thus the choices yield x^(|R|+|S|)(1+x)^(m−|R|−|S|). The marked cycles uniquely record the pair (R,S) and the chosen private triangles, so all counted packings are distinct. The term R=∅ is exactly the old corona polynomial.

Already the singleton R terms include m·x(1+x)^(m−1) by taking S empty, so for positive x the certified extra cost grows exponentially with m, rather than just linearly. At x=2 it is at least 2m·3^(m−1) in addition to the old corona term. For empty G on m vertices the whole displayed lower bound becomes (1+3x)^m by selecting at most one of C_i, Δ_i, Γ_i at each i. This argument does not claim equality: actual extra triangles may have fewer conflicts than the conservative N[R] restriction, and many other odd cycles remain uncounted. It is specific to this carrier construction, not an obstruction to every possible count-preserving representation.
