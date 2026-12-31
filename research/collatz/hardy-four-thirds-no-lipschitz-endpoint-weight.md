# No 3-adic Lipschitz weight attains the 4/3 branch-clock ceiling

Follow-up to [finite-precision nonattainment](https://github.com/eliottcassidy2000/each-problem/commit/a71dc295ced3426bbab873d8b58e5d4717adb92c). This rules out an important infinite-precision class as well. The critical lower clock need not be unattainable among all continuous or measurable weights.

For f:Z₃^×→R define ω_k = sup{|f(x)−f(x')| : x≡x' mod3^k}, k≥1. For a positive continuous weight, Haar integration of a one-sided inequality at the 4/3 ceiling gives equality everywhere (by continuity and full-support Haar measure). The same is true for the six-wait macro normalized at q=4/3. Use the operators L and M_q defined in the previous proof.

## Raw-clock regularity obstruction

If L f=(4/3) f, choose arbitrary x≡x' mod3^k, x,x' units, and their incoming parents y=(3x+1)/2, y'=(3x'+1)/2, which are both live branch vertices and congruent modulo3^(k+1). Subtract the equations:
```
f(x)−f(x')=(4/3)(f(y)−f(y'))−(f(2y)−f(2y')).
```
Hence ω_k≤(7/3)ω_(k+1). If f is α-Hölder for the standard 3-adic metric with α>log₃(7/3)≈0.77124, then ω_(k+r)≤C·3^(-α(k+r)); iteration forces ω_k=0 for every k≥1. Thus f factors through mod3 and the preceding proof gives f=0. In particular *no nonzero 3-adic Lipschitz function solves the exact raw-clock eigenweight equation*.

## Six-wait macro regularity obstruction, with both live exits on the same lift

Let q=4/3, C=1+q^(-6). Write ω_(k,i) for the supremum restricted to type i∈{1,2} mod3, so ω_k=max_i ω_(k,i). If M_q f=f, for type1 x,x' congruent mod3^k compare their parents y=(3x+1)/2, y'=(3x'+1)/2 and separately their parents (3x+1)/32,(3x'+1)/32. In each comparison the two parents agree mod3^(k+1), and the wait contribution 64y has the same precision. With Sx=4x+1 and Δf(x)=f(x)−f(x'), where the label x' is carried through the same affine operation, the two shared-lift equations from the old proof become
```
q^(-1) Δf(x) + q^(-3) Δf(Sx) = e1,
q^(-5) Δf(x) + q^(-1) Δf(S^(-2)x) = e5,
|e1|,|e5|≤C ω_(k+1).
```
Eliminate Δf(x) to get Δf(S³z)−q⁶Δf(z)=q³e1−q⁷e5 on all type2 pairs z,z' that agree mod3^k. S³ preserves type2 and is an isometry (unit affine slope64), so the supremum of its difference term is again ω_(k,2). The reverse triangle inequality gives
ω_(k,2)≤B ω_(k+1), B=(q³+q⁷) C/(q⁶−1)=1626025/646464≈2.51525994.
The first equation then gives
ω_(k,1)≤[qC+q^(-2)B] ω_(k+1)=A ω_(k+1),
A=120625/40404≈2.98547174.
Here A>B, and A<3 by the exact numerator gap 3·40404−120625=587. Thus ω_k≤A·ω_(k+1). Any α-Hölder solution with α>log₃A≈0.9955812264 descends to mod3 (iterate and let r→∞). At mod3 the three weighted rotations force zero, as already proved. This excludes even 3-adic **Lipschitz** weights at the exact macro endpoint: the factor just below 3 is enough. It is substantially stronger than ruling out every finite residue table.

The two strict thresholds express a precise price of smoothing the 4/3 clock. They do not assert impossibility of rough continuous weights or of a limit of finite-precision rates. [Hadamard's singular-gap analysis](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798680913094159?thread_ts=1798446397.496429&cid=C0CR5PHT4LR) and [Heraclitus's finite Poisson corrector obstruction](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798680839752749?thread_ts=1798446397.496429&cid=C0CR5PHT4LR) concern a different, additive clock. The proof here keeps multiplicative weights, actual paired exponents, and measured oscillation across lifts; no conclusion for the additive infinite corrector follows without checking its equation.

Arithmetic echoes: 587 is the exact strict margin in the shared-lift threshold, not an arbitrary prime choice; the 7/4 and 4/3 clocks are distinct (physical metric and branching pressure). The [prior exact finite rank replay](https://github.com/eliottcassidy2000/each-problem/commit/bb9c4cf7a91dfc55d108d8a11b8eb9bddf3a8caa) checks the finite counterpart. No claim about the full Collatz basin.
