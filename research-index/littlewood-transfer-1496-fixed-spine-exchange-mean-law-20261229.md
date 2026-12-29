# Transfer 1496: exact exchange law in the actual fixed-spine ensemble

Source [Opus Apr 4 S20](https://github.com/eliottcassidy2000/math/commit/12b9026f703129039dfb516d1ddf5ca77d734d4d) and its literal [exchange_renormalization.py](https://github.com/eliottcassidy2000/math/blob/12b9026f703129039dfb516d1ddf5ca77d734d4d/04-computation/exchange_renormalization.py). The code enumerates *uniform fixed-spine tilings*, not uniform labeled tournaments. Hence the reviewed uniform raw regression slope/interaction results in [1494](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d6a002441b640c73756df238eee654334d64dae) and [peer refinement](https://github.com/eliottcassidy2000/each-problem/commit/f2d078ec72cbb56ea484ba07a4b535df89646d50) do not automatically apply. The actual ensemble has its own exact mean laws.

Use the increasing spine convention, up to converse. Parent m=n−1 has terminal vertex r; adding v fixes r→v, while the m−1 other new contacts are free. Let W be beaten old vertices, |W|=s, so r∉W; choose W uniformly in the nonterminal (m−1)-set. The triangle increment remains #arcs W→(V−W). Split off r:
E[Δc3 | T,r,s] = s(m−1−s)/2 + s·d^-_r/(m−1).
The first term uses only completeness among the nonterminal vertices; the second counts old arcs i→r with i∈W. This corrects the unconditional parent-independence assertion when the frame has fixed the terminal edge. In a uniform old spine board d^-_r has expectation m/2 (one forced incoming edge and m−2 fair contacts). Averaging s gives the exact mean in the uniform new spine:
E_spine Δc3 = [m(m−1)+2]/8.
Equivalently every triple containing v normally has cyclic probability1/4 under the spine, except the three consecutive last vertices, which have two forced adjacencies and cyclic probability1/2. The archive used m(m−1)/8, which omits this extra 1/4.

## Terminal-conditioned Hamilton response
Use the parent path starts a_i, ends b_i and ordered nonempty two-path port counts K_ij as in [1492](https://github.com/eliottcassidy2000/proven-conjectures/commit/c0d3d41f3ab61eaffd2b7bedd7d43ea6dbc11c5c). Put t=s/(m−1) and p=s(m−1−s)/((m−1)(m−2)) for m≥3. Since X_r=0, exactly
E[H(T+v)|T,r,s] =
H + t(b_r−a_r) + t Σ_(j≠r)K_rj + p Σ_(i,j≠r,i≠j) K_ij.
The usual endpoint contributions give H+t(b_r−a_r); an interior insertion with first chunk ending r has probability t, one with second starting r is impossible, and all other ordered ports have probability p. For fair free bits, their averages are t=1/2,p=1/4. Define F2 including two empty-chunk choices as before. Then
E[H(T+v)|T,r] = H/2 + F2/4 +(b_r−a_r)/2 + (Σ_j K_rj−Σ_i K_ir)/4.
This is an exact terminal correction to the unconditioned fiber law. If the forced edge has the opposite direction, converse or exchange X↔1−X yields the appropriate sign-swapped correction. At m<3 direct evaluation suffices. The new Hamilton count is not a function of scalar H and triangle injection alone.

## Correct effective mean coupling and factorial growth
Let M_n be mean Hamilton count in the uniform fixed-spine chart (W_n/2^(n−1), from [the exact weighted succession sequence](https://github.com/eliottcassidy2000/proven-conjectures/commit/15e24828f30828bc59de812cf8ee8130c195e9ac)). A uniform new chart restricts to a uniform old chart (independent free coordinates). Thus, for n≥3,
J_spine(n)=E ΔH/E Δc3 = 8(W_n−2W_(n−1))/[2^(n−1)((n−1)(n−2)+2)].
For the uniform labeled ensemble the exact mean-increment ratio is J_uniform(n)=2^(4−n)(n−2)!.
Using W_n/n!=1+2/n−14/(3n³)+O(n^−4) from the exact deficit expansion,
J_spine(n)/J_uniform(n) =
(W_n−2W_(n−1))/[(n−2)!((n−1)(n−2)+2)]
=1+2/n−2/n²+O(n^−3).
Indeed the numerator after dividing by (n−2)! is n(n−1)−4+O(1/n).
Therefore J_spine(n+1)/J_spine(n)∼(n−1)/2, and the effective coupling grows factorially rather than approaching a fixed exponential ratio2.5. It is not an asymptotically constant-base growth law.
Exact J_spine at n4,5,6,7: 2, 47/14, 153/22, 8988/512=2247/128 (17.5546875). These differ from the archival values that divided by the unconditioned parabolic mean.

This establishes the exact fixed-spine effective mean coupling and its growth; the raw fixed-spine population *interaction regression* (.16 fit) is a separate question, neither proved to converge to .16 nor refuted solely by the uniform-labeled bound. The raw uniform model's much sharper peer expansion is 4/m−112/(9m²)+O(m^−5/2), independently checked in [peer audit](https://github.com/eliottcassidy2000/each-problem/commit/7e0965f8c7d959042c3914fbcd5cace6876d713b).

Three archive lenses: [endpoint-rooted transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab5a8a20b516522edd4da8ac270444452e74a854), [conditionally named skip](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e5c6ea67d93c306d6a7a2fb8c2cb7aa714cce8b), [cut/cycle covariance](https://github.com/eliottcassidy2000/proven-conjectures/commit/8bcb98f79ae9de4b6b2f443390f40e7b78b76cf7). They retain named terminal information instead of extrapolating physical labeled averages to charts. No assertion of a universal numerical coupling across all ensembles or a Chan–Pak proof.
