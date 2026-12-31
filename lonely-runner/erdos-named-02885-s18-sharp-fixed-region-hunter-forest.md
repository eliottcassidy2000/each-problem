# S18 transfer: optimal fixed-region discrepancy and a gcd-weighted Hunter forest

Sources: [mac-mini S18](https://github.com/eliottcassidy2000/math/commit/d77d5a4e384161f1f55adcf8c02d110b724ce90a), actual [LRCSimulPeel.lean](https://github.com/eliottcassidy2000/math/blob/d77d5a4e384161f1f55adcf8c02d110b724ce90a/04-computation/lean/TournamentH7/TournamentH7/LRCSimulPeel.lean) proves the fixed-region union peel with fee 4h per component per reciprocal speed; the ordinary linear floor vanishes at seven. Later archive [S23](https://github.com/eliottcassidy2000/math/commit/df8823ef817a32ea12d849231f5f43051295a86c) already invokes Hunter's spanning-tree inequality; this is NOT a claim to have invented the Hunter correction. The new refinement is an exact per-edge periodic discrepancy tariff that can be plugged into it, without fragmenting the original region. No independent Lean replay.

## Sharp uniform primitive fee

Let E be measurable period P with relative duty α, and define the continuous periodic primitive H(t)=integral_0^t (1_E(s)-α)ds. For any interval I, abs(|I∩E|-α|I|)≤osc H. Indeed the discrepancy is H(right)-H(left). This constant is optimal for all intervals, since any two extrema are realizable as endpoints after period translation. Over one period the positive variation of H is α(1-α)P, so osc H≤α(1-α)P; equality holds for a single contiguous tooth per period. For a union G of c pairwise interior-disjoint intervals, mass μ, multiply the fee by c. Thus for danger D_i of threshold h (p=2h), speed w_i, the sharp one-piece bound is pμ+c p(1-p)/w_i, not pμ+c*2p/w_i. At h=1/14 the fee 6/49 replaces the source's 2/7 (factor 7/3 improvement). Actual named intervals admit the exact endpoint evaluations, if desired.

## Pair credit and optimal maximum-weight forest

For far speeds w_i,w_l let g=gcd(w_i,w_l), reduced pair a=w_i/g,b=w_l/g. The danger intersection E_il has period 1/g. Write its relative duty α_il (explicit rational at rational threshold). Then
 |G∩D_i∩D_l| ≥ max(0, α_il μ - c α_il(1-α_il)/g).
 Better still, replace α_il(1-α_il)/g with the exact osc H_il computed at the finitely many pair endpoints in a single reduced period. The endpoints and rational slopes determine the primitive extrema; thus the exact fee is independent of the common large dilation. This is valid for arbitrary shifts too if their pair duty is computed in the actual shift chart.

For any forest F on the far labels, each nonempty active subset S has at most |S|-1 induced forest edges, so pointwise
 1_{union D_i} ≤ Σ_i 1_{D_i} - Σ_{il∈F}1_{D_i∩D_l}.
 Integrating on the FIXED G yields
 mass surviving ≥ (1-jp)μ - c p(1-p)Σ_i 1/w_i + Σ_{il∈F} cost_il,
 cost_il=max(0, α_il μ - c α_il(1-α_il)/g_il).
 This has a deterministic polynomial-time optimizer in the number of labels once the pair duties are given: use a maximum-weight spanning forest, e.g. Kruskal with zero-weight edges omitted. All terms use the same fixed interval region and do not incur any extra pieces from earlier peels. A positive sum certifies a positive physical safe interval (for these finite combs). Beyond the crude pair tariff one may use exact endpoint primitive ranges, or literal G pair intersections, in the same forest.

## Uniform unshifted pair minimum and seven-runner diagnostic

At h=1/14, the Fourier/Bernoulli pair formula for coprime speeds a,b gives
 α=1/49+[B2({(a-b)/14})-B2({(a+b)/14})]/(ab).
 Since the Bernoulli polynomial's range has width 1/4, ab≥27 gives α≥1/49-1/108>1/91. For ab≤26 the 37 unordered coprime positive pairs including (1,1) give the sharp minimum α=1/91, ONLY (1,13). Exact checking: on denominator 196ab the numerator is 4ab+(r_-²-14r_-)-(r_+²-14r_+), residues 0≤r_±<14. The value agrees with the previously known/archive pair lower bound, and is included here to price the credit explicitly rather than as a new first discovery.

For j=7, μ>0, if far speeds share one sufficiently large pair gcd and the individual fees are sufficiently small, a SINGLE corrected pair supplies a positive residual, even though the original linear floor is zero. In general the upper error on a pair is ≤c/(4g) and its mass reward ≥μ/91. Thus if c*(6/49)*Σ_i 1/w_i+c/(4g)<μ/91 then this one edge suffices. This is a usable explicit sufficient condition but not all seven-speed configurations.

Concrete rational forest example: G=[1/14,13/14] and far speeds 14,28,...,126, j=9. Use the eight edges (56,112),(42,84),(28,56),(14,28),(42,126),(28,84),(14,70),(14,98). They form a spanning tree. With the coarse explicit α(1-α)/g fee (without exact endpoint improvement) the bound already equals 30092383/363031200>0. Union-only floor (1-9/7)μ is negative. Neither example establishes universal positivity for arbitrary far banks.

Three archive links:
- [Hunter conditional Lean route](https://github.com/eliottcassidy2000/math/commit/df8823ef817a32ea12d849231f5f43051295a86c): exact previous proof obligation, here equipped with primitive interval fees.
- [Leading signed-interval discrepancy by endpoint energy](https://github.com/eliottcassidy2000/math/commit/719989a2cfe67dc98542f771a1811546816ddb8f): the endpoint primitive range is the actual optimized quantity.
- [Pair-correlation interval discrepancy with small rational exceptions](https://github.com/eliottcassidy2000/math/commit/b7d165350276dde284231566178de36e151a4ae3): preserve the actual reduced pair order and conductor.

This complements the peer Parmenides/Klein simultaneous interval peeling results, which optimize longest surviving subinterval in short windows, whereas this optimizes a total surviving mass certificate on the original potentially disconnected region. No unconditional LRC(14) claim.
