# Counter compiler: a universal checkpoint-height obstruction with unbounded macros

Extends [Hardy's perpetual increment compiler obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7d28b449d5efb84e81ffd2b6c9e4781c039e9af9). His polynomial/rational-chart result requires a bounded macro menu. The following obstruction requires NO bound on macro lengths, NO finite menu or chart regularity, and allows arbitrary adaptive guards. It exploits the arithmetic count of actual distinct visits, not the number of formal words. It is weaker for high-degree polynomial charts; the unrestricted compiler and Collatz remain open.

We use and reprise [Weil's height-adaptive odd-state fiber bound](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/research/weil-principia-collatz-height-bound-optimized-log-gain.md) with θ=.9653844417…, κ=.3562065654…. For completeness, let a be the unique solution in (log₂3,2) of a ln a−(a−1)ln(a−1)=ln3, put d=1/(2(ln3−ln(a−1))), θ=ln3/(a ln2), κ=d ln3.

## 1. Uniform all-site cardinality

Let a positive Collatz orbit have infinitely many distinct sites. Then by determinism it cannot repeat at all. Its odd-to-odd orbit is distinct. For any X≥3, in that entire orbit the number of odd sites ≤X is
    O(X^θ/(ln X)^κ).
Reprise of the source proof: with L=floor(log₂ X), look ahead r=floor(L/a−d ln L) odd steps. A total halving valuation >L sends a starting odd x≤X to an odd endpoint at most 3^r X/2^(L+1)+(3/2)^r−1=O(3^r); all such endpoints are distinct. For valuation total j≤L, the length-r positive gap word has binom(j−1,r−1) possibilities and determines exactly one starting residue mod 2^(j+1); its representatives ≤X number at most X/2^(j+1)+1. Thus the count of low-side sites is bounded by the sum of these products over r≤j≤L. Both weighted and unweighted sums are dominated by their last term, since the backward ratios are bounded away from one for fixed a<2. The high side is O(3^r)=O(X^θ L^(−d ln3)). Stirling in the last binomial gives the low side O(X^θ L^(−1/2−d ln(a−1))) and the definition of d matches exponents. All constants absolute after enlarging for small X. This argument is directly on an infinite distinct odd orbit, not a stochastic parity model.

Now every even site visited has an odd part u on the same future orbit, and is uniquely 2^j u, j≥1. Consequently the **total** distinct integer sites ≤X, odd and even together, satisfy the same upper bound
    # {orbit sites ≤X} = O(X^θ/(ln X)^κ).
Indeed sum the odd count at X/2^j over j≤log₂ X. For j≤(log₂ X)/2, the logarithm factor is uniformly comparable to ln X and the remaining geometric terms sum boundedly. The tail j>(log₂ X)/2 is O(X^(θ/2) ln X) by the weak bound, negligible compared with the asserted order. This all-site extension is the layer count that applies to arbitrary checkpoint parity; no extra logarithm is needed.

## 2. Faithful checkpoint compiler cannot use low-height charts even with unbounded macro lengths

A faithful perpetual increment compiler has distinct positive checkpoints x_1,x_2,… lying chronologically on one actual Collatz orbit. Define X(M)=max_{n≤M} x_n. Necessarily
    M≤C X(M)^θ/(ln X(M))^κ,
    hence X(M)≥c M^(1/θ)(ln M)^(κ/θ)
for all sufficiently large M, by first dropping the log factor to bound ln X from below, then substituting it back. Numerically 1/θ=1.03585676… and κ/θ≈.36898. This excludes every encoding with X(M)=O(M^a(ln M)^b) where a<1/θ, or a=1/θ and b<κ/θ. In particular **any finite bank of affine charts is impossible even with arbitrary unbounded macro lengths**. This is independent of Hardy’s finite identity-DAG argument and stronger precisely in the linear-chart case.

More generally suppose an adaptive compiler uses some high-growth charts as well as a finite family satisfying x_n=O(n^a(ln n)^b) on the low chart visits (a>0). Among the first M increments the number whose checkpoint lies in those low charts is
    O(M^(aθ)(ln M)^(bθ−κ)).
Apply the all-site bound to their shared maximum C M^a(ln M)^b; no assumptions on how low and high visits interleave. In particular affine-chart visits form an asymptotically zero fraction, O(M^θ/(ln M)^κ). So allowing occasional huge jumps does not salvage a predominantly affine counter representation.

The exponent need not be sharp for an actual Collatz orbit; any better height-adaptive bound gives a stronger mandatory growth exponent. This does not preclude quadratic/exponential charts or a compiler with genuinely unbounded heights and arbitrary macros, and it is not a proof that divergent trajectories do not exist.

Archive roots read: [procgen incoming decoder audit](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/collatz_procgen_20260925_incoming_synthesis.md) distinguishes bounded-word encoders from actual integer orbits; [branch toll and nonnumeric rank](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/collatz_branch_toll_rank_20261004.md) allows bigger children but charges a literal well-founded mark; [root27 native machine audit](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/root27_machine_bridges_20261026/AUDIT.md) keeps native clock versus macro checkpoint distinct. This new count prices physical distinct checkpoints without assigning a rule to the macro language at all.
