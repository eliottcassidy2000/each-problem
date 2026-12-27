# Transfer 161 — the determinant bound is closed; an all-packing margin

Frozen index 4806, klein July21 S400, math commit e4e3272aa58673a02c69db64fec87cbf71157cd4, THM-1950. The old strongly connected base H≥max(1,s)·disc was later solved by the repository's independently audited vertex-cycle induction, including weighted extension and equality classification:
https://github.com/eliottcassidy2000/math/blob/88d56d5a804aa3b767b7de40adc3992de29db6c2/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/GLOBAL_PROOF.md
Thus it must not be presented as still open or reproved here as a new global theorem. We use that proof's exact recurrences to sharpen the unweighted proper-cycle margin.

Put u=det(I+A), v=(-1)^n det A, δ=H−u. For nonempty tournament T, the established positivity u>|v| follows by rank-one determinant lemma applied to I+S±J. More precisely D=disc=u+v and sD=u−v; hence max(1,s)disc=u+|v|. Empty remainder conventions are H=u=v=1, so u−εv≥0 for ε=±1 there.

Write C_all for all directed simple cycles of length≥3, C_proper for nonspanning such cycles, and N_r for the number of unordered packs of r vertex-disjoint directed odd simple cycles of length≥3. Let
B(T)=Σ_{r≥2} 2^(r−1) N_r(T).
**Strengthening:** for every nonempty unweighted tournament,
H−u ≥ C_all+B;
H−u−|v| ≥ C_proper+B.
The previously established proper-cycle margin is the special omission of B. No assertion that the new bound is always sharp.

Proof: add vertex x to old T. For each cycle containing x let R be its complement relative to the enlarged board. The exact recurrences from the later global proof, grouping by new cycles, say for δ:
δ(T+x)=δ(T)+Σ_(odd new cycle)[2δ(R)+u(R)] + Σ_(even new cycle)u(R).
All u(R)≥1, by positivity and integrality (u(empty)=1). Thus every new cycle pays one. For each odd cycle containing x, the remaining odd pack may be any pack in R; one-cycle remainders are counted by C_all(R)≥N_1(R) and larger packs by B(R). Therefore using induction, the additional 2δ(R) pays 2^(r−1) for every new r-cycle odd pack containing x, including r=2. The old terms pay every cycle and pack avoiding x. This proves the first inequality by induction from the empty board.

For either signed stronger margin, exact recurrence is
H(T+x)−u(T+x)+εv(T+x)
=δ(T)+Σ_(odd new cycle)[2δ(R)+u(R)−εv(R)]+Σ_(even new cycle)[u(R)−εv(R)].
If R nonempty, u(R)−εv(R)≥1. If empty, it is nonnegative. Thus this time precisely the *proper* new cycles pay one, but all odd packs of size≥2 still pay the bonus via 2δ(R). Old δ pays proper cycles avoiding x and the packs avoiding x. This applies to both signs, yielding the second inequality.

The extra coefficient 2 for two-odd-cycle packs cannot universally be increased: for the transitive sum of two directed triangles, H=9,u=4,v=1,C_proper=2,N_2=1 and the stronger inequality is equality (margin4). For a single odd cycle or when no two odd cycles are disjoint, B=0 and the older classification applies. The proof relies on ordinary integer u(R) and is not automatically a weighted-tournament strengthening.

This bonus is exactly the kind of named disjointness that the recent cycle-vector counterexamples lack: it is a positive improvement of the determinant read, not a claim that it computes H or solves the value-spectrum problem.
