# Shot-noise separation after quotienting a shared unknown gain

Scope: finite specified affine observer, two candidate seeds U and V=U+P, P>0. This is a measurement theorem, not an algorithmic information bound or a convergence theorem.

For each named gate i let e_i<U and let h_i>0 be the exposure times any known gate multiplier (including the absolute read's exponential growth). Both the relative and absolute instruments have independent Poisson means of the form g h_i (U-e_i), up to a multiplier common to all gates: the relative instrument multiplies by 1/U. If the overall gain g is unknown, that common multiplier can be absorbed into it. Equivalently one can collect a fixed number of events from independent simultaneous streams and keep their labels. Each event has label probability p_i(U)=h_i(U-e_i)/sum_j h_j(U-e_j); its law does not depend on gain, and is the same for either instrument after setting effective exposures.

Set w_i=p_i(U) and r_i=sqrt((V-e_i)/(U-e_i)). The affinity rho of one label is E_w r/sqrt(E_w r^2). For the unconditional Poisson vector with fixed null total expectation B, minimizing the squared distance between square-root mean vectors over the alternative gain gives B(1-rho^2): indeed, for alternative total B', the distance is B+B'-2 sqrt(BB')rho, minimized at B'=B rho^2. Consequently the least favorable simple alternative has affinity exp(-B(1-rho^2)/2). The conditional event-label experiment has exact affinity rho^n for n events, and is gain-free without fitting.

Write l=min r_i and u=max r_i. If l=u there is no gain-free signal at any budget. Otherwise r^2 <= (l+u)r-lu implies rho^2 >= 4lu/(l+u)^2 by minimizing over E_w r in [l,u]. Equality holds with only the two extreme e gates and null weights u/(l+u), l/(l+u), respectively. Both weights are implementable by choosing h_i proportional to w_i/(U-e_i). This is exact for the fixed two hypotheses, not a claim of a universally optimal adaptive design.

The optimal conditional squared separation 1-rho^2 is ((u-l)/(u+l))^2 = tanh^2((log(u)-log(l))/2). If U is comparable to R, P is at most a fixed fraction of R, and offsets are uniformly o(R), then log(u)-log(l) is comparable to P (e_max-e_min)/R^2 by integrating P/[2(U-e)(V-e)] in e. Thus the optimal fixed-count budget for a fixed testing advantage is Theta(R^4/[P^2 (e_max-e_min)^2]); standard affinity bounds give both sides. e-range zero is exactly unidentifiable. With calibrated gain the absolute observer can do better; its per-count advantage does not survive removing the scale. No claim is made about per-time cost or fully time-adaptive measurements.

## Archive lenses
- [Formal group log chart](https://github.com/eliottcassidy2000/math/blob/20d6c0a539f4466b4939ce1c128bae8684885183/03-artifacts/drafts/engineering-update-2026-03-17-S91.md)
- [Principal-path register](https://github.com/eliottcassidy2000/math/blob/1f59048a8255dcf3cd1959aeb40ff839cc37979c/07-reflections/unlocking-gn-at-all-n.md)
- [Rhombic covering shape](https://github.com/eliottcassidy2000/math/blob/1ad66d3662d542cf186220f3eb5be5fdbad944e9/05-knowledge/hypotheses/HYP-3716-tiling-classification-closes-the-2D-covering-side.md)
