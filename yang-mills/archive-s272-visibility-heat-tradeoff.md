# S272 follow-on: finite-probe visibility and a sharp heat cutoff

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/SYNTHESIS.md).

Let H≥0 be self-adjoint, with vacuum projection removed from all heat reads. Write P_u=1_(0,u](H), B(u)=Σ_j ||P_u x_j||², and F(t)=Σ_j ⟨x_j,e^(−tH)1_(0,∞)(H)x_j⟩. Suppose the observation promise at scale u is: if P_u≠0 then B(u)≥η(u)>0. Then for *every* positive t,
```
F(t) < η(u) e^(−tu)   implies   P_u=0.
```
This is an optimized scalar exclusion: integrate e^(−tE)≥e^(−tu) on (0,u]. The strict threshold cannot be increased without further assumptions: place one excited state at energy u with total probe mass η(u), so equality holds and P_u is nonzero.

For uniform visibility η(u)=η and F(t)≤M t^(−α) on t≥1, minimizing M exp(tu)/t^α gives t=max(1,α/u). In particular every 0<u≤α with u<(α/e)(η/M)^(1/α) is certified empty. More generally visibility η(u)≥c u^β with β<α gives a positive gap by the same optimization; equality of exponents can genuinely fail. For the latter claim, consider a family of two-dimensional phases with one excited energy ε→0, and a probe with excited mass ε^α. For any u in (0,1] with nonzero spectral projection the mass ε^α need not dominate u^α universally, but a single tower realizes the stronger scale-uniform counterexample: use eigenvalues 2^(−k), k≥1, and one probe whose squared coefficients are (1−2^(−α)) 2^(−kα). Then B(u) is bounded above and below by positive constants times u^α for every u≤1, F(t)=O(t^(−α)) by a dyadic sum, and no gap exists. To see the heat bound, split the sum at k=floor(log₂t); below that scale the terms after multiplication by t^α are bounded by constants times 2^(jα)e^(−2^j), and above it they form a geometric tail.

Finally a stronger *directionwise* promise, P_u (Σ_j |x_j⟩⟨x_j|) P_u ≥ η P_u, forces rank(P_u)≤the number of probes and B(u)≥η rank(P_u), by rank and trace. The scalar visibility promise used above does not force this rank bound; a single probe can witness the existence of an arbitrarily large eigenspace without spanning it. This separates the budget for seeing whether a window is occupied from the budget for reconstructing its eigenspace, as in the S271 separation between an antisymmetric port read and the full resolvent. No physically admissible visibility inequality or Yang–Mills gap is proved here.
