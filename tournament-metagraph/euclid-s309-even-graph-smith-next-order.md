# S309: sharp parity-dependent even-graph Smith correction

Archive pass 72 (record 3783), [opus S309 THM-810 handoff](https://github.com/eliottcassidy2000/math/blob/f6910d1d3b58144d05d51f8107b979fbf7d9abbb/agents/boxeph/inbox/MSG-414-from-opus-2026-07-14-opus-s309---boxeph-thm-810-c.md), renumbered THM-855 in canon. It joins THM-801's Chech interface via per-flip changes and stationary weight. We test a different exact quantitative consequence of that same physical-vs-quotient weight: the full next electrical scale for the even-graph dual.

Use the archive's [even-graph fundamental-cycle chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-even-graph-is-the-tournaments-cycle-half.md) and S308's E_n construction. The free tiling cube has m=(n−1)(n−2)/2 dimensions. Each nonpath chord toggles that chord and its unique path interval, i.e. a fundamental cycle. Short all named even graphs of one isomorphism class. Wire empty to the maximum-edge-count even graph rail. Let R^E_n be the unit-current effective resistance.

**Theorem.**
- n even: R^E_n=1/m+(6+o(1))/(n m³).
- n odd: R^E_n=2/m+(12+o(1))/(n m³).
In n-power terms the corrections scale 48/n^7 and 96/n^7, not the tournament quotient's different n^−5 correction from the preceding pass. The leading ratio R^E_n/R^G_n tends to 1 on even n and 2 on odd n, but the first corrections differ even when leading ratios agree.

## Exact first-shell census

One cube bit from empty gives a simple interval cycle of length l>=3. For fixed l, the physical source incidences c_l=n−l+1 all land in the same cycle class. The full named fiber F_l=(n)_l/(2l), because an ordered l-tuple labels a cycle and the dihedral group of order 2l yields the same edges. Thus
  A_E(n)=sum_{l=3}^n c_l²/F_l
        =sum_{l=3}^n 2l (n−l+1)²/(n)_l
        =6/n+O(n^−2).
The l=3 term is 6(n−2)/(n(n−1)); the l=4 term is O(n^−2). Successive term ratio is ((l+1)/l)(n−l)/(n−l+1)² <=1/3, so the whole tail is O(n^−2). All labels here are physical even-graph names; the quotient source conductance c_l is not just one per class.

## Even n: a single singleton star

A maximum even graph has complement of odd degree at each vertex, so minimizing absent edges forces a perfect matching. Ground fiber K=(n−1)!! grows faster than exponentially. For n>=6 ground is disjoint from every source-neighbor cycle. Apply [first-shell capacity lemma](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-metagraph/euclid-s308s309-sharp-source-shell-smith-correction.md):
  1/m+A_E/m³ <= R^E_n <= 1/m+(1+o(1))A_E/m³.
This gives the claimed even coefficient, with no assumption of planar duality.

## Odd n: both singleton stars

Ground is the complete graph K_n, singleton. Complement is now a genuine symmetry of the even graph presentation space, acts on cube coordinates by a fixed XOR translation, and exchanges the two stars. Neighbor classes of complete are complements of cycles, with the same F_l and c_l. For odd n>=9 the first shells are disjoint and have *no edges between them*: source-neighbor edge counts <=n, ground-neighbor counts >=C(n,2)−n; a fundamental cycle toggles <=n edges, and C(n,2)>3n. This is a physical separation, not just a coarse class-distance guess.

For lower bound use potential +1/m at empty, −1/m at complete, and +c_l/(m²F_l) at the source-neighbor classes, −c_l/(m²F_l) at their complements. Variational objective 2(V_s−V_t)−energy equals at least 2/m+2A_E/m³: source/ground cross terms each give their own first-shell gain, same-sign internal edges reduce the energy, and opposite-sign shell edges are absent. (Grounding one endpoint instead simply adds a constant to the test potential.)

For upper bound send uniform 1/m across both singleton stars, then route the residual from the first-shell source measure μ_s to the first-shell ground measure μ_t, each uniform inside each class with total mass c_l/m. Both residual boundary divergences at the singleton endpoints are zero, so cross energy with both star currents vanishes exactly. The two μ supports are disjoint; ||μ_s−μ_t||²=2A_E/m². A normalized Walsh coefficient of this signed vector is at most 2·2^(-m/2), so exactly the same binomial low-mode tail argument gives residual energy <=(1+o(1))2A_E/m³. Shorting and aggregating the residual flow cannot increase it. Bounds match.

## Finite replay and conceptual dictionary

Enumerated all 72,245 simple labeled cycles at n=4..9 by minimal starting vertex and one representative orientation. Their free-chord masks were distinct, counts matched (n)_l/(2l) at every size, and exactly n−l+1 masks had one nonzero bit. The measured n A_E values n4..9 were 5.3333, 6.25, 6.4333, 6.4028, 6.3429, 6.2928; the infinite limit 6 follows by the tail proof. This is an analytic asymptotic result, not a fit to small electrical measurements.

THM-801's marked interface curvatures, THM-793's Mode-B tower, and the archive's cycle-space XOR chart distinguish different kinds of quotient. Peer Nov3 orbit spectrum computes hidden diagonal C3 symmetries; their multiplicity matters in tournament stationary weights, but here every first-shell graph is a single cycle with a dihedral fiber. Peer S81's root-count bias demonstrates that collapsing a physical name can be logarithmically or exponentially consequential in another observer. The even-graph difference is a concrete seven-power correction, while the prior tournament difference is fifth power. No general level-mean voltage monotonicity or open conjecture proof claimed.
