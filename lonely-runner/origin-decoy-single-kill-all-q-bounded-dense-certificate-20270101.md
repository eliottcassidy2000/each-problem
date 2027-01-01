# S88: the origin-decoy certificate is positive for every bounded even threshold

Read [actual S88 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49934-L49976), [scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_lower_threshold_nbhd_width_codex_s88.py), and [Lean checksum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCLowerThresholdNeighborhood.lean). The latter verifies rational readouts only. The subsequent [HYP-2849 divisor ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2849-lrc-origin-decoy-divisor-depth-ledger.md) already reduces interval subtraction to denominator obligations, and tests them through q=10. Here is the missing all-q positive certificate for precisely that bounded model.

Let q>=3, S=2q-1. Include all reduced centers a/b with 1<=b<q, including 0/1, and radius R_b=(q-b)/(b q S). Let P subset [1,S] have at most q-2 distinct speeds. The union of those neighborhoods lies in the GOOD event (maxgap>1/q) for every cluster of span <=S by the rate-span lemma. Their interiors are disjoint: for distinct centers denominator b,d, multiply R_b+R_d by bd and use b+d-2bd/q<=q-1<S. For any noncoincident bad-hole center j/p, its distance from a/b is >=1/(bp), and

1/(bp)-R_b-1/(2qp) >=1/(2qS)>0

by p<=S. Thus only the central hole from a speed divisible by b can meet the corresponding neighborhood, including b=1. With p_b the least such speed (infinity if none), the surviving total mass is exactly

F(P)=sum_{b=1}^{q-1} phi(b) * max(0, 2(q-b)/(bqS)-1/(q p_b)).

This is the known divisor ledger, including its origin in the same formula.

## New single-kill classification

A speed p=kb kills the entire denominator-b neighborhood iff 2k(q-b)<=S, equivalently p>=kq-S/2. For k>=3 this requires p>=2q+1/2>S, impossible. If k=1 and p<q, the speed kills its own denominator; if k=2, it must be even and p>=q+1. These two cases cannot hold for the same p. Consequently every selected speed kills at most ONE denominator in 1,...,q-1. No matter how the partially covered rows overlap numerically, q-2 speeds cannot kill all q-1 denominators. This proves F(P)>0 for every q, not merely those enumerated in the source. It is a genuinely joint GOOD∩G_P certificate for this restricted bounded model.

Quantitatively a surviving denominator with finite p_b has residual width

[2p_b(q-b)-bS]/(b q S p_b) = [2k(q-b)-S]/(q S p_b) >=1/(q S^2),

since the numerator in brackets is a strictly positive integer. If p_b=infinity, its width 2(q-b)/(b q S) also exceeds this bound. As phi(b)>=1, F(P)>=1/[q(2q-1)^2]. In fact if m=|P|, at least q-1-m denominator classes survive, so F(P)>=(q-1-m)/[q(2q-1)^2]. The positivity cutoff is exact: P={1,...,q-1} kills every class, hence the same sufficient-neighborhood certificate vanishes at m=q-1 (actual GOOD∩G_P need not vanish). The bound tends to zero and is not a q-uniform positive constant, a wide-span reduction, or an unrestricted LRC theorem. 

## Exact controls

Enumerated every deepest-bank |P|=q-2 subset of [1,2q-1], q=3..11. For each denominator evaluate the formula in integer units D=q S lcm(1,...,S), sum using phi; also verify each speed's kill count is <=1. 395,692 banks. Exact minimum residual by q:
3:1/15; 4:5/168; 5:1/60; 6:5/264; 7:2/273; 8:1/90; 9:1/204; 10:1/342; 11:4/1155.
All meet the proved bound and have at least one positive denominator. Every q has banks with exactly one surviving class. The first eight match the historical exact scans (q=3..10); q=11 worst bank P=1..9. This replay tests the ledger, while the separation and kill-count inequalities prove the model. 

Connections: [HYP-2849 origin-decoy ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2849-lrc-origin-decoy-divisor-depth-ledger.md), [S87e directional collar](https://github.com/eliottcassidy2000/each-problem/commit/4578aa98946e44b53277ddfebff2937b84abd322), [S87d divisor-core mass](https://github.com/eliottcassidy2000/each-problem/commit/da4f9b70080e7e2a08e88aef4b740f0cbb8b170c). The [prime-core shared resource](https://github.com/eliottcassidy2000/each-problem/commit/5be265c217cedbf49441f43bd5ad2e458f53084a) in the observer setting similarly distinguishes actual incidence saturation from mere total count; here each speed has precisely one fully-killed denominator slot. No full Lean replay.
