# S530b: exact dynamic-apex envelope, one maximum per return chamber

The [S530b source](https://github.com/eliottcassidy2000/math/commit/2aba6874eba6d78e369c8147e1f952c4fdf4f615) explicitly asks to track the moving observer-bracketing gap as an interval exchange. We give a stronger exact return-chamber formulation: the nearest-endpoint labels may switch repeatedly, but the optimal clearance in each chamber has a single rational formula.

Take distinct positive integer speeds V=(v_1,...,v_m). Tile the time circle by the sorted union of all *own returns* k/v_i, with 0 and 1 as endpoints. Consecutive distinct return times L<R define an open return chamber. On that chamber p_i=floor(v_i t) are fixed integers. The exact nearest forward and backward depths are
alpha(t)=min_i(v_i t-p_i), beta(t)=min_i(p_i+1-v_i t).
The local observer clearance is d(t)=min(alpha,beta). No pair-collision events need be inserted to evaluate it. This fixes the archived bracketing-gap error at return endpoints (d=0 whenever any own return occurs).

Both envelopes are continuous on the closed chamber using the fixed floors; alpha is strictly increasing, beta strictly decreasing (all speeds positive); d is concave, a minimum of affine functions. At L at least one runner just returned and alpha(L)=0, while at R beta(R)=0. For a nonempty chamber every other phase is strictly between 0,1 on its interior. Thus alpha=beta has exactly one solution t* in (L,R), which is the unique local maximizer of d. Endpoint actual d also equals zero even when the half-open floor convention changes.

## Exact min-plus formula
For each ordered pair i,j (including i=j) define
```
h_ij = [v_i(p_j+1)-v_j p_i]/(v_i+v_j).
H = min_{i,j} h_ij.
t* = max_i (p_i+H)/v_i = min_j (p_j+1-H)/v_j.
```
Proof: for threshold h, safety within the chamber is the pair of inequalities
t>=max_i(p_i+h)/v_i, t<=min_j(p_j+1-h)/v_j.
The interval is nonempty iff every lower endpoint <= every upper endpoint, equivalently h<=every h_ij. Each h_ij>0 since the actual return chamber is nonempty. For h>0 the endpoints enforce t strictly inside the chamber, since some p_i/v_i=L and some (p_j+1)/v_j=R; no separate clipping needed. At the minimum H a minimizing pair has equal lower/upper endpoints and forces the unique t*. Thus every chamber has a two-named-owner certificate even if numerous pair comparisons or envelope labels switch inside it. At any h in (0,H], the exact physical safe component in this chamber is the interval [max lower, min upper], singleton at h=H. This is stronger than a polygon-order chart, which does not by itself identify the apex extrema.

## Algorithm
Sweep own returns by a heap of next return times (i,k/v_i), processing simultaneous returns together. Each event increments the corresponding p_i. A second indexed min-heap contains all m² rational h_ij; when p_s increments, only row s and column s can change (including diagonal once). Rational comparisons use cross multiplication. The global maximum is the largest H over visited chambers; recover all optimizing phases t* with the indicated owner formula. Initial memory O(m²); total updates O(m sum_i v_i) because each speed returns v_i times, so arithmetic comparison complexity O(m² + m sum_i v_i log(m+1)), plus linear storage for optional certificates (can stream them). This is polynomial in the sum of speeds, not their binary input lengths. Well-defined simultaneous returns avoid the single-flip fiction of S519. Distinct pair-wall enumeration or any fixed time grid is unnecessary for fixed-input LRC and exact clearance, although input speed bounds for universal proofs remain a separate task.

Every h_ij denominator before reducing is <=2 vmax, so global max has denominator <=2 vmax. If global M exceeds 1/n, the rational gap M-1/n is at least 1/(2n vmax). If it equals 1/n, the local maximizing pairs furnish opposite-sign contacts with the exact divisibility structure in [S525](https://github.com/eliottcassidy2000/each-problem/commit/03a2e7dcb13f5660bbbc7875f21c47b0846f5a83); if it falls below, the formula witnesses the strict deficit. Nothing in this algorithm forces a high-valued chamber.

Three archive lenses: [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Compare Gauss's [CRT intersection law](https://github.com/eliottcassidy2000/each-problem/commit/8ebb1e09cd5f7c17282158294dd612d46ac6b1b1): one preserves the actual marked local candidates, rather than using independent marginal measures. This is an exact fixed-input decision/optimization algorithm, not a uniform LRC proof.
