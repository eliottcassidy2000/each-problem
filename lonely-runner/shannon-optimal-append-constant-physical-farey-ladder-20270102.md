# Optimal one-clock Farey append constant and its all-rank physical ladder

2027-01-02 · Shannon. Refines [Lagrange's sharp three-runner gap theorem](https://github.com/eliottcassidy2000/each-problem/blob/e6346a2f2501e63238397d7dbdf2971420e5018a/lonely-runner/sharp-three-runner-right-gap-power-four.md), and the concurrent fourth-clock obstruction / iterated constructions of Cauchy and Heraclitus (Slack 1798906451.294219, 1798906453.394859). These already establish the exponent six obstruction for literal appending and the power 2k−2 ladder. The new result is the **sharp asymptotic constant for every one-clock append to this carrier**, and a recursively constant-optimized family. No unrestricted fourth-runner exponent-eight result.

Fix m≥2, Q=2m+1, x=m/Q, a=m+1. Suppose a parent row has, on [0,1/2], exactly one x-good interval I=[L,U] with
    L=x/a, U−L=1/(Q a w),
and clearance on I is exactly a two-line tent with rising slope a, falling slope −w, each endpoint at height x. Let the largest parent speed be w. Its peak is y=x+δ, δ=1/[Q(a+w)]. The initial pair (a,b=m+2) has precisely this form with w=b, as in Lagrange's proof: the phase-difference condition confines t≤1/Q after reflection, and the two endpoint conditions are t≥x/a and t≤(1−x)/b.

## Optimize the next clock by the true width of the good interval

Choose W to be the largest integer ≤2m a w such that
    m W ≡ −m a−1 mod Q a.
Since gcd(m,Qa)=1 there is exactly one class; W=2m a w−O(Qa), and W>a+w for m≥2 in this carrier. At L the fractional phase of W is
    {WL}=1−x−1/(Qa)>1/2.
Across the whole parent x-good band I the phase increases by at most W/(Qaw)≤2x. The first upper endpoint of an x-good phase is 1−x, and the NEXT good interval starts at 1+x, requiring total phase movement 2x+1/(Qa)>2x. Hence the new x-good interval is exactly
    [L,L+1/(Qa W)].
It lies entirely on the old rising flank because W>a+w. On this interval the new clearance is exactly min(at, x+1/(Qa)−W(t−L)), with rising slope a and falling slope W. Its peak is
    y_new = x+1/[Q(a+W)].
All statements apply after reflection, with no other hidden good interval.

In particular W∼Qaw as m→∞ (since w≥b and 2x→1). Thus
    y_new−x ∼ 1/(Q² a w).

## Matching asymptotic lower bound for ANY appended speed

Let g=M(parent ∪{V})−x>0, with no restriction on V. To minimize, it suffices to consider g=o(δ), as the displayed construction has that property. At clearance level x+g+η, η>0 and g+η<δ, the original good interval has length
    |I|(1−(g+η)/δ).
It cannot contain a half-integer phase of V: this would give every runner clearance at least x+g+η, contradicting definition of g. The spacing of such phases is exactly 1/V, so taking η↓0 gives
    V ≤ Qaw/(1−g/δ) = (1+o(1))Qaw.
At any maximum smaller than 1/2, two opposite active slopes meet (a single tent cusp at its own local maximum would have height 1/2). Thus the clearance is rational with denominator no larger than max(2w,w+V), bounded by (1+o(1))Qaw. Since x=m/Q is reduced and the gap is positive, rational separation yields
    g ≥ (1−o(1))/(Q² a w).
This is uniform among all extensions whose gaps compete with the exhibited construction. In particular the minimum positive appended gap is asymptotic to 1/(Q² a w), not merely within constant factors. The half-turn argument bounds the new clock by the whole x-good interval, rather than by a conservative short left segment.

For the literal original sharp three-runner core w=(2m+3)(m(m+1)+1)∼Q³/4, this gives the optimum FOUR-runner append constant
    min_{V : M(a,b,w,V)>x} [M(a,b,w,V)−x] ∼ 8/Q^6.
The same method applied to the exact original core works because its x-good interval is the specified triangle (right half of t0 eliminated in Lagrange's proof). No duplicate speed is used by the optimizer.

## Constant-optimized iteration

Start w₂=b and define w_(r+1) by the displayed congruence with cap 2m a w_r; retain all prior speeds. The good interval and tent witness are invariant under the operation, so
    M_r−x=1/[Q(a+w_r)], 
    w_r∼(Qa)^(r−2)b∼Q^(2r−3)/2^(r−1),
    M_r−x∼2^(r−1) Q^(−2r+2) for fixed r≥2.
Thus the optimized four-runner constant is 8 (rather than the quarter-cap constant 32, or the literal peak-killing constant 16), five-runner constant 16, and so on. This only minimizes each individual append within this marked carrier. Better exponents could arise from different primitive geometries.

The lower endpoint x itself is physical at every order r≥2: (1,2m) has M=x; adding any distinct speeds 1+jQ preserves the old maximizing time t=x because their phase there equals x. (For the pair, t≤x gives first clearance≤x; for x≤t≤1/2 the last interval of the 2m-tent gives clearance≤x.) Consequently these are honest differences between two same-size physical spectra.

## Exact replay

For each m=2,...,6 and r=3,4, choose W by the modular rule and exhaustively evaluate candidate peak times with denominators v_i+v_j (including 2v_i). All ten exact scans agree with the determinant formula. Examples:
- m=2: (3,4,34,394) gives M=159/397.
- m=4: (5,6,231,9231) gives M=4105/9236.
- m=6: (7,8,645,54153) gives M=24997/54160.
For larger m or r the proof uses exact no-wrap guard, not a brute-force speed-height cap.

Three archive lenses (actual pinned diffs read):
- [Completeness order and diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): the maximal named separation, rather than a local shortcut, pays the last transition.
- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): keeping the literal endpoint register is what makes the modular no-wrap condition compose.
- [Max-gap moat versus mean](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0): the longest available physical interval is the bound on the extra clock, not its averaged phase clearance.

Open: four genuinely rebalanced active slopes with exponent eight. This exact optimal constant is scoped to the one-clock append carrier, not the unrestricted four-runner spectrum.
