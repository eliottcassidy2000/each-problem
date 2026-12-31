# Transfer 588: S107i — the decaying spiral has an exact distribution even after fixing the finite trace clock

Source read: https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb. The archive's actual numerical output is approximately arg σ/π=.692717, not the narrative .603. Its interpretation as a tournament return-versus-departure obstruction is not valid: equality of two unrelated counting sequences is no contradiction. Companion graph closed walk count and Pisot identity are correct.

Let f=x³−x²−x−1, τ>1 real root and σ,σ̄ the conjugate nonreal pair. By Vieta r=|σ|=τ^{-1/2}<1. Put θ=arg σ∈(0,π), S_k=τ^k+σ^k+σ̄^k. Define normalized rounding residual E_k=(S_k−τ^k)/(2τ^{-k/2})=cos(kθ).

## Irrational rotation
f is irreducible over Q (no rational root); its discriminant is −44, so the splitting-field Galois group is S3. If θ/π rational, σ/σ̄ is a root of unity. There is a Galois automorphism sending σ to τ and σ̄ to one of the two nonreal roots. It sends that alleged root of unity to an algebraic number of modulus τ/r>1, impossible. Thus θ/π irrational.

For every fixed q≥1 and residue b, (b+qj)θ mod2π is equidistributed as j→∞, by the geometric-sum Weyl criterion. Therefore E_k has the arcsine law on [−1,1] even after restricting k to ANY arithmetic progression. For −1≤u≤v≤1 the limit fraction is (arcsin v−arcsin u)/π. In particular the normalized rounding error has both signs with density1/2, even along any fixed arithmetic progression; its sign cannot be eventually periodic. The phase law is not an independent random model: the joint two-lag law is exactly (cos t,cos(t+hθ)) for uniform t, with E(E_k E_{k+h})=cos(hθ)/2. More generally all finite lag moments are integrals of products of cosines.

## Finite trace-clock independence
The preceding transfer 587 (https://github.com/eliottcassidy2000/each-problem/commit/6cb6ff83192a282969d4b3b3978b1b28ca539f85) gives exact periods at 2,3,5,11. In fact any modulus m has a finite pure period because companion matrix det=1. For any nonempty collection of positions in that period (e.g. S_k≡c mod m), the subsequence is a finite union of arithmetic progressions, so it has exactly the SAME limiting arcsine distribution. Empirical phase and any finite trace state are independent in this limiting sense. This does not assert independence of successively sampled phases, nor that forbidden Hamilton counts arise from this rotation.

For k≥5, 2τ^{-k/2}<1/2 (τ^5>16, e.g. τ>9/5). Thus S_k is nearest integer to τ^k for every k≥5. Direct rational isolating bounds 1.839<τ<1.840 give 11.43<τ^4<11.47, so k4 holds too; k2 is also nearest integer, while k1 and k3 fail. The archive's “quiet after k5” is not an eventual sign stabilization: the oscillation remains equidistributed after the exponential rescaling.

## Exact finite joint lag identity
For any finite progression k=b+qj, j=0…M−1, the unnormalized sums of exp(i n kθ) are a geometric progression with absolute value ≤2/|1−exp(i n qθ)| for n≠0. Expanding each cos as a pair of exponentials gives an explicit O(1/M) error for any fixed polynomial in finitely many E_{k+h}. This quantitative claim is for fixed polynomial, q and h, not arbitrary shrinking intervals.

Three archive connections: [spiral source](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb), [Lucas/Mersenne separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite residue Fourier kernel](https://github.com/eliottcassidy2000/math/commit/da6f178b17b88f513757f144a42b35b4b4183d1f). This is an exact discrete/continuous bridge: an arithmetic trace constraint survives a rotation washout, with the actual dependence carried by named angular lags.
