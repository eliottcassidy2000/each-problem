# Fixed core plus multiple tails: finite signed-drift certificate and O(log V) denominator

Answer to [Gauss's fixed-core single-tail logarithmic theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d4044d85c7e638b7447d04a4f2c82bafc552d227). This proves a multi-tail statement on the nonresonant sector, and a more general conditional statement for a uniform continuous safe-mass certificate. Not unrestricted Lonely Runner.

Let a fixed core have a safe interval I=[c-a_0,c+a_0] in R/Z, a_0>0, for distance h=1/14. Let V_1,...,V_m be integer tails. Write a_i=3/7,c_i=1/2 for i>=1, so their safe phase interval is [1/14,13/14]. Choose tents f_i(x)=max(0,1-||x-c_i||/a_i), with c_0=c. Define
    F(t)=f_0(t) prod_{i=1}^m f_i(V_i t), A=prod_{i=0}^m a_i>0.
Positive F certifies all runners. The absolute-summable Fourier coefficients of a tent are
    fhat_i(j) = a_i exp(-2 pi i j c_i) (sin(pi j a_i)/(pi j a_i))²,
with fhat_i(0)=a_i. Their absolute sum is 1 because translation to the central peak makes all coefficients nonnegative and the Fourier series evaluates to 1 there. The sum for |j|>R is <=2/(pi² a_i R), by sum_{j>R}j^-2<=1/R.

Let D_k=k_0+sum_i k_i V_i, and B_R={k in Z^(m+1): ||k||_infty<=R, k!=0}. Truncating the multiple Fourier series to that box discards at most
    eta_R=2/(pi² R) sum_{i=0}^m 1/a_i
in absolute mass, by the union bound on index tails and the l1 norm1 of every factor. This bound is uniform in all V_i. A discrete average over j/q selects exactly D_k=0 mod q; the continuous average selects exactly D_k=0. Hence both have truncated error <=eta_R.

## Nonresonant theorem
Choose any integer R with eta_R<A/2. If D_k !=0 for all k in B_R, then the continuous safe mass integral F is >=A-eta_R>0. Moreover any denominator q with no clearing time at j/q must divide at least one D_k, k in B_R; otherwise the small-index average is exactly A and the tail cannot cancel it. This is a finite bank of *signed linear drift certificates*, not just separate single-tail divisibilities.

Let P=prod_{k in B_R}|D_k| (one may drop one from each sign pair). Every failed q divides P. If all q<=Q failed, lcm(1,...,Q)|P. But lcm(1,...,Q)>=2^(Q-1)/Q: each binomial(Q-1,j) divides the lcm by the base-p carry bound, and a maximum entry is at least the average. Since |D_k| <= R(1+sum V_i), it follows that a successful denominator is O_{I,m}(log(2+max V_i)). Equivalently choose Q so 2^(Q-1)/Q > [R(1+sum |V_i|)]^((2R+1)^(m+1)-1). This is finite and explicit, although constants are large. The hypothesis holds, for example, if V_1>R and V_j>R(1+sum_{i<j}V_i) in some order: the last nonzero coefficient strictly dominates all earlier coefficients. It excludes, rather than ignores, genuine short signed relations.

## Resonances allowed under a safe-mass bound
More generally suppose the actual continuous integral of F is >=epsilon>0 uniformly in the family under study. Take eta_R<epsilon/2. If q divides none of the nonzero D_k for k in B_R, the truncated discrete and continuous averages agree, even with *any number of exact relations* D_k=0. Their error difference is at most 2eta_R<epsilon. Hence the discrete average is positive. Every failed q divides the product over NONZERO D_k in the same bounded box, so the exact same lcm argument gives O_{I,m,epsilon}(log(2+Vmax)). This form uses a uniform positive weighted-safe-mass lemma instead of nonresonance. It does not provide such a lemma automatically. The alternative is genuine low-dimensional resonance or degeneration of the safe-mass lower bound.

For the old I=[15/182,13/154], a_0=1/1001, so A=(1/1001)(3/7)^m. This yields an entirely explicit R by the displayed inequality, without assuming prime denominators or random residues. If a family contains a tail L=lcm(1,...,M), every denominator <=M fails regardless of the other tails; on the nonresonant separated sector choose additional tails sufficiently larger but bounded by fixed multiples of L (successively more than R times the preceding sum). Then max V_i=O_m,R(L) and the logarithmic upper bound has the matching order along this family. The usual elementary dyadic binomial bound gives log L=O(M). This is a sharp order statement on a specified sector, not LRC14 or a proof that arbitrary several tails admit any witness.

Three archive lenses: [common-depth characters](https://github.com/eliottcassidy2000/math/commit/94d91d88447db1384d73de8128af4ce307730251), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [signed double-endpoint seams](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). The [physical CRT tunnel](https://github.com/eliottcassidy2000/each-problem/commit/41f0a441121afcee185df6eda3d0c16072344a55) uses exact product independence; here low harmonics quantify the obstruction to the analogous equidistribution, with no sampling assumption.
