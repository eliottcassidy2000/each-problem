# S6572 — A constant-candidate quadratic inverse on each reflected carry progression

Source: [prescribed carry inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_ternary_prescribed_carry_inverse_20261202/README.md). **Proved** for its adjacent reflected carry family. The source enumerates O((log H)^3) width/valuation/parity charts and binary-searches each monotone progression, for O((log H)^4) true height probes. A quadratic envelope reduces this to at most two exact height probes per chart, plus exact integer arithmetic.

For a fixed nonempty arithmetic progression from the source congruences write X=X₀+a i, Y=Y₀+b i with integer a,b≥1, i in the allowed integer interval. For the even-prefix case both increase by the same positive increment. The reflected height is
    H_i=Q_i+E_i,
    Q_i=1136BX+368XY+923B+276(X+Y)+196,
    E_i=−71 rev_j(Y)+23(F(X)+F(Y)+1−[Y≥B/2]).
Thus −71(B−1)≤E_i≤23(S_i+1), with S_i=X+Y. Q_i is a strict increasing quadratic, and
    Q_(i+1)−Q_i ≥1136B+368(S_i+1)+552.
Also Q_i−Q_(i−1)≥1136B+368(S_i−1)+552, because aY_prev+bX_prev+ab≥S_prev+a+b−1 for integers a,b≥1. The former difference exceeds E_i's upper bound, and the latter exceeds its negative magnitude. Hence at every interior i,
    Q_(i−1)<H_i<Q_(i+1).
If an exact target lies between Q_j and Q_(j+1), its index can only be j or j+1: all earlier or later true heights are strictly outside the interval. At the endpoints only the endpoint candidate is possible when H lies beyond the Q range. An equality H=Q_j can only arise at i=j. Use integer square-root arithmetic (and at most a constant number of comparisons around the real root) to locate j without evaluating any F or reversal; then test the true height and R on the two candidates. This also handles a singleton progression.

Thus the exact inverse has O((log H)^3) actual count evaluations, rather than an extra logarithmic search within each chart. The large input-bit arithmetic and the number of charts remain; this is not a proof of dense residual availability. It shows a concrete way the quadratic Pythagorean envelope prunes an actual integer carry family without discarding exact guards.
