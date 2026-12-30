# Transfer 3192 — sharpen the far-element fee by at least 16
Source Klein S94 6ca1996a607e9f6dcfd5a095befa4a87bdc4c21d; actual script 04-computation/ly_far_element_rate_lemma_klein.py read in full. J(A,E) measures t avoiding sectors A⊂{1,...,6} for all offsets E, where sector j=[j/7,(j+1)/7).

The published archive's error bound 2 comp(A,E)|A|/w can be replaced by comp(A,E) r(7−r)/(49w), r=|A|. Proof valid for every measurable periodic forbidden region U of measure p. Let F(t)=∫_0^t (1_U(x)−p)dx, 1-periodic. Total positive variation per period =p(1−p), hence osc F≤p(1−p). For any interval [a,b], ∫(1_U(wx)−p)dx=(F(wb)−F(wa))/w, bounded by osc F/w. Apply to each good component (including circular wrapping by merging endpoint intervals if appropriate). The constant is optimal for a single connected forbidden arc, because its primitive rises by exactly p(1−p); at arbitrary w choose endpoints realizing this rise. With r sectors, improvement factor 98/(7−r), at least 49/3. The new upper error for the signed dual L_y is
K_new(E)=Σ_r |y_r| [r(7−r)/49] Σ_{|A|=r} comp_circle(A,E).
If whole circle, error zero for integer w. Better still compute actual osc F directly by cumulative signed sector widths on the 7-point grid, which may be smaller than r(7−r)/49. Exact expression: osc(range of prefix sums of increments (7 1_A(j)−r)/49), j=0,...,6. This is a named staircase/carry register, not an independent-mode approximation.

This reduces S94's finite middle band sharply; no claim that the sign-weighted cap is globally proved.
