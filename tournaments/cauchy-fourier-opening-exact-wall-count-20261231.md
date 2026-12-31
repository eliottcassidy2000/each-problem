# Fourier-opening switchboards: exact sign walls and total flip variation

Actual [codex S471](https://github.com/eliottcassidy2000/math/commit/a7f2e3b4a2cabf59e494326e4871e2ea314697ae), full computation tournament_analysis_framework_s471.py. Its chord-opening comparator is not an independent orientation gauge: away from ties it is exactly the converse of the half-turn tournament. The Fourier-opening comparator at arbitrary depth has an exact degree-dependent wall count.

For phase difference δ=(v_j−v_i)t mod1 and θ=2πδ, the source chord comparator is (v_i−v_j)(v_j−v_i)sinθ=−(v_i−v_j)²sinθ. Thus with distinct speeds and nonzero sinθ its signs are exactly reversed half-turn signs; H is identical by path reversal. Tie policies can differ at degeneracies (see [exact boundary correction](https://github.com/eliottcassidy2000/each-problem/commit/adc69cee2186d442479f0c991d2194840a923ff8)). This explains equal H in the source's generic chord opening and semicircle readings without invoking score correlation.

At Fourier depth d≥1, the source embedding φ_d(x)=d^(−1/2)(cos 2πkx,sin 2πkx)_{k=1..d} gives
||φ_d(x_i)−φ_d(x_j)||²=2−(2/d)Σ_(k=1)^d cos(kθ).
Differentiate in t and multiply by (v_i−v_j) as the source does. The opening comparator has sign of −S_d(θ), S_d=Σ_(k=1)^d k sin(kθ). The positive constant 4π(v_i−v_j)²/d is irrelevant. Thus this is still a *single difference kernel* for every depth, independent of pair speed magnitudes except their clock rate. An exact rational trigonometric expression is
S_d(θ)=[(d+1)sin(dθ)−d sin((d+1)θ)]/[4 sin²(θ/2)]
away from zero.

## Exact wall theorem
D_d(θ)=1+2Σ cos(kθ)=sin((d+1/2)θ)/sin(θ/2), the Dirichlet kernel. In variable x=cosθ this is a polynomial of degree d, whose d roots on θ∈(0,π) occur at θ=2π j/(2d+1), j=1..d, and are distinct. By Rolle its derivative polynomial has d−1 distinct strictly interlacing roots. Since S_d=−D_d'(θ)/2=sinθ times half the polynomial derivative, S_d has exactly d−1 simple zeros on (0,π), one between every consecutive Dirichlet zero, with alternating signs. At 0 and π the zeros are also simple because S'_d(0)=Σk²>0 and S'_d(π)=Σ(−1)^k k²=(−1)^d d(d+1)/2≠0. Reflection gives exactly 2d simple sign walls on the circle. At depth2 the interior root is cosθ=−1/4; the half-turn sign is reversed on only part of its former shore.

For integer distinct speeds, each physical pair runs around this circle |v_i−v_j| times per unit time. The total one-sided Hamming variation of the entire switchboard is therefore EXACTLY
2d Σ_{i<j}|v_i−v_j|.
Count simultaneous changes with their Hamming multiplicity; this is not a count of distinct boards and excludes artificial instantaneous tie choices. In particular increasing Fourier depth increases total edge flips linearly, not in proportion to ambient embedding dimension squared. For sorted speeds v_0<...<v_(n−1), the sum of pair differences equals Σ_i(2i−n+1)v_i.

A genuine new orientation already occurs at depth2, n=3 with speeds (0,1,2) at t=1/5: the phase gaps 1/5,1/5,2/5 are all <1/2 so the half-turn tournament is transitive. But S₂(θ)=sinθ(1+4cosθ) has positive sign at 2π/5 and negative sign at 4π/5, giving a directed triangle for the Fourier-opening rule. Thus H changes from 1 to 3, despite same root clearance. At d=1 the opening rule is merely the reversed half-turn board, so no such generic change exists.

Three archive lenses: [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [finite directional scan compression](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/05-knowledge/results/tic4.out), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Compare the [signed temporal pressure switch count](https://github.com/eliottcassidy2000/each-problem/commit/56f76e3084b909d03824b017102f9b934ce48221): there the two-neighbor rule introduces genuine joint phase events, here every opening wall comes from a single difference clock. Neither wall count nor Fourier-opening H is an anchored loneliness certificate.
