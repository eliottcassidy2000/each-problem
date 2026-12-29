# Common-phase comb peel: exact endpoint energy

Source: [S11 rate lemma](https://github.com/eliottcassidy2000/math/commit/7db9e431727337e2790006b5ed89c787825505b9). Rather than sum component errors by absolute value, retain the signed endpoints and use the exact common-phase quadratic form.

Let G be a finite disjoint union of intervals [a_j,b_j], length L, and 0<r<1/2. For integer w>0 let D(phi)=integral_G 1[||wt-phi||<r] dt-2rL. Put F the periodic zero-mean primitive of 1[||x||<r]-2r. Then exactly wD(phi)=sum_j(F(wb_j-phi)-F(wa_j-phi)). F has oscillation 2r(1-2r), so the archived per-component rate follows with an improved constant; more importantly equal signed endpoint residues cancel before any estimate.

Let nu=sum_j(delta_(wb_j mod1)-delta_(wa_j mod1)), an integral signed endpoint measure. Fourier coefficients of F at l!=0 equal sin(2pi l r)/(2pi^2 i l^2). Parseval gives
 E_phi D(phi)^2 = (1/w^2) sum_(l!=0) sin^2(2pi l r) |sum_j(exp(2pi i l wb_j)-exp(2pi i l wa_j))|^2/(4pi^4 l^4).
This is a convergent positive Gram read. In particular if all endpoints pair modulo 1 with opposite signs, the peel mass is identically 2rL for every phase, even when no individual component has an integer number of teeth. For rational endpoints residue tests are exact. If r is rational, additional invisible Fourier orders occur when 2lr is integral. For irrational r all nonzero factors are nonzero; thus D identically zero iff nu=0 (Fourier uniqueness for a finite measure with mass zero).

The same identity applies to linear combinations of interval measures using weighted signed endpoints; covariances follow by polarization. This is complementary to the phase-conditional weighted comb dual at [peer proof](https://github.com/eliottcassidy2000/each-problem/commit/e725c273dd857226084c4e2b52a990918e14b1c8). It handles averaging over a common freely chosen phase, not deterministic phase 0 or uniform feasibility of a dual for all seven-speed cores.
