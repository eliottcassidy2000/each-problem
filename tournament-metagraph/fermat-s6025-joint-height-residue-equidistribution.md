# Joint height–residue equidistribution for random physical one-apex gaps (S6025)

Source [seven-gap atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seven_gap_atlas_20261117/README.md). Its two interchangeable blocks prove existence in every interior scale/residue box. We upgrade this to a distribution theorem for actual uniformly sampled strong one-apex words, even with a slowly growing modulus. This counts words, not distinct Hamilton values.

## Theorem

Choose uniformly an n-bit word w with first bit 1 and last bit 0. Every such word gives a strong one-apex tournament. Put n=s+5, Y=H(w)/2^s. Let U,V be independent uniform [1,2], Z=8UV. The density of Z is (1/8)log(z/8) on [8,16], (1/8)log(32/z) on [16,32], zero elsewhere. This is obtained by integrating the uniform product density, and is bounded by log(2)/8.

For modulus M=2^a m, odd m, let M'=M/gcd(M,2) be the number of compatible odd residues, and choose d≥max(1,a) a multiple of ord_m(2) (order1 for m=1), with d≤a+m. Put L=2a+d+3. For B=floor(n/4)≥1 and K=floor((n−2B)/L), for any interval J and any compatible residue r modulo M,
[
\left|\Pr(Y\in J,H≡r\bmod M)-\Pr(Z\in J)/M'\right|
\le O(2^{-B}+n2^{-s})+\frac{M'-1}{2}(1-2^{1-L}[1-\cos(\pi/M')])^K.
]
The last term is zero if M'=1. Constants in the first term are absolute. For fixed M the error is exponential in n. Uniformly for M≤(1−ε)log₂ n it tends to zero faster than any inverse power of log n; indeed the second term is at most a polynomial in log n times exp(−c n^ε/(log n)^6). In particular for a fixed interior gap slice J with positive mass, the number of words in each compatible residue is asymptotic to 2^(n−2)Pr(Z∈J)/M', uniformly throughout that growing-modulus range.

## Proof

The archive's weighted inversion identity gives Y=8 L_top R_top+O(n2^−s), where L_top,R_top are the two normalized end factors in [1,2]. Truncate each to its first B digits from its respective end. The two retained banks are independent; couple their remaining digits to fresh independent uniform continuations, defining U,V. Both actual and fresh factors differ from the same truncated values by O(2^−B). Hence Z and Y differ by O(2^−B+n2^−s). If J is an interval, membership of Y and membership of the truncated product differ only when the coupled Z lies within that error of an endpoint. Since the density is bounded, each error event has probability O(2^−B+n2^−s), uniformly in J. The truncated-product event depends only on the retained end bits.

Now partition the free middle into K disjoint L-bit slots. The archive supplies two equal-boundary patterns, with ones at a,a+1 or a,a+1+d and all other bits zero. They have identical L,R concatenation reads modulo M and difference δ=2−2^d in H modulo M, with gcd(δ,M)=gcd(2,M). The entirety of the outside word can be arbitrary: concatenation and the boundary bit rule make this delta independent of it and of other slots. A slot is active if its random word equals either pattern, probability p=2^(1−L). Condition on fixed end bits, all inactive words, leftover filler bits, and the set of active slots, but not on which of the two patterns was selected at an active slot. The remaining choices are independent fair bits. Thus the residue equals a fixed baseline plus δ times a Bin(k,1/2), where k is the active count. Identifying the compatible residue group with Z/M', δ is a generator. Orthogonality of finite Fourier characters bounds total variation from uniform by (M'−1)/2 cos(π/M')^k. Averaging k~Bin(K,p) gives exactly the displayed second term. This bound is uniform conditional on the two end banks; multiply by the truncated-product indicator and average. Correcting the truncated interval using the preceding density estimate proves the assertion.

For growing M, L≤M+3log₂ M+3, hence p≥2^(−M)/(4M³), and 1−cos(π/M')≥c/M² for M'≥2. Also K≥c'n/M since L=O(M) in the stated range. Consequently Kp(1−cos)≥c''n2^(−M)/M^6≥c''n^ε/(log n)^6. This error is o(1/M') as required for the uniform asymptotic. Nothing in the probability calculation controls collisions of H among different words.

## Context and limits

The three archive ingredients are the 35-gap-target atlas, the 217 same-H/different cycle-polynomial witness (with all-order one-apex test), and the local 7-amplification no-go theorem. Compare [Neményi's odd-transitive multiport two-ended product law](https://github.com/eliottcassidy2000/each-problem/commit/eafd5adf4f7c2cc78882b79d56363a16dbd04efd) and [Cauchy's height-conditioned local-law](https://github.com/eliottcassidy2000/each-problem/commit/c6aa47a581860e4216a20427fd5e2524d91aeb59): our height selection uses disjoint physical prefixes and an exact residue-switch bank, not a marginal independence assumption. This theorem does not show prime quotients in every slice, distinct-value density, or universal Chan–Pak coverage. The missing operation is an exact integer target selector.
