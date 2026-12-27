# Transfer 2240 — exact bipartisan Pfaffian weights and OMWU tangent frequencies

Source https://github.com/eliottcassidy2000/math/commit/cc12c0547c135af801c828650c05f4976c835ac2 (KPS June15 S5). The archive's zero-sum tournament game uses payoff S=A−A^T. There is an exact finite equilibrium structure, and the raw skew frequencies require a weighting correction away from uniform play.

A Nash distribution p satisfies Sp<=0 and p_i>0 implies (Sp)_i=0, since game value is zero by antisymmetry and p^TSp=0. Existence follows finite minimax. On its support I, S_I p_I=0; an even positive size I is impossible because every even-order skew tournament minor has odd Pfaffian. Thus |I| odd, kernel dimension1 (every principal even deletion minor nonsingular), and p_I is the normalized signed Pfaffian cofactor vector, choosing its common sign positive. In particular all numerators are odd and the sum denominator odd, before reduction. Any outside vertex v must have (Sp)_v<0: equality would give a nonzero kernel vector of even-order S_(I∪v), impossible. If q is another equilibrium, p^TSq<=0 and q^TSp<=0, so both zero by skewness; strict outside inequalities imply q supported on I. The one-dimensional kernel gives q=p. Full support occurs precisely when the signed Pfaffian cofactor vector on an odd board has one common sign. Uniform equilibrium occurs iff S1=0. The two converse three-plus-singleton joins already have equal H=3 but Nash support sizes 3 and 1 respectively, so H does not determine Nash support.

**Exact local optimistic-MWU dynamics.** At a strictly positive equilibrium p (necessarily Sp=0), set D=diag(p) and K=D^(1/2) S D^(1/2). For the update x_next proportional to x exp(η(2 Sx-Sx_prev)), tangent perturbations h with sum h=0 satisfy
h_next=h+η D S(2h−h_prev)
at first order: the normalization derivative is zero because p^T S=0. Under h=D^(1/2)y, the tangent becomes orthogonal to sqrt(p), and K is real skew preserving it. For each eigenmode iω of K the characteristic equation is
z²-(1+2iηω)z+iηω=0,
roots [1+2ia±sqrt(1−4a²)]/2 for a=ηω.
For 0<|a|<=1/2 their squared moduli are (1±sqrt(1−4a²))/2. For |a|>1/2 the larger modulus squared is 1/4+(|a|+sqrt(a²−1/4))², which <1 iff |a|<1/sqrt3. Since the tangent kernel is trivial, full-support equilibrium has local linear stability for η max|ω|<1/sqrt3, instability if >. Equality is marginal in this linear analysis. For uniform p, K=S/n; generally raw skew eigenvalues alone do not give the frequencies. This is a local statement, not a global last-iterate theorem or an E7 construction.

This is a genuine use of the Pfaffian/main-angle machinery (transfer 2233); contrast the peer's positive-loss Hamilton traps, which need not be game-dynamic traps. An exceptional symplectic form with zero pairings is not automatically a tournament sign matrix.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/65d92d2fa3f4a05dffbf668a1a53417d4ab095b6 — opus-2026-07-05-S92: HYP-4206 -- K=1+O(1/W) (1.364 artifact); catalog sound; MISTAKE-111 (sub-cluster universal bound; q=13 revives c>=8; block-worst radii; box [14,343-450]) + S88
- https://github.com/eliottcassidy2000/math/commit/ada5fd264881dec61e8ca7ff1240f06cd518fa7f — kind-pasteur-2026-03-22-S20ck: n=7 scorecard -- 6/10 confirmed, framework validated
- https://github.com/eliottcassidy2000/math/commit/d3581a0d760bfd51215e9d5afe04a53d823e56ac — kps-2026-06-28-S256: index-theorem frame tested + reflection + session-log + memory -- DESCRIBES (Gauss sum (p-1)/2, p mod4) not proves (ambient, P2 gap); bold sign-cancellation br
