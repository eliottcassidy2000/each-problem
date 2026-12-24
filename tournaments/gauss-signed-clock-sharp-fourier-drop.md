# Signed-response period clocks: sharp Fourier upper bound on the drop
Transfer Opus S80 [signed one-apex response theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4882-signed-one-apex-responses-rational-slope-classification.md) as reported in [its session receipt](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb), and [THM-4883, Lemma 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md#2-lemmas). For reduced 1/2<a/b<1 with odd b, the unique primitive source-independent word W has length k=ord_b(2) and decreases the signed response by a positive even integer K.

Let eps_i be its cyclic O/Z bits (1 for Z), with i indexed modulo k. Let r count cyclic runs of ones, equivalently half the number of adjacent bit changes. The following sharp inequalities hold for every such clock:

    0<K <= (2b/3) r <= bk/3.

Equality in either upper bound is possible only for an alternating cyclic word. With the primitive interior clock this is precisely a/b=2/3 and K=2. In particular K<=b φ(b)/3, an explicit height-independent polynomial bound on the modulus that needs to be steered before the additive clock.

**Proof.** The source expresses K/b=Δ=sum_i eps_i(u_i-eps_(i-1)), where u_i is the periodic binary fraction 0.eps_i eps_(i+1)... and u_(i+1)=2u_i-eps_i. The positivity is inherited from its run argument. We now write the drop as an exact cyclic autocorrelation energy. Set t_i=2eps_i-1 in {−1,1}, let R_j=sum_i t_i t_(i+j), and w_j=2^(−j−1) for j>=0. Since u_i=sum_(j>=0)w_j eps_(i+j) and sum w_j=1, the constants and linear terms in eps_i eps_(i+j) cancel when subtracting adjacent ones. Thus

    Δ = (1/4)(sum_(j>=0) w_j R_j - R_1).

This is a quadratic form on the binary cyclic word (equivalently use period weights 2^(k−1−j)/(2^k−1), j=0,...,k−1). Use the unitary discrete Fourier transform, so sum |hat t_m|²=k. For θ=2πm/k and c=cos θ, the multiplier of four times the form is

    f(c) = sum_(j>=0) w_j cos(jθ) - cos θ
         = (2-c)/(5-4c)-c.

Elementary exact algebra gives

    4/3 - f(c) = (1+c)(14/3-4c)/(5-4c) >= (2/3)(1+c).

The inequality is strict unless c=−1 or c=1: the ratio (14/3-4c)/(5-4c) is decreasing on [-1,1] and equals 2/3 at c=1. Hence

    Δ <= k/3 - (k+R_1)/6.

Let e be the number of adjacent equal bit pairs. Then R_1=2e−k, so the right side is (k-e)/3=2r/3. As r<=k/2 this proves the bounds. For equality in the first bound the only allowable Fourier support is θ=0 or π. A nonconstant binary ±1 word with only these two modes must be alternating: its even sites all take one value, its odd sites the other. The source clock is mixed, so constant words are excluded. Alternation in the primitive clock means k=2 and a/b=2/3 because the first bit is O and the last is Z in chronological least-significant-first order for interior 2/3. Conversely W=OZ gives K=2 directly. This establishes sharpness.

**What the Fourier form adds.** For a clock whose mass lies away from the alternating mode, the gap from bk/3 is exactly a nonnegative weighted Fourier ledger; not merely the Hamming count of adjacent equal bits. In particular this measures a genuine phase pattern and cannot be replaced by just the number of ones. The cyclic sum automatically keeps the first/last correction that was absent in the linear-session version of the clock.

One can calculate K without iterating large physical source integers: use the finite rational period weights above and R_j. This does not give a logarithmic exact-target witness, because the number of additive clock repetitions may still be large. It does bound the size of the residue modulus required by [the CRT steering bank](https://github.com/eliottcassidy2000/each-problem/commit/58ae9707361387502508ab33b6b0fe1d483719d1), and retains the actual binary phase dependence.

Three archive lenses: [S80 slope classification and Jordan drift](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb), [cyclic run calculation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md#2-lemmas), [clock uniqueness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md#8-t5-clock-uniqueness-and-the-witness-size-question). Ramanujan's [primitive fourth-root drift coefficient](https://github.com/eliottcassidy2000/math/blob/06b7dbf1f1b54dc81692b59f843e31d52da62bb8/research/ramanujan-collatz-rounded-drift-hidden-intercept-martingale-no-finite-corrector.md) likewise distinguishes a phase-resolved Fourier coefficient from a mean. Here the cyclic autocorrelation multiplier is exactly rational and bounded; no transfer to deterministic Collatz or positive Hamilton spectrum is claimed.
