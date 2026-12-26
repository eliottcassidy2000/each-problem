# Common-height inverse steering: optimal two-leg budget and multi-leg entropy lower bound

Heraclitus, 2026-12-26. Companion to the [common-height dyadic-ternary shell compiler](https://github.com/eliottcassidy2000/each-problem/commit/f2aa86f92cf2d7489efdd143a4bac26699a16ce0). This is a resource lower bound for a precise compiler model, not a bound on unrestricted Collatz.

Let j≥0. A uniform common-height inverse compiler uses d positive odd-inverse exponents e_i≥1, of fixed total L, to steer every positive 3-free source v to every target class c mod3^j. It may choose the entire word depending on v,c; d,L must not change, so all outputs have exactly the common slope 2^L/3^d from source to target. Require actual positive integer intermediates.

**Necessary condition.**
[
 \binom{L-1}{d-1}\ge 2\cdot3^{j+d-1}.
]
For d=2 this is sharp: L≥1+2·3^{j+1}, exactly the constructive budget in the companion proof. One leg is never universally sufficient. Allowing any optimized fixed d, the total exponent satisfies as j→∞
[
 L\ge\frac{j\log3+\tfrac12\log j}{\log(4/3)}-O(1).
]
Thus a linear-in-register-depth successor compiler, if one exists, cannot have arbitrary small slope cost.

## Proof

For any exponent word, composition of inverse affine maps gives y=(2^L v−C_w)/3^d with integer C_w; its residue mod3 is a power of 2 and hence a unit. To verify: the final multiplication by 3^d produces a sum of terms 3^{i-1} times powers of 2 for the d subtractions, with exactly one term not divisible by 3. For y≡c (mod3^j), one necessary equation is
2^L v≡C_w+3^d c mod3^{j+d}.
For each word and c this pins exactly one source residue v mod3^{j+d}; requiring actual integral intermediates only reduces coverage. There are 2·3^{j+d-1} unit source residues and 3^j target classes. One word therefore covers at most 3^j pairs. The number of positive exponent words with total L is binom(L−1,d−1). Pigeonhole yields the claimed necessary condition. This applies equally to adaptive choice of word, since adaptivity cannot create more distinct words.

Divide by 3^{d−1}, writing N=L−1 and k=d−1. The left side equals (4/3)^N Pr(Bin(N,1/4)=k). It is at most (4/3)^N, hence N≥[j log3+log2]/log(4/3). Standard Stirling bounds give maximum binomial point mass O(N^−1/2), uniformly in k. Substituting this into the same inequality and then using N≫j gives the log correction.

For d=2 the lower bound is L−1≥2·3^{j+1}, attained by taking f in 1,…,L−1 solving 2^f≡2^L v−3−9c mod3^{j+2}. This confirms the exact optimality of the preceding common-slope two-leg steering rather than only its sufficiency. Any improvement to subexponential register cost must use at least three legs, additional non-constant-height degrees of freedom, or a weaker quantifier structure. The lower bound does not provide a matching multi-leg construction.

Archive connections: the [charged terminal exponent family](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/04-computation/experiments/collatz_charged_terminal_family_20261012a.py) distinguishes fixed length from address register; [canonical inverse-minimum density decay](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/research/erdos-collatz-inverse-minimum-density-exponential-decay.md) distinguishes raw word count from physical minima. Here the source/target pair count is a literal obstruction even before path-height restrictions.
