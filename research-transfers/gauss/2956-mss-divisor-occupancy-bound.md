# S78: divisor-occupancy form of the finite-checking budget

Archive https://github.com/eliottcassidy2000/math/commit/f022f6161930453f8497834b45a75c4176582992; actual MSS v2 Theorem A https://arxiv.org/html/2411.06903v2#S1. Important precision: for n positive speeds, the bound assumes LRC for n runners (one fewer than the target n+1), and primitive velocities. Thus the first failed rung, not every arbitrary counterexample, satisfies their ceiling. A simultaneous finite verification up through n+1 runners follows by induction. No claim that the 13-runner premise is established here.

For nonempty J⊆[n], put g_J=gcd(v_j:j∈J), and c_d=#{i:d|v_i}. Then the gcd budget equals Σ_{J≠∅} g_J = Σ_{d≥1} φ(d)(2^{c_d}−1), exactly by Σ_{d|g}φ(d)=g and exchanging finite sums. Separate singleton contribution: Σ g_J = Σ_i v_i + Σ_d φ(d)(2^{c_d}−1−c_d). In particular mandatory prime power divisibility counts c_{p^j}≥b_{pj} yield the necessary first-failure bound

Σ_i v_i ≤ B − (2^n−1−n) − Σ_{p,j≥1} φ(p^j)(2^{b_{pj}}−1−b_{pj}), B=binom(n+1,2)^{n−1}.

The omitted composite d terms are nonnegative. Moreover ∏_i v_i≥∏_{p,j}p^{b_{pj}}. Thus AM-GM gives the simultaneous contradiction criterion n (∏p^{b_{pj}})^{1/n} + (2^n−1−n) + Σ φ(p^j)(2^{b_{pj}}−1−b_{pj}) > B. This is an exact arithmetic preprocessing rule for a prime-filter certificate; it increases the additive tariff if the same prime divides several runners. No inferred multiplicities from unverified prime filters. If the convention includes an empty gcd term, dropping it only weakens the necessary bound. At n=13 B=91^12. No unrestricted LRC proof.

## Source update
The current primary preprint https://arxiv.org/abs/2604.23906 (v3, 2026-11-28) reports a computer-assisted proof for k=10,11,12 positive/nonzero-speed formulation, i.e. through thirteen runners. This supplies the preceding-rung result as a published preprint claim; no independent audit of its computation is claimed here. The archive's July frontier warning is superseded by that source.
