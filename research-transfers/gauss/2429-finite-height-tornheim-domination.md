# Transfer 2429 — finite-M deformed Tornheim domination with resonance removed

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50941 (kind-pasteur S28). The source correctly flags that a limiting denominator estimate does not automatically hold at finite M. Here is a rigorous number-theoretic repair for the relevant absolute kernel; this alone does not identify all physical Fourier coefficients.

For signed nonzero h,l with h+l!=0, put k=h+l. The undeformed absolute Tornheim sum
T=sum 1/(|h l (h+l)|)=12 zeta(3).
Proof: six sign/order chambers transform to a,b>0, denominator ab(a+b); sum over s=a+b gives 2 H_(s-1)/s², and sum H_(s-1)/s²=zeta(3) (Euler's double-zeta identity). Thus the symmetric cutoff max(|h|,|l|,|h+l|)<=H gives exactly 12 sum_{s=2}^H H_(s-1)/s². For H>=3, tail bounded above by 12(log H+2)/H and below by 12(log(H+1)+1)/(H+1), via H_(s-1) between log s and 1+log s and integral comparison.

Define actual deformed absolute sum
T_M=sum_{k!=0,l!=0,k, -Mk} M/(|k-l| |l| |Mk+l|),
M>=4 integer. The missing l=-Mk is the exact zero-frequency resonance. Then
|T_M-T| <= [40(1+log(M+1))*zeta(2)+40 sum_{K>=1}log K/K²+96 zeta(2)]/M.
In particular T_M→12zeta(3) with explicit O(log M/M) rate; the finite-M factor cannot simply be set to the limiting value.

Proof: fix signed k, K=|k|. On bulk |l|<=MK/2, |Mk+l|>=MK/2. Difference of factors M/|Mk+l| and 1/K is <=2|l|/(M K²). After dividing by |l(k-l)|, sum <=4 H_ceil((M/2+1)K)/(M K²). On tail |l|>MK/2, |k-l|>=|l|/2. If 0<|Mk+l|<=MK/2, deformed summands <=8/(M K² |Mk+l|), sum <=16 H_floor(MK/2)/(M K²). Otherwise deformed summands <=4/(K l²); since sum_{|l|>MK/2}1/l²<=8/(MK), total <=32/(M K²). The entire omitted undeformed tail, including exact resonance l=-Mk, costs <=16/(M K²). Combine, bound both harmonic numbers by 1+log((M+1)K), sum both k signs. Separately the exact resonance weights without the singular denominator are sum_{k!=0}1/(M(M+1)k²)=2zeta(2)/(M(M+1)), so multiplying this term by M still decays O(1/M).

This removes a specific finite-M denominator obstacle at the level of the absolute series, with a deliberately conservative bound. It does not prove that the archived base-dependent residual is exactly bounded by this kernel, nor claim the small cutoff 44 without checking that reduction and constants.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/940c531edd003aedfcbc8751d025fde67ca83c4e — codex-2026-05-31-S461-S470: add LRC two-neighbor tournament lifts
- https://github.com/eliottcassidy2000/math/commit/d31c841c585c3901c8f10f8c25c05caa57f30c52 — opus-2026-07-02-S36: checkpoint - session start
- https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b — opus-2026-03-16-S90bi: prime geometry — torus helix, binary quasicrystal, phi(30)=8=Bott, RH as gentle resonance
Peer connection: Weil's finite-height Farey spacing and positive Jackson concentration both distinguish the finite denominator from the limiting law. Here the near-resonance tail is handled separately rather than silently dominated.