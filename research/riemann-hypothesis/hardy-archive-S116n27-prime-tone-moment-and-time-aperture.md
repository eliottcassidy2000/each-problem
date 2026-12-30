# S116n27: prime log tones, exact multiplicative moment deck and observation aperture

Source: [S116n27, archived prime-harmony script and output](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35). Read both files. This is a mathematical analysis of the finite exponential sum, not an audio recreation or a proof of RH. The archived sine mixture is not the explicit formula for prime counting: it omits prime powers and the test-function/zero-side terms. Its finite log-frequency spectrum has a precise different invariant.

## Exact moment theorem

Let P be any finite set of primes at most X, S_j=Σ_{p∈P} p^{-j}, and F(t)=Σ_{p∈P} p^{-1/2} exp(it log p). For k≥1 write F^k=Σ_{n≤M} c_n exp(it log n), M=floor(X)^k, where c_n=(k! / ∏e_p!) / sqrt(n) if n=∏p^{e_p}, Σe_p=k, zero otherwise.

The long-time 2k-th absolute moment D_k is
D_k=Σ_n c_n²=(k!)² [z^k] ∏_{p∈P} Σ_{e≥0} z^e/(e!² p^e).
Unique factorization says two ordered k-tuples have the same frequency exactly when they share the entire occupation vector. Integration removes each unequal pair, and the diagonal contributes c_n². This proves the identity without a random-prime hypothesis. Equivalently, independent uniform unit-circle phases give these exact moments.

In particular D_1=S_1, D_2=2S_1²−S_2, D_3=6S_1³−9S_1 S_2+4S_3. The real sine register has even moments 2^{-2k} binom(2k,k) D_k, odd moments zero: on the torus its complex sum is rotationally invariant. The rotation is of all phases jointly, not a statement that F(t) itself has a common period.

## Uniform finite aperture, with explicit arithmetic scale

For T>0,
|T^{-1} ∫_0^T |F(t)|^{2k}dt − D_k| ≤ (4 M H_{M−1}/T) D_k.
Here H_m=Σ_{j=1}^m 1/j, H_0=0. Indeed |log n−log m|≥|n−m|/M, so each off-diagonal kernel is at most 2M/(T|n−m|). Its absolute row sum is at most 4M H_{M−1}/T. Applying 2|c_n c_m|≤c_n²+c_m² bounds the quadratic form by that maximum row sum times D_k. Thus the entire k-deck, not only isolated Fourier coefficients, has an explicit relative recording-error guarantee. A chosen fixed k needs T≫X^k log X by this elementary bound; no claim that this sufficient aperture is necessary.

For increasing prime sets exhausting the primes, the normalized moments approach k!: the product S_1^k counts ordered tuples with weight ∏1/p; tuples with any repeated prime contribute at most binom(k,2) S_2 S_1^{k−2}. On repetition-free tuples the diagonal coefficient is k! times their weight. Always D_k≤k!S_1^k, so 0≤1−D_k/(k!S_1^k)≤binom(k,2)S_2/S_1². S_1 diverges and S_2 converges. This is a circular Gaussian moment limit on the independent-phase model and on finite time windows T(X) growing faster than every fixed power of X. Mixed moments with unequal powers also vanish in that limit by the same log-separation row bound for products of lengths a,b ≤ max(a,b), since no equal n can have differing prime-factor counts. The moment method (Gaussian moment determinacy) gives convergence in distribution for uniform t in [0,T(X)]. No RH or pointwise prime-gap consequence.

## Exact replay

42 banks: first m=1,…,6 primes of {2,3,5,7,11,13}, k=1,…,7. Form coefficients by repeated multiplication in the integer-product map. Independently enumerate weak compositions of k into m slots, use factorial/multinomial coefficients, compare exact squared numerator after clearing denominator (∏p)^k. All 2,996 distinct product coefficients agree; fourth and sixth specializations checked independently with integer power sums. Reproduction pseudocode:

    d={1:1}
    repeat k times: d_new[n*p] += d[n] for n in d, p in P
    Q=product(P)^k
    A=sum(d[n]^2*(Q//n) for n in d)
    B=sum((factorial(k)//product(factorial(e)))^2 *
          (Q//product(p**e_p)) for e with sum(e)=k)
    assert A==B

## Cross-session bridges

* [Prime logs and clock separations](https://github.com/eliottcassidy2000/math/commit/6f7ba09a57e7a53e1d3936ff91bfd6026fd5b2aa): exact multiplicative coincidences are settled here by factorization, while near-coincidences cost an observation horizon.
* [Frobenius 23/89 marked register](https://github.com/eliottcassidy2000/math/commit/e4f525b06f56a2c90d7f681918ace1e81e349663): a scalar phase read can discard the occupancy labels; the diagonal here restores precisely those labels.
* [Bott and Wythoff scaffolding](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md): rationally independent logarithmic rotations are not the same as periodic modular clocks.
* [Weil's four-state fixed-seam recovery](https://github.com/eliottcassidy2000/each-problem/commit/4bad56965c2331c4776ac74af0925fbe6c60017b): finite clock identifiability is a separate issue from the time needed to estimate a dense moment bank. A compressed detector for actual prime logarithmic near-resonances, rather than all integers up to X^k, is a useful next question.

The archive's interval labels should also not be used as mathematical evidence: 7/3 is not 267 cents (1200 log₂(7/3)≈1466.87 cents; octave-reduced 7/6≈266.87 cents). The precise spectral content is a finite prime-indexed Dirichlet polynomial, not a zero locator.
